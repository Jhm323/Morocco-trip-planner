import type { LatLng } from "./data/geo";

import { TRAVELER_NAMES } from "./config/tripConfig";

export const TRAVELERS = TRAVELER_NAMES;
export type Traveler = (typeof TRAVELERS)[number];

export interface TripDay {
  id: string;
  dayNumber: number;
  date: string; // ISO yyyy-mm-dd
  where: string;
  plan: string;
  lodging: string;
  gettingThere: string;
  tips: string;
  needsBooking: boolean;
  booked: boolean;
  confirmation: string;
}

export interface BudgetItem {
  id: string;
  label: string;
  amount: number;
}

export interface TodoItem {
  id: string;
  group: string;
  task: string;
  when: string;
  notes: string;
  done: boolean;
}

export const PLACES = ["Marrakech", "High Atlas", "Fes", "Casablanca", "Essaouira"] as const;
export type Place = (typeof PLACES)[number];

export interface Idea {
  id: string;
  title: string;
  addedBy: Traveler;
  votes: Traveler[];
  place?: Place;
  note?: string;
  url?: string;
  /** Pin the user dropped on the map; overrides the seed location. */
  coords?: LatLng;
  /** Trip day (1–15) the activity is scheduled for. */
  day?: number;
}

export interface TripState {
  version: 1;
  startDate: string;
  budgetTarget: number;
  days: TripDay[];
  budget: BudgetItem[];
  todos: TodoItem[];
  ideas: Idea[];
  ideasSeedVersion?: number;
}
