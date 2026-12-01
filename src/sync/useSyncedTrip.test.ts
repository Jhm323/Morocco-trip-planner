// @vitest-environment jsdom
import type { SupabaseClient } from "@supabase/supabase-js";
import { act, renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { seedTrip } from "../data/seedTrip";
import { STORAGE_KEY } from "../storage/tripStorage";
import type { TripState } from "../types";
import { FakeDatabase, fakeClient } from "../test/fakeSupabase";
import { useSyncedTrip } from "./useSyncedTrip";

const asClient = (db: FakeDatabase) => fakeClient(db) as unknown as SupabaseClient;
const votes = (state: TripState | null) => state?.ideas.find((idea) => idea.id === "i-camel")?.votes;

const renderPhone = (db: FakeDatabase) => {
  const client = asClient(db); // one stable client per phone, like the real singleton
  return renderHook(() => useSyncedTrip(client));
};

const openPhone = async (db: FakeDatabase) => {
  const phone = renderPhone(db);
  await waitFor(() => expect(phone.result.current.status).toBe("synced"));
  return phone;
};

describe("useSyncedTrip", () => {
  let db: FakeDatabase;

  beforeEach(() => {
    localStorage.clear();
    db = new FakeDatabase();
  });
  afterEach(() => localStorage.clear());

  it("uploads this phone's existing local plan as the shared starting point", async () => {
    const local = { ...seedTrip(), budgetTarget: 8123 };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(local));
    const phone = await openPhone(db);
    expect((db.trip.base as TripState).budgetTarget).toBe(8123);
    expect(phone.result.current.state?.budgetTarget).toBe(8123);
  });

  it("shows Alex's vote on Sam's phone in real time", async () => {
    const alex = await openPhone(db);
    localStorage.clear(); // Sam's phone has its own storage
    const sam = await openPhone(db);

    act(() => alex.result.current.dispatch({ type: "idea/setVote", id: "i-camel", traveler: "Alex", voted: true }));
    await waitFor(() => expect(votes(sam.result.current.state)).toEqual(["Alex"]));

    act(() => sam.result.current.dispatch({ type: "idea/setVote", id: "i-camel", traveler: "Sam", voted: true }));
    await waitFor(() => expect(votes(alex.result.current.state)).toEqual(["Alex", "Sam"]));
    expect(db.events).toHaveLength(2);
  });

  it("queues edits while offline and sends them when back online", async () => {
    const phone = await openPhone(db);
    db.online = false;

    act(() => phone.result.current.dispatch({ type: "budget/setTarget", amount: 6500 }));
    await waitFor(() => expect(phone.result.current.status).toBe("offline"));
    expect(phone.result.current.state?.budgetTarget).toBe(6500);
    expect(db.events).toHaveLength(0);

    db.online = true;
    act(() => {
      window.dispatchEvent(new Event("online"));
    });
    await waitFor(() => expect(phone.result.current.status).toBe("synced"));
    expect(db.events).toHaveLength(1);
  });

  it("opens from the offline copy when the server can't be reached", async () => {
    const first = await openPhone(db);
    act(() => first.result.current.dispatch({ type: "budget/setTarget", amount: 7777 }));
    await waitFor(() => expect(first.result.current.status).toBe("synced"));
    first.unmount();

    db.online = false;
    const reopened = renderPhone(db);
    expect(reopened.result.current.state?.budgetTarget).toBe(7777);
    await waitFor(() => expect(reopened.result.current.status).toBe("offline"));
  });
});
