import { describe, expect, it } from "vitest";
import { friendlyAuthError } from "./authErrors";

describe("friendlyAuthError", () => {
  it("explains known codes", () => {
    expect(friendlyAuthError({ code: "invalid_credentials" })).toMatch(/don't match/);
    expect(friendlyAuthError({ code: "over_email_send_rate_limit" })).toMatch(/password/);
  });
  it("treats unknown 429s as rate limits", () => {
    expect(friendlyAuthError({ status: 429 })).toMatch(/Too many attempts/);
  });
  it("falls back to the raw message", () => {
    expect(friendlyAuthError({ message: "boom" })).toBe("Sign-in failed: boom");
  });
});
