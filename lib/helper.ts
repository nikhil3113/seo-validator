export interface HeadingEntry {
  tag: string;
  text: string;
}

export interface HeadingIssue {
  severity: "error" | "warning" | "success";
  message: string;
}

export interface HeadingAnalysisResult {
  issues: HeadingIssue[];
  counts: Record<string, number>;
  score: number;
}

const HEADING_LEVELS = { h1: 1, h2: 2, h3: 3, h4: 4, h5: 5, h6: 6 };

export function analyzeHeadings(headings: HeadingEntry[]): HeadingAnalysisResult {
  const issues: HeadingIssue[] = [];
  const counts: Record<string, number> = { h1: 0, h2: 0, h3: 0, h4: 0, h5: 0, h6: 0 };
  let score = 100;

  headings.forEach((h) => {
    if (counts[h.tag] !== undefined) counts[h.tag]++;
  });

  const h1Count = counts.h1;

  if (h1Count === 0) {
    issues.push({
      severity: "error",
      message: "Missing H1 tag. Every page should have exactly one H1 heading.",
    });
    score -= 30;
  } else if (h1Count > 1) {
    issues.push({
      severity: "error",
      message: `Found ${h1Count} H1 tags. Use only one H1 per page for optimal SEO.`,
    });
    score -= 25;
  } else {
    issues.push({
      severity: "success",
      message: "Exactly one H1 tag found — good structure.",
    });
  }

  const emptyHeadings = headings.filter((h) => !h.text);
  if (emptyHeadings.length > 0) {
    const tags = [...new Set(emptyHeadings.map((h) => h.tag))].join(", ");
    issues.push({
      severity: "warning",
      message: `Found ${emptyHeadings.length} empty heading(s) (${tags}). Add descriptive text to improve accessibility and SEO.`,
    });
    score -= emptyHeadings.length * 5;
  }

  let prevLevel = 0;
  for (const h of headings) {
    const level = HEADING_LEVELS[h.tag as keyof typeof HEADING_LEVELS] ?? 0;
    if (prevLevel > 0 && level > prevLevel + 1) {
      issues.push({
        severity: "warning",
        message: `Heading level skip: ${h.tag} found after h${prevLevel}. Don't skip heading levels (e.g., H2 to H4).`,
      });
      score -= 8;
    }
    prevLevel = level;
  }

  if (issues.every((i) => i.severity === "success")) {
    issues.push({
      severity: "success",
      message: "Heading structure follows SEO best practices.",
    });
  }

  score = Math.max(0, Math.min(100, score));

  return { issues, counts, score };
}

export const SEO_LIMITS = {
  title: { min: 50, max: 60 }, // Optimal SEO title character limits
  description: { min: 120, max: 160 }, // Optimal SEO description character limits
};

export const isTitleSeoFriendly = (title: string) => {
  return (
    title &&
    title.length >= SEO_LIMITS.title.min &&
    title.length <= SEO_LIMITS.title.max
  );
};
export const isDescriptionSeoFriendly = (description: string) => {
  return (
    description &&
    description.length >= SEO_LIMITS.description.min &&
    description.length <= SEO_LIMITS.description.max
  );
};

export const Keywords_Limits = {
  title: { min: 1, max: 2 },
  description: { min: 1, max: 3 },
};

export type KeywordStatus = "missing" | "optimal" | "overused";

export interface KeywordUsage {
  count: number;
  status: KeywordStatus;
  min: number;
  max: number;
}

const WORD_CHAR = "[\\p{L}\\p{N}_]";
const MAX_KEYWORD_LENGTH = 200;

export function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Counts whole-word, case-insensitive occurrences of `keyword` in `text`.
 * The keyword is treated as a literal string, not a regular expression.
 */
export function countKeywordOccurrences(text: string, keyword: string): number {
  const needle = keyword.trim();
  if (!text || !needle || needle.length > MAX_KEYWORD_LENGTH) return 0;

  const pattern = new RegExp(
    `(?<!${WORD_CHAR})${escapeRegExp(needle)}(?!${WORD_CHAR})`,
    "giu"
  );

  return Array.from(text.matchAll(pattern)).length;
}

export function getKeywordUsage(
  text: string,
  keyword: string,
  type: "title" | "description"
): KeywordUsage {
  const limits = Keywords_Limits[type];
  const count = countKeywordOccurrences(text, keyword);

  const status: KeywordStatus =
    count === 0
      ? "missing"
      : count > limits.max
        ? "overused"
        : count < limits.min
          ? "missing"
          : "optimal";

  return { count, status, min: limits.min, max: limits.max };
}

export const isKeywordTitleOptimal = (title: string, keyword: string) =>
  getKeywordUsage(title, keyword, "title").status === "optimal";

export const isKeywordDescriptionOptimal = (
  description: string,
  keyword: string
) => getKeywordUsage(description, keyword, "description").status === "optimal";

export const calculateOverallSeoPercentage = (
  title?: string,
  description?: string,
  keyword?: string,
  headingScore?: number
) => {
  const scoreLength = (text: string, type: "title" | "description") => {
    if (!text) return 0;

    const { min, max } = SEO_LIMITS[type];
    const length = text.length;

    if (length < min) return Math.round((length / min) * 100);
    if (length <= max) return 100;

    // Linear decay from 100 at `max` to 0 at `2 * max`, never negative.
    return Math.max(0, Math.round(((2 * max - length) / max) * 100));
  };
  const scoreKeyword = (
    text: string,
    keyword: string,
    type: "title" | "description"
  ) => {
    const { count, max } = getKeywordUsage(text, keyword, type);

    if (count === 0) return 0;
    if (count <= max) return 100;

    return Math.max(0, Math.round(((2 * max - count) / max) * 100));
  };

  const normalizedKeyword = keyword?.trim();

  let totalScore = 0;
  let totalMetrics = 0;

  if (title) {
    const titlePercentage = scoreLength(title, "title");
    totalScore += titlePercentage;
    totalMetrics++;

    if (normalizedKeyword) {
      const keywordTitlePercentage = scoreKeyword(
        title,
        normalizedKeyword,
        "title"
      );
      totalScore += keywordTitlePercentage;
      totalMetrics++;
    }
  }

  if (description) {
    const descriptionPercentage = scoreLength(description, "description");
    totalScore += descriptionPercentage;
    totalMetrics++;

    if (normalizedKeyword) {
      const keywordDescriptionPercentage = scoreKeyword(
        description,
        normalizedKeyword,
        "description"
      );
      totalScore += keywordDescriptionPercentage;
      totalMetrics++;
    }
  }

  if (headingScore !== undefined) {
    totalScore += headingScore;
    totalMetrics++;
  }

  if (totalMetrics === 0) return 0;

  return Math.max(0, Math.min(100, Math.round(totalScore / totalMetrics)));
};
