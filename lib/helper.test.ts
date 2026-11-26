import { describe, expect, it } from "vitest";
import {
  analyzeHeadings,
  calculateOverallSeoPercentage,
  isTitleSeoFriendly,
} from "./helper";

describe("isTitleSeoFriendly", () => {
  it("accepts the inclusive 50-60 character range", () => {
    expect(isTitleSeoFriendly("a".repeat(50))).toBe(true);
    expect(isTitleSeoFriendly("a".repeat(60))).toBe(true);
  });

  it("rejects titles outside the range", () => {
    expect(isTitleSeoFriendly("a".repeat(49))).toBe(false);
    expect(isTitleSeoFriendly("a".repeat(61))).toBe(false);
  });

  it("rejects an empty title", () => {
    expect(isTitleSeoFriendly("")).toBeFalsy();
  });
});

describe("analyzeHeadings", () => {
  it("gives a single H1 a perfect score", () => {
    const result = analyzeHeadings([{ tag: "h1", text: "Page title" }]);
    expect(result.counts.h1).toBe(1);
    expect(result.score).toBe(100);
  });

  it("penalizes a missing H1", () => {
    const result = analyzeHeadings([{ tag: "h2", text: "Section" }]);
    expect(result.counts.h1).toBe(0);
    expect(result.score).toBeLessThan(100);
  });
});

describe("calculateOverallSeoPercentage", () => {
  it("returns 100 when title and description are both in range", () => {
    expect(calculateOverallSeoPercentage("a".repeat(55), "b".repeat(155))).toBe(
      100
    );
  });
});
