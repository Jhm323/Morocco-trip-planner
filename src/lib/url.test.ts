import { describe, expect, it } from "vitest";
import { hostnameOf, toSafeUrl } from "./url";

describe("toSafeUrl", () => {
  it("keeps https links", () => expect(toSafeUrl("https://imliltrek.com/")).toBe("https://imliltrek.com/"));
  it("adds https to bare domains", () => expect(toSafeUrl("imliltrek.com")).toBe("https://imliltrek.com/"));
  it("rejects javascript: and other schemes", () => {
    expect(toSafeUrl("javascript:alert(1)")).toBeNull();
    expect(toSafeUrl("ftp://example.com")).toBeNull();
  });
  it("returns null for blank input", () => expect(toSafeUrl("  ")).toBeNull());
});

describe("hostnameOf", () => {
  it("strips www", () => expect(hostnameOf("https://www.headout.com/x")).toBe("headout.com"));
});
