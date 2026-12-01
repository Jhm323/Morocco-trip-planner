import { seedTrip } from "../data/seedTrip";
import type { TripState } from "../types";
import { migrateIdeas } from "./migrateIdeas";

export const STORAGE_KEY = "sh-trip-planning:v1";

export const isTripState = (value: unknown): value is TripState => {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Partial<TripState>;
  return (
    candidate.version === 1 &&
    typeof candidate.startDate === "string" &&
    typeof candidate.budgetTarget === "number" &&
    [candidate.days, candidate.budget, candidate.todos, candidate.ideas].every(Array.isArray)
  );
};

export const parseStoredTrip = (raw: string | null): TripState => {
  if (!raw) return seedTrip();
  try {
    const parsed: unknown = JSON.parse(raw);
    if (isTripState(parsed)) return migrateIdeas(parsed);
    console.warn("Saved trip data had an unexpected shape; starting from the seed plan.");
  } catch (error) {
    console.warn("Saved trip data could not be read; starting from the seed plan.", error);
  }
  return seedTrip();
};

export const loadTrip = (): TripState => {
  try {
    return parseStoredTrip(window.localStorage.getItem(STORAGE_KEY));
  } catch (error) {
    console.warn("Browser storage is unavailable; changes won't be saved.", error);
    return seedTrip();
  }
};

export const saveTrip = (state: TripState): boolean => {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch (error) {
    console.warn("Could not save trip data.", error);
    return false;
  }
};
