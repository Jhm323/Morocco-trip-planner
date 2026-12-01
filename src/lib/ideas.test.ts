import { describe, expect, it } from "vitest";
import type { Idea } from "../types";
import { filterByPlace, rankIdeas } from "./ideas";

const ideas: Idea[] = [
  { id: "a", title: "A", addedBy: "Alex", votes: [], place: "Fes" },
  { id: "b", title: "B", addedBy: "Sam", votes: ["Alex", "Sam"], place: "Marrakech" },
];

describe("ideas", () => {
  it("ranks by votes", () => expect(rankIdeas(ideas).map((i) => i.id)).toEqual(["b", "a"]));
  it("filters by place", () => expect(filterByPlace(ideas, "Fes").map((i) => i.id)).toEqual(["a"]));
  it("shows everything for All", () => expect(filterByPlace(ideas, "All")).toHaveLength(2));
});
