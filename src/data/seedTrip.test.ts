import { describe, expect, it } from "vitest";
import { totalBudget } from "../lib/budget";
import { seedTrip } from "./seedTrip";

describe("seedTrip", () => {
  const trip = seedTrip();
  it("has 15 consecutive days starting Apr 3", () => {
    expect(trip.days).toHaveLength(15);
    expect(trip.days[0]?.date).toBe(trip.startDate);
    expect(trip.days.at(-1)?.date).toBe("2027-04-17");
  });
  it("uses unique todo ids", () => {
    expect(new Set(trip.todos.map((t) => t.id)).size).toBe(trip.todos.length);
  });
  it("stays within the $7,000 budget", () => expect(totalBudget(trip.budget)).toBeLessThanOrEqual(trip.budgetTarget));
});

describe("seed ideas", () => {
  it("only links to https URLs", () => {
    for (const idea of seedTrip().ideas) {
      if (idea.url) expect(idea.url).toMatch(/^https:\/\//);
    }
  });
});
