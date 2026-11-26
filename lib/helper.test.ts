import { describe, expect, it } from "vitest";
import {
  analyzeHeadings,
  calculateOverallSeoPercentage,
  countKeywordOccurrences,
  getKeywordUsage,
  isDescriptionSeoFriendly,
  isKeywordTitleOptimal,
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

describe("countKeywordOccurrences", () => {
  it("treats regex metacharacters as literal text", () => {
    expect(countKeywordOccurrences("Learn C++ fast", "C++")).toBe(1);
    expect(countKeywordOccurrences("price (usd) today", "price (usd)")).toBe(1);
    expect(() => countKeywordOccurrences("a+b", "a+b")).not.toThrow();
  });

  it("does not match inside other words", () => {
    expect(countKeywordOccurrences("Node.js and NodeXjs", "Node.js")).toBe(1);
    expect(countKeywordOccurrences("seo, seo!", "seo")).toBe(2);
  });

  it("is case-insensitive and supports multi-word keywords", () => {
    expect(countKeywordOccurrences("Next JS SEO and next js seo", "next js seo")).toBe(2);
  });

  it("returns 0 for empty or whitespace-only values", () => {
    expect(countKeywordOccurrences("", "seo")).toBe(0);
    expect(countKeywordOccurrences("abc def", "   ")).toBe(0);
  });
});

describe("getKeywordUsage", () => {
  it("classifies title usage", () => {
    expect(getKeywordUsage("Learn SEO", "seo", "title").status).toBe("optimal");
    expect(getKeywordUsage("Learn SEO and SEO", "seo", "title").count).toBe(2);
    expect(getKeywordUsage("SEO SEO SEO", "seo", "title").status).toBe("overused");
    expect(getKeywordUsage("Nothing here", "seo", "title").status).toBe("missing");
  });

  it("classifies description usage", () => {
    expect(getKeywordUsage("seo seo seo", "seo", "description").status).toBe("optimal");
    expect(getKeywordUsage("seo seo seo seo", "seo", "description").status).toBe("overused");
  });
});

describe("description limits", () => {
  it("accepts 120-160 characters", () => {
    expect(isDescriptionSeoFriendly("d".repeat(120))).toBe(true);
    expect(isDescriptionSeoFriendly("d".repeat(160))).toBe(true);
    expect(isDescriptionSeoFriendly("d".repeat(119))).toBe(false);
    expect(isDescriptionSeoFriendly("d".repeat(161))).toBe(false);
  });
});

describe("score clamping", () => {
  it("never returns a negative or >100 score", () => {
    const veryLongTitle = calculateOverallSeoPercentage("t".repeat(600), "d".repeat(155));
    const veryLongDescription = calculateOverallSeoPercentage("t".repeat(55), "d".repeat(400));

    for (const score of [veryLongTitle, veryLongDescription]) {
      expect(score).toBeGreaterThanOrEqual(0);
      expect(score).toBeLessThanOrEqual(100);
    }
  });

  it("gives a long title 0 for the length metric, not a negative number", () => {
    // title metric 0, description metric 100 -> 50
    expect(calculateOverallSeoPercentage("t".repeat(600), "d".repeat(155))).toBe(50);
  });
});

describe("keyword regression", () => {
  it("does not throw and counts C++ correctly", () => {
    expect(() => isKeywordTitleOptimal("Learn C++ fast", "C++")).not.toThrow();
    expect(isKeywordTitleOptimal("Learn C++ fast", "C++")).toBe(true);
  });
});

describe("heading rules", () => {
  it("flags upward skips", () => {
    const result = analyzeHeadings([
      { tag: "h1", text: "Title" },
      { tag: "h2", text: "Section" },
      { tag: "h4", text: "Skipped" },
    ]);
    expect(result.issues.some((issue) => issue.message.includes("level skip"))).toBe(true);
    expect(result.score).toBeLessThan(100);
  });

  it("does not flag normal descending section closes", () => {
    const result = analyzeHeadings([
      { tag: "h1", text: "Title" },
      { tag: "h2", text: "Section" },
      { tag: "h3", text: "Subsection" },
      { tag: "h2", text: "Next section" },
    ]);
    expect(result.issues.some((issue) => issue.message.includes("decrease"))).toBe(false);
    expect(result.score).toBe(100);
  });
});
