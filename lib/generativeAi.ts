"use server";

import { GoogleGenerativeAI, SchemaType } from "@google/generative-ai";
import { headers } from "next/headers";
import { AiInputError, validateAiInput } from "./ai-input";
import { consume } from "./rate-limit";
import type { AiResult } from "./ai-types";

const RATE_LIMIT = { capacity: 10, refillPerMinute: 10 } as const;

export async function generativeAi(
  titleAI: string,
  descriptionAI: string,
  keywordAI?: string
): Promise<AiResult> {
  let input: ReturnType<typeof validateAiInput>;

  try {
    input = validateAiInput(titleAI, descriptionAI, keywordAI);
  } catch (error) {
    return {
      ok: false,
      error:
        error instanceof AiInputError
          ? error.message
          : "Invalid input for AI generation.",
    };
  }

  const requestHeaders = await headers();
  const forwardedFor = requestHeaders.get("x-forwarded-for") ?? "local";
  const ip = forwardedFor.split(",")[0]?.trim() || "local";

  const limit = consume(`ai:${ip}`, RATE_LIMIT);
  if (!limit.allowed) {
    return {
      ok: false,
      error: `Too many AI requests. Try again in ${limit.retryAfterSeconds} seconds.`,
    };
  }

  const apiKey = process.env.API_Key ?? process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return {
      ok: false,
      error: "AI generation is not configured on this deployment.",
    };
  }

  const { title, description, keyword } = input;

  const prompt = keyword
    ? `Generate an SEO meta title (50-60 characters, keyword "${keyword}" at the start, unique, no keyword stuffing) and a meta description (120-160 characters, keyword in the first 100 characters, include a call to action, a benefit, and urgency). Current title: "${title}". Current description: "${description}".`
    : `Generate an SEO meta title (50-60 characters, unique, click-worthy) and a meta description (120-160 characters, include a call to action, a benefit, and urgency). Current title: "${title}". Current description: "${description}".`;

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: {
          type: SchemaType.OBJECT,
          properties: {
            title: {
              type: SchemaType.STRING,
              description: "SEO meta title, 50-60 characters",
            },
            description: {
              type: SchemaType.STRING,
              description: "SEO meta description, 120-160 characters",
            },
          },
          required: ["title", "description"],
        },
      },
    });

    const text = result.response.text();
    const parsed = JSON.parse(text) as {
      title?: unknown;
      description?: unknown;
    };

    if (
      typeof parsed.title !== "string" ||
      typeof parsed.description !== "string" ||
      !parsed.title.trim() ||
      !parsed.description.trim()
    ) {
      return {
        ok: false,
        error: "The AI returned an unexpected response. Please try again.",
      };
    }

    return {
      ok: true,
      suggestion: {
        title: parsed.title.trim(),
        description: parsed.description.trim(),
      },
    };
  } catch (error) {
    console.error(
      "AI generation failed:",
      error instanceof Error ? error.message : "unknown error"
    );
    return {
      ok: false,
      error: "AI generation failed. Please try again in a moment.",
    };
  }
}
