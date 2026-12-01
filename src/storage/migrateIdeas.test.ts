import { describe, expect, it } from "vitest";
import { IDEAS_SEED_VERSION } from "../data/seedIdeas";
import { seedTrip } from "../data/seedTrip";
import type { Idea, TripState } from "../types";
import { migrateIdeas } from "./migrateIdeas";

const v1Idea = (id: string, title: string, votes: Idea["votes"] = []): Idea => ({ id, title, addedBy: "Alex", votes });

const v1Trip = (ideas: Idea[]): TripState => {
  const { ideasSeedVersion: _unused, ...rest } = seedTrip();
  return { ...rest, ideas };
};

describe("migrateIdeas", () => {
  it("adds new seed ideas and links to a v1 trip, keeping votes", () => {
    const trip = v1Trip([v1Idea("i-camel", "Sunset camel ride", ["Sam"]), v1Idea("i-custom", "Our own idea")]);
    const migrated = migrateIdeas(trip);
    const camel = migrated.ideas.find((idea) => idea.id === "i-camel");

    expect(camel?.url).toMatch(/^https:/);
    expect(camel?.votes).toEqual(["Sam"]);
    expect(migrated.ideas.some((idea) => idea.id === "i-custom")).toBe(true);
    expect(migrated.ideas.some((idea) => idea.id === "i-balloon")).toBe(true);
    expect(migrated.ideasSeedVersion).toBe(IDEAS_SEED_VERSION);
  });

  it("does not bring back v1 ideas the user deleted", () => {
    const migrated = migrateIdeas(v1Trip([]));
    expect(migrated.ideas.some((idea) => idea.id === "i-camel")).toBe(false);
  });

  it("leaves an up-to-date trip untouched", () => {
    const trip = seedTrip();
    expect(migrateIdeas(trip)).toBe(trip);
  });
});

describe("migrateIdeas from v2", () => {
  it("adds v3 ideas without restoring v2 ideas the user deleted", () => {
    const trip: TripState = { ...seedTrip(), ideasSeedVersion: 2, ideas: [] };
    const ids = migrateIdeas(trip).ideas.map((idea) => idea.id);
    expect(ids).toContain("i-es-3day");
    expect(ids).not.toContain("i-balloon");
  });
});
