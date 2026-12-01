import { createId } from "../lib/ids";
import type { TripAction, NewIdea } from "./tripActions";

export const addIdea = (idea: NewIdea): TripAction => ({ type: "idea/add", idea: { ...idea, id: createId("i") } });

export const addBudgetItem = (label: string, amount: number): TripAction => ({
  type: "budget/add",
  item: { id: createId("b"), label, amount },
});
