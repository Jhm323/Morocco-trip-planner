import { describe, expect, it } from "vitest";
import { seedTrip } from "../data/seedTrip";
import type { TripAction } from "../state/tripActions";
import { addPending, applyRemote, createModel, isTripAction, visibleState } from "./syncModel";

const vote = (traveler: "Alex" | "Sam"): TripAction => ({ type: "idea/setVote", id: "i-camel", traveler, voted: true });
const votesOf = (state: ReturnType<typeof visibleState>) => state.ideas.find((i) => i.id === "i-camel")?.votes;

describe("syncModel", () => {
  it("shows pending edits before the server confirms them", () => {
    const model = addPending(createModel("t", seedTrip()), { clientEventId: "a", action: vote("Alex") });
    expect(votesOf(visibleState(model))).toEqual(["Alex"]);
    expect(votesOf(model.confirmed)).toEqual([]);
  });

  it("merges a partner's event with a local pending edit", () => {
    let model = addPending(createModel("t", seedTrip()), { clientEventId: "mine", action: vote("Alex") });
    model = applyRemote(model, [{ id: 1, clientEventId: "hers", action: vote("Sam") }]);
    expect(model.pending).toHaveLength(1);
    expect(votesOf(visibleState(model))).toEqual(["Sam", "Alex"]);
  });

  it("clears a pending edit once the server echoes it back", () => {
    let model = addPending(createModel("t", seedTrip()), { clientEventId: "mine", action: vote("Alex") });
    model = applyRemote(model, [{ id: 7, clientEventId: "mine", action: vote("Alex") }]);
    expect(model.pending).toHaveLength(0);
    expect(model.lastEventId).toBe(7);
    expect(votesOf(model.confirmed)).toEqual(["Alex"]);
  });

  it("ignores events it has already applied and applies out-of-order batches in id order", () => {
    let model = createModel("t", seedTrip());
    model = applyRemote(model, [
      { id: 2, clientEventId: "b", action: { type: "idea/setVote", id: "i-camel", traveler: "Sam", voted: false } },
      { id: 1, clientEventId: "a", action: vote("Sam") },
    ]);
    expect(votesOf(model.confirmed)).toEqual([]);
    const again = applyRemote(model, [{ id: 1, clientEventId: "a", action: vote("Sam") }]);
    expect(again).toBe(model);
  });

  it("skips malformed remote actions", () => {
    const model = applyRemote(createModel("t", seedTrip()), [
      { id: 1, clientEventId: "x", action: { type: "drop/tables" } as unknown as TripAction },
    ]);
    expect(model.confirmed).toEqual(seedTrip());
    expect(model.lastEventId).toBe(1);
  });

  it("validates action shape", () => {
    expect(isTripAction({ type: "todo/setDone", id: "x", done: true })).toBe(true);
    expect(isTripAction({ type: "nope" })).toBe(false);
    expect(isTripAction(null)).toBe(false);
  });
});
