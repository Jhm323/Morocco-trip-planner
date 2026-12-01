import type { RealtimeChannel, SupabaseClient } from "@supabase/supabase-js";
import type { TripState } from "../types";
import type { PendingEvent, RemoteEvent } from "./syncModel";

interface TripRow {
  id: string;
  base: unknown;
}

interface EventRow {
  id: number;
  client_event_id: string;
  action: unknown;
}

const PAGE_SIZE = 1000;
const UNIQUE_VIOLATION = "23505";

const toRemoteEvent = (row: EventRow): RemoteEvent => ({
  id: row.id,
  clientEventId: row.client_event_id,
  action: row.action as RemoteEvent["action"],
});

export class TripAccessError extends Error {}

export const findTrip = async (client: SupabaseClient): Promise<TripRow> => {
  const { data, error } = await client.from("trips").select("id, base").order("created_at").limit(1);
  if (error) throw error;
  const trip = data?.[0];
  if (!trip) throw new TripAccessError("This email isn't on the trip. Ask the other traveler to check the member list.");
  return trip as TripRow;
};

// Only succeeds if no one has set the starting snapshot yet; otherwise the existing one wins.
export const claimBase = async (client: SupabaseClient, tripId: string, base: TripState): Promise<void> => {
  const { error } = await client.from("trips").update({ base }).eq("id", tripId).is("base", null);
  if (error) throw error;
};

export const fetchEventsAfter = async (
  client: SupabaseClient,
  tripId: string,
  afterId: number,
): Promise<RemoteEvent[]> => {
  const events: RemoteEvent[] = [];
  let cursor = afterId;
  for (;;) {
    const { data, error } = await client
      .from("trip_events")
      .select("id, client_event_id, action")
      .eq("trip_id", tripId)
      .gt("id", cursor)
      .order("id")
      .limit(PAGE_SIZE);
    if (error) throw error;
    const page = (data as EventRow[]).map(toRemoteEvent);
    events.push(...page);
    const last = page[page.length - 1];
    if (!last || page.length < PAGE_SIZE) return events;
    cursor = last.id;
  }
};

// A duplicate client_event_id means an earlier attempt already landed, which counts as success.
export const sendEvent = async (client: SupabaseClient, tripId: string, event: PendingEvent): Promise<void> => {
  const { error } = await client
    .from("trip_events")
    .insert({ trip_id: tripId, client_event_id: event.clientEventId, action: event.action });
  if (error && error.code !== UNIQUE_VIOLATION) throw error;
};

export const subscribeToEvents = (
  client: SupabaseClient,
  tripId: string,
  onEvent: (event: RemoteEvent) => void,
  onReconnect: () => void,
): RealtimeChannel =>
  client
    .channel(`trip-${tripId}`)
    .on(
      "postgres_changes",
      { event: "INSERT", schema: "public", table: "trip_events", filter: `trip_id=eq.${tripId}` },
      (payload) => onEvent(toRemoteEvent(payload.new as EventRow)),
    )
    .subscribe((status) => {
      if (status === "SUBSCRIBED") onReconnect();
    });
