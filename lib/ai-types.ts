export interface AiSuggestion {
  title: string;
  description: string;
}

export type AiResult =
  | { ok: true; suggestion: AiSuggestion }
  | { ok: false; error: string };
