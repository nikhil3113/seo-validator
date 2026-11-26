export const AI_INPUT_LIMITS = {
  title: 300,
  description: 600,
  keyword: 100,
} as const;

export class AiInputError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AiInputError";
  }
}

export interface AiInput {
  title: string;
  description: string;
  keyword: string;
}

export function validateAiInput(
  title: string,
  description: string,
  keyword = ""
): AiInput {
  const normalizedTitle = (title ?? "").trim();
  const normalizedDescription = (description ?? "").trim();
  const normalizedKeyword = (keyword ?? "").trim();

  if (normalizedTitle.length > AI_INPUT_LIMITS.title) {
    throw new AiInputError(
      `Title must be ${AI_INPUT_LIMITS.title} characters or fewer for AI generation.`
    );
  }
  if (normalizedDescription.length > AI_INPUT_LIMITS.description) {
    throw new AiInputError(
      `Description must be ${AI_INPUT_LIMITS.description} characters or fewer for AI generation.`
    );
  }
  if (normalizedKeyword.length > AI_INPUT_LIMITS.keyword) {
    throw new AiInputError(
      `Keyword must be ${AI_INPUT_LIMITS.keyword} characters or fewer.`
    );
  }
  if (!normalizedTitle && !normalizedDescription) {
    throw new AiInputError(
      "Add a title or description before generating a suggestion."
    );
  }

  return {
    title: normalizedTitle,
    description: normalizedDescription,
    keyword: normalizedKeyword,
  };
}
