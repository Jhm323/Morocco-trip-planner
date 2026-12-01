import type { Idea, Place } from "../types";

export const rankIdeas = (ideas: Idea[]): Idea[] =>
  [...ideas].sort((a, b) => b.votes.length - a.votes.length);

export type PlaceFilter = Place | "All";

export const filterByPlace = (ideas: Idea[], place: PlaceFilter): Idea[] =>
  place === "All" ? ideas : ideas.filter((idea) => idea.place === place);
