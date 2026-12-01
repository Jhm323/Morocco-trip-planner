import { describe, expect, it, vi } from "vitest";
import { seedTrip } from "../data/seedTrip";
import { parseStoredTrip } from "./tripStorage";

describe("parseStoredTrip", () => {
  it("returns the seed when nothing is stored", () => expect(parseStoredTrip(null)).toEqual(seedTrip()));

  it("restores valid saved state", () => {
    const saved = { ...seedTrip(), budgetTarget: 8000 };
    expect(parseStoredTrip(JSON.stringify(saved)).budgetTarget).toBe(8000);
  });

  it("falls back to the seed on corrupt or wrong-shaped data", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    expect(parseStoredTrip("{not json").version).toBe(1);
    expect(parseStoredTrip(JSON.stringify({ version: 2 })).days).toHaveLength(15);
    expect(warn).toHaveBeenCalledTimes(2);
    warn.mockRestore();
  });
});
