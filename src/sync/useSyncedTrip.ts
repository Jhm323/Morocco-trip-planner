import type { SupabaseClient } from "@supabase/supabase-js";
import { useCallback, useEffect, useRef, useState } from "react";
import type { TripAction } from "../state/tripActions";
import { migrateIdeas } from "../storage/migrateIdeas";
import { isTripState, loadTrip } from "../storage/tripStorage";
import type { TripState } from "../types";
import { loadSyncCache, saveSyncCache } from "./syncCache";
import { addPending, applyRemote, createModel, visibleState, type SyncModel } from "./syncModel";
import { claimBase, fetchEventsAfter, findTrip, sendEvent, subscribeToEvents, TripAccessError } from "./tripRepository";

export type SyncStatus = "connecting" | "synced" | "saving" | "offline" | "error";

export interface SyncedTrip {
  state: TripState | null;
  dispatch: (action: TripAction) => void;
  status: SyncStatus;
  errorMessage: string | null;
}

const RETRY_MS = 20_000;

const errorDetail = (error: unknown): string => {
  if (typeof error !== "object" || error === null) return String(error);
  const { message, code } = error as { message?: unknown; code?: unknown };
  return [code, message].filter((part) => typeof part === "string" && part).join(": ");
};

const errorText = (error: unknown, hasOfflineCopy: boolean): string => {
  if (error instanceof TripAccessError) return error.message;
  const lead = hasOfflineCopy ? "Couldn't reach the shared trip. Showing your offline copy." : "Couldn't load the shared trip.";
  const detail = errorDetail(error);
  return detail ? `${lead} (${detail})` : lead;
};

// Loads the shared starting snapshot, claiming it from this device's local data if no one has yet.
const loadBase = async (client: SupabaseClient): Promise<{ tripId: string; base: TripState }> => {
  let trip = await findTrip(client);
  if (trip.base === null) {
    await claimBase(client, trip.id, loadTrip());
    trip = await findTrip(client);
  }
  if (!isTripState(trip.base)) throw new Error("The shared trip data is unreadable.");
  return { tripId: trip.id, base: migrateIdeas(trip.base) };
};

export const useSyncedTrip = (client: SupabaseClient): SyncedTrip => {
  const modelRef = useRef<SyncModel | null>(loadSyncCache());
  const [model, setModel] = useState<SyncModel | null>(modelRef.current);
  const [online, setOnline] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const flushing = useRef(false);

  const commit = useCallback((update: (current: SyncModel) => SyncModel) => {
    const current = modelRef.current;
    if (!current) return;
    const next = update(current);
    modelRef.current = next;
    saveSyncCache(next);
    setModel(next);
  }, []);

  const pull = useCallback(async () => {
    const current = modelRef.current;
    if (!current) return;
    const events = await fetchEventsAfter(client, current.tripId, current.lastEventId);
    commit((latest) => applyRemote(latest, events));
  }, [client, commit]);

  // Sends queued edits in order. Each stays pending until the server's copy comes back.
  const flush = useCallback(async () => {
    if (flushing.current) return;
    flushing.current = true;
    try {
      // Loop until nothing unsent remains, so edits made mid-flush aren't left waiting.
      const sent = new Set<string>();
      for (;;) {
        const current = modelRef.current;
        const next = current?.pending.find((event) => !sent.has(event.clientEventId));
        if (!current || !next) break;
        await sendEvent(client, current.tripId, next);
        sent.add(next.clientEventId);
      }
      await pull();
      setOnline(true);
    } catch (error) {
      console.warn("Sync failed; will retry.", error);
      setOnline(false);
    } finally {
      flushing.current = false;
    }
  }, [client, pull]);

  useEffect(() => {
    let cancelled = false;
    let channel: ReturnType<typeof subscribeToEvents> | null = null;

    const start = async () => {
      try {
        const { tripId, base } = await loadBase(client);
        const history = await fetchEventsAfter(client, tripId, 0);
        if (cancelled) return;
        const cached = modelRef.current;
        const pending = cached?.tripId === tripId ? cached.pending : [];
        // Rebuild from the snapshot each launch so new app versions replay events consistently.
        // The swap happens only once the full history is in hand, so a failed fetch keeps the cached view.
        const rebuilt = applyRemote({ ...createModel(tripId, base), pending }, history);
        modelRef.current = rebuilt;
        saveSyncCache(rebuilt);
        setModel(rebuilt);
        channel = subscribeToEvents(
          client,
          tripId,
          (event) => commit((latest) => applyRemote(latest, [event])),
          () => void pull().catch(() => setOnline(false)),
        );
        setErrorMessage(null);
        setOnline(true);
        await flush();
      } catch (error) {
        if (cancelled) return;
        console.warn("Could not load the shared trip.", error);
        setErrorMessage(errorText(error, modelRef.current !== null));
        setOnline(false);
      }
    };

    void start();
    const retry = () => void flush();
    window.addEventListener("online", retry);
    const timer = window.setInterval(() => {
      if (modelRef.current?.pending.length) retry();
    }, RETRY_MS);

    return () => {
      cancelled = true;
      window.removeEventListener("online", retry);
      window.clearInterval(timer);
      if (channel) void client.removeChannel(channel);
    };
  }, [client, commit, flush, pull]);

  const dispatch = useCallback(
    (action: TripAction) => {
      commit((current) => addPending(current, { clientEventId: crypto.randomUUID(), action }));
      void flush();
    },
    [commit, flush],
  );

  return {
    state: model ? visibleState(model) : null,
    dispatch,
    status: deriveStatus(model, online, errorMessage),
    errorMessage,
  };
};

const deriveStatus = (model: SyncModel | null, online: boolean, errorMessage: string | null): SyncStatus => {
  if (!model) return errorMessage ? "error" : "connecting";
  if (!online) return "offline";
  return model.pending.length > 0 ? "saving" : "synced";
};
