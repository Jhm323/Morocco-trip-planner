import { isTripState } from "../storage/tripStorage";
import type { SyncModel } from "./syncModel";

const CACHE_KEY = "sh-trip-planning:sync-v1";

const isSyncModel = (value: unknown): value is SyncModel => {
  if (typeof value !== "object" || value === null) return false;
  const model = value as Partial<SyncModel>;
  return (
    typeof model.tripId === "string" &&
    typeof model.lastEventId === "number" &&
    Array.isArray(model.pending) &&
    isTripState(model.confirmed)
  );
};

// The cache lets the app open (and queue edits) with no connection, e.g. in a medina.
export const loadSyncCache = (): SyncModel | null => {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isSyncModel(parsed) ? parsed : null;
  } catch (error) {
    console.warn("Could not read the offline copy of the trip.", error);
    return null;
  }
};

export const saveSyncCache = (model: SyncModel): void => {
  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(model));
  } catch (error) {
    console.warn("Could not save the offline copy of the trip.", error);
  }
};

export const clearSyncCache = (): void => {
  try {
    window.localStorage.removeItem(CACHE_KEY);
  } catch {
    // Storage unavailable; nothing to clear.
  }
};
