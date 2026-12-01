import { describe, expect, it } from "vitest";
import { formatUsd, parseAmount, remainingBudget, totalBudget } from "./budget";

const items = [
  { id: "a", label: "Flights", amount: 1800 },
  { id: "b", label: "Hotels", amount: 1440 },
];

describe("budget", () => {
  it("totals line items", () => expect(totalBudget(items)).toBe(3240));
  it("computes remaining against the target", () => expect(remainingBudget(items, 7000)).toBe(3760));
  it("formats USD without cents", () => expect(formatUsd(4790)).toBe("$4,790"));
  it("parses amounts with symbols and commas", () => expect(parseAmount("$1,250")).toBe(1250));
  it("rejects negative or non-numeric input", () => {
    expect(parseAmount("-5")).toBeNull();
    expect(parseAmount("abc")).toBeNull();
  });
});
