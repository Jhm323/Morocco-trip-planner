import { describe, expect, it } from "vitest";
import type { RouteStop } from "../data/route";
import type { Idea } from "../types";
import { locateIdeas, uniqueStops } from "./mapPoints";

const idea = (id: string): Idea => ({ id, title: id, addedBy: "Alex", votes: [] });

describe("locateIdeas", () => {
  it("keeps only ideas with a known location", () => {
    const located = locateIdeas([idea("a"), idea("b")], { a: { name: "A", coords: [1, 2] } });
    expect(located.map((l) => l.idea.id)).toEqual(["a"]);
  });
});

describe("uniqueStops", () => {
  it("merges repeat visits and combines their days", () => {
    const stop = (name: string, days: string): RouteStop => ({ place: "Marrakech", name, days, coords: [0, 0] });
    const stops = uniqueStops([stop("Marrakech", "Day 2"), stop("Fes", "Day 8"), stop("Marrakech", "Day 13")]);
    expect(stops).toHaveLength(2);
    expect(stops[0]?.days).toBe("Day 2, Day 13");
  });
});

describe("locateIdeas with dropped pins", () => {
  it("includes user ideas that have a pin", () => {
    const located = locateIdeas([{ ...idea("mine"), coords: [3, 4], place: "Fes" }], {});
    expect(located[0]?.location).toEqual({ name: "Fes", coords: [3, 4] });
  });
});
