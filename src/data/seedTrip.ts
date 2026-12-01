import type { TripState } from "../types";
import { seedDays } from "./seedDays";
import { IDEAS_SEED_VERSION, seedIdeas } from "./seedIdeas";
import { seedBudget, seedTodos } from "./seedLists";

export const seedTrip = (): TripState => ({
  version: 1,
  startDate: "2027-04-03",
  budgetTarget: 7000,
  days: seedDays(),
  budget: seedBudget(),
  todos: seedTodos(),
  ideas: seedIdeas(),
  ideasSeedVersion: IDEAS_SEED_VERSION,
});
