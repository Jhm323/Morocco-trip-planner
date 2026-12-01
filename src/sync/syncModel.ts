import { ACTION_TYPES, type TripAction } from "../state/tripActions";
import { tripReducer } from "../state/tripReducer";
import type { TripState } from "../types";

export interface PendingEvent {
  clientEventId: string;
  action: TripAction;
}

export interface RemoteEvent extends PendingEvent {
  id: number;
}

// confirmed = base + every server event up to lastEventId; pending = local edits not yet acknowledged.
export interface SyncModel {
  tripId: string;
  confirmed: TripState;
  lastEventId: number;
  pending: PendingEvent[];
}

export const isTripAction = (value: unknown): value is TripAction =>
  typeof value === "object" &&
  value !== null &&
  typeof (value as { type?: unknown }).type === "string" &&
  ACTION_TYPES.has((value as { type: string }).type);

export const createModel = (tripId: string, base: TripState): SyncModel => ({
  tripId,
  confirmed: base,
  lastEventId: 0,
  pending: [],
});

export const addPending = (model: SyncModel, event: PendingEvent): SyncModel => ({
  ...model,
  pending: [...model.pending, event],
});

// Applies server events in id order, skipping ones already applied, and clears matching pending edits.
export const applyRemote = (model: SyncModel, events: RemoteEvent[]): SyncModel => {
  const fresh = events.filter((event) => event.id > model.lastEventId).sort((a, b) => a.id - b.id);
  if (fresh.length === 0) return model;

  const acknowledged = new Set(fresh.map((event) => event.clientEventId));
  const confirmed = fresh.reduce(
    (state, event) => (isTripAction(event.action) ? tripReducer(state, event.action) : state),
    model.confirmed,
  );
  const lastEvent = fresh[fresh.length - 1];

  return {
    ...model,
    confirmed,
    lastEventId: lastEvent ? lastEvent.id : model.lastEventId,
    pending: model.pending.filter((event) => !acknowledged.has(event.clientEventId)),
  };
};

// What the user sees: the shared state with their unsent edits layered on top.
export const visibleState = (model: SyncModel): TripState =>
  model.pending.reduce((state, event) => tripReducer(state, event.action), model.confirmed);
