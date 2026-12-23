import { describe, expect, it } from "vitest";
import { discoverKeywords, isNearPageOne, scoreKeyword } from "@/lib/keywords";

describe("keyword scoring", () => {
  it("scores volume, difficulty, intent, GEO potential, and opportunity", () => {
    const scored = scoreKeyword({ phrase: "how to layer retinol and peptides", volume: 880, difficulty: 19 });
    expect(scored.volume).toBe(880);
    expect(scored.difficulty).toBe(19);
    expect(scored.intent).toBe("informational");
    expect(scored.geoPotential).toBeGreaterThan(40);
    expect(scored.opportunity).toBeGreaterThan(40);
    expect(scored.opportunity).toBeLessThanOrEqual(100);
  });

  it("boosts near-page-1 Search Console queries", () => {
    const plain = scoreKeyword({ phrase: "azelaic acid how to use", volume: 990, difficulty: 18 });
    const near = scoreKeyword({ phrase: "azelaic acid how to use", volume: 990, difficulty: 18, gscPosition: 8.7 });
    expect(near.nearPageOne).toBe(true);
    expect(near.opportunity).toBeGreaterThan(plain.opportunity);
    expect(isNearPageOne(8)).toBe(true);
    expect(isNearPageOne(20)).toBe(true);
    expect(isNearPageOne(7.9)).toBe(false);
    expect(isNearPageOne(21)).toBe(false);
  });

  it("discovers a ranked set of keywords", () => {
    const rows = discoverKeywords("clean botanical skincare", "en", 8);
    expect(rows.length).toBeGreaterThanOrEqual(8);
    expect(rows[0].opportunity).toBeGreaterThanOrEqual(rows[rows.length - 1].opportunity);
  });
});
