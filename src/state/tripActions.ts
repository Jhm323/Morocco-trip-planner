import type { LatLng } from "../data/geo";
import type { BudgetItem, Idea, Traveler, TripDay } from "../types";

export type NewIdea = Pick<Idea, "title" | "addedBy" | "place" | "url">;

// Actions are synced between devices and replayed in order, so each one must be
// deterministic (ids are generated before dispatch) and idempotent (set, not toggle).
export type TripAction =
  | { type: "day/update"; id: string; changes: Partial<Pick<TripDay, "booked" | "confirmation">> }
  | { type: "budget/setAmount"; id: string; amount: number }
  | { type: "budget/add"; item: BudgetItem }
  | { type: "budget/remove"; id: string }
  | { type: "budget/setTarget"; amount: number }
  | { type: "todo/setDone"; id: string; done: boolean }
  | { type: "idea/add"; idea: NewIdea & { id: string } }
  | { type: "idea/setVote"; id: string; traveler: Traveler; voted: boolean }
  | { type: "idea/remove"; id: string }
  | { type: "idea/setLocation"; id: string; coords: LatLng }
  | { type: "idea/schedule"; id: string; day: number | undefined };

export const ACTION_TYPES: ReadonlySet<string> = new Set<TripAction["type"]>([
  "day/update",
  "budget/setAmount",
  "budget/add",
  "budget/remove",
  "budget/setTarget",
  "todo/setDone",
  "idea/add",
  "idea/setVote",
  "idea/remove",
  "idea/setLocation",
  "idea/schedule",
]);
