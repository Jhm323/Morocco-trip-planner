import { IDEAS_SEED_VERSION, introducedIn, seedIdeas } from "../data/seedIdeas";
import type { Idea, TripState } from "../types";

const enrich = (saved: Idea, seed: Idea): Idea => ({
  ...seed,
  votes: saved.votes,
  addedBy: saved.addedBy,
});

// Adds seed ideas introduced after the saved version and refreshes details on seeds the user kept.
// A seed from an older version that's missing was deleted by the user, so it stays deleted.
export const migrateIdeas = (state: TripState): TripState => {
  const savedVersion = state.ideasSeedVersion ?? 1;
  if (savedVersion >= IDEAS_SEED_VERSION) return state;

  const seeds = seedIdeas();
  const seedById = new Map(seeds.map((idea) => [idea.id, idea]));
  const savedIds = new Set(state.ideas.map((idea) => idea.id));

  const updated = state.ideas.map((idea) => {
    const seed = seedById.get(idea.id);
    return seed ? enrich(idea, seed) : idea;
  });
  const added = seeds.filter((idea) => !savedIds.has(idea.id) && introducedIn(idea.id) > savedVersion);

  return { ...state, ideas: [...updated, ...added], ideasSeedVersion: IDEAS_SEED_VERSION };
};
