import { describe, expect, it } from "vitest";
import { seedTrip } from "../data/seedTrip";
import { addBudgetItem, addIdea } from "./actionCreators";
import { tripReducer } from "./tripReducer";

describe("tripReducer", () => {
  it("marks a day booked with a confirmation", () => {
    const state = tripReducer(seedTrip(), { type: "day/update", id: "day-2", changes: { booked: true, confirmation: "RX42" } });
    const day = state.days.find((d) => d.id === "day-2");
    expect(day?.booked).toBe(true);
    expect(day?.confirmation).toBe("RX42");
  });

  it("sets a vote idempotently", () => {
    const vote = { type: "idea/setVote", id: "i-camel", traveler: "Sam", voted: true } as const;
    const twice = tripReducer(tripReducer(seedTrip(), vote), vote);
    expect(twice.ideas.find((i) => i.id === "i-camel")?.votes).toEqual(["Sam"]);
    const unvoted = tripReducer(twice, { ...vote, voted: false });
    expect(unvoted.ideas.find((i) => i.id === "i-camel")?.votes).toEqual([]);
  });

  it("adds and removes budget items", () => {
    const add = addBudgetItem("Souvenirs", 200);
    const added = tripReducer(tripReducer(seedTrip(), add), add);
    expect(added.budget).toHaveLength(seedTrip().budget.length + 1);
    const item = added.budget.at(-1);
    expect(item?.label).toBe("Souvenirs");
    const removed = tripReducer(added, { type: "budget/remove", id: item?.id ?? "" });
    expect(removed.budget).toHaveLength(seedTrip().budget.length);
  });

  it("marks a todo done without touching others", () => {
    const before = seedTrip();
    const target = before.todos.find((t) => !t.done);
    const after = tripReducer(before, { type: "todo/setDone", id: target?.id ?? "", done: true });
    expect(after.todos.filter((t) => t.done)).toHaveLength(before.todos.filter((t) => t.done).length + 1);
  });

  it("adds an idea with place and link", () => {
    const state = tripReducer(
      seedTrip(),
      addIdea({ title: "Hammam at Les Bains", addedBy: "Sam", place: "Marrakech", url: "https://example.com/" }),
    );
    expect(state.ideas.at(-1)).toMatchObject({ title: "Hammam at Les Bains", place: "Marrakech", votes: [] });
  });
});

describe("idea pins and schedule", () => {
  it("drops a pin and schedules then unschedules", () => {
    let state = tripReducer(seedTrip(), { type: "idea/setLocation", id: "i-camel", coords: [31.4, -8.2] });
    state = tripReducer(state, { type: "idea/schedule", id: "i-camel", day: 3 });
    expect(state.ideas.find((i) => i.id === "i-camel")).toMatchObject({ coords: [31.4, -8.2], day: 3 });
    state = tripReducer(state, { type: "idea/schedule", id: "i-camel", day: undefined });
    expect(state.ideas.find((i) => i.id === "i-camel")).not.toHaveProperty("day");
  });
});

describe("unknown actions", () => {
  it("leave state unchanged", () => {
    const state = seedTrip();
    expect(tripReducer(state, { type: "nope" } as never)).toBe(state);
  });
});
