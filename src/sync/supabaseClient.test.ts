import { describe, expect, it } from "vitest";
import { normalizeProjectUrl } from "./supabaseClient";

describe("normalizeProjectUrl", () => {
  it("strips the REST path and trailing slashes", () => {
    expect(normalizeProjectUrl("https://abc.supabase.co/rest/v1/")).toBe("https://abc.supabase.co");
    expect(normalizeProjectUrl(" https://abc.supabase.co/ ")).toBe("https://abc.supabase.co");
    expect(normalizeProjectUrl("https://abc.supabase.co")).toBe("https://abc.supabase.co");
  });
});
