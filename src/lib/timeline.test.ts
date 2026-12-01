import { describe, expect, it } from "vitest";
import { seedDays } from "../data/seedDays";
import type { Idea } from "../types";
import { buildTimeline, resolveCoords, timelinePath } from "./timeline";

const idea = (id: string, extra: Partial<Idea> = {}): Idea => ({ id, title: id, addedBy: "Alex", votes: [], ...extra });
const locations = { seeded: { name: "Seeded", coords: [1, 1] as [number, number] } };

describe("resolveCoords", () => {
  it("prefers a dropped pin over the seeded location", () => {
    expect(resolveCoords(idea("seeded", { coords: [5, 5] }), locations)).toEqual([5, 5]);
    expect(resolveCoords(idea("seeded"), locations)).toEqual([1, 1]);
    expect(resolveCoords(idea("other"), locations)).toBeUndefined();
  });
});

describe("buildTimeline", () => {
  const ideas = [
    idea("late", { day: 9, coords: [3, 3] }),
    idea("unscheduled", { coords: [9, 9] }),
    idea("seeded", { day: 3 }),
    idea("nopin", { day: 3 }),
  ];
  const timeline = buildTimeline(ideas, seedDays(), locations);

  it("orders scheduled ideas by day and numbers them", () => {
    expect(timeline.map((e) => [e.idea.id, e.order])).toEqual([
      ["seeded", 1],
      ["nopin", 2],
      ["late", 3],
    ]);
  });

  it("skips unpinned entries when drawing the path", () => {
    expect(timelinePath(timeline)).toEqual([
      [1, 1],
      [3, 3],
    ]);
  });
});
