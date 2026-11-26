import { describe, expect, it } from "vitest";
import {
  AI_INPUT_LIMITS,
  AiInputError,
  validateAiInput,
} from "./ai-input";

describe("validateAiInput", () => {
  it("trims all values", () => {
    expect(validateAiInput("  Title  ", "  Description  ", "  seo  ")).toEqual({
      title: "Title",
      description: "Description",
      keyword: "seo",
    });
  });

  it("rejects empty title and description", () => {
    expect(() => validateAiInput("   ", "")).toThrow(AiInputError);
  });

  it("accepts title-only and description-only input", () => {
    expect(() => validateAiInput("Title", "")).not.toThrow();
    expect(() => validateAiInput("", "Description")).not.toThrow();
  });

  it("rejects over-limit values", () => {
    expect(() =>
      validateAiInput("t".repeat(AI_INPUT_LIMITS.title + 1), "")
    ).toThrow(AiInputError);
    expect(() =>
      validateAiInput("", "d".repeat(AI_INPUT_LIMITS.description + 1))
    ).toThrow(AiInputError);
    expect(() =>
      validateAiInput("Title", "Description", "k".repeat(AI_INPUT_LIMITS.keyword + 1))
    ).toThrow(AiInputError);
  });
});
