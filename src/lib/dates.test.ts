import { describe, expect, it } from "vitest";
import { daysUntil, formatDateRange, formatDay } from "./dates";

describe("dates", () => {
  it("counts whole days until the trip", () => {
    expect(daysUntil("2027-04-03", new Date(2026, 10, 20, 18, 30))).toBe(134);
  });
  it("formats a day label", () => expect(formatDay("2027-04-03")).toBe("Sat, Apr 3"));
  it("formats a date range", () => expect(formatDateRange("2027-04-03", "2027-04-17")).toBe("Apr 3 – Apr 17, 2027"));
});
