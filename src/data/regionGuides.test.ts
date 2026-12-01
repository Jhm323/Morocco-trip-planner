import { describe, expect, it } from "vitest";
import { PLACES } from "../types";
import { GENERAL_LINKS, REGION_GUIDES } from "./regionGuides";
import { RESOURCE_GROUPS } from "./resources";

describe("region guides", () => {
  it("covers every place once", () => {
    expect(REGION_GUIDES.map((guide) => guide.place).sort()).toEqual([...PLACES].sort());
  });
  it("only links to https URLs", () => {
    const urls = [...REGION_GUIDES.flatMap((guide) => guide.links), ...GENERAL_LINKS, ...RESOURCE_GROUPS.flatMap((group) => group.links)].map((link) => link.url);
    for (const url of urls) expect(url).toMatch(/^https:\/\//);
  });
});
