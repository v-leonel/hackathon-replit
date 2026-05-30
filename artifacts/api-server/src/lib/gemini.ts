import { GoogleGenAI } from "@google/genai";

let client: GoogleGenAI | null = null;

export function getGemini(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  if (!client) {
    client = new GoogleGenAI({ apiKey });
  }
  return client;
}

export const AI_MODEL = process.env.GEMINI_MODEL ?? "gemini-2.5-flash";

export type AiErrorCode = "auth" | "rate_limit" | "parse_error" | "unavailable";

export interface AiErrorInfo {
  status: number;
  code: AiErrorCode;
  message: string;
}

function extractStatus(err: unknown): number | null {
  if (err && typeof err === "object") {
    const status = (err as { status?: unknown }).status;
    if (typeof status === "number") return status;
    const code = (err as { code?: unknown }).code;
    if (typeof code === "number") return code;
  }
  return null;
}

/**
 * Classify an error thrown while calling Gemini into a friendly,
 * Portuguese-facing error with an appropriate HTTP status and a machine
 * readable code so the frontend can react accordingly.
 */
export function classifyAiError(err: unknown): AiErrorInfo {
  const status = extractStatus(err);
  const message = (err instanceof Error ? err.message : String(err ?? "")).toLowerCase();

  if (
    status === 429 ||
    /quota|rate.?limit|resource_exhausted|too many requests/.test(message)
  ) {
    return {
      status: 429,
      code: "rate_limit",
      message:
        "O serviço de IA atingiu o limite de uso no momento. Aguarde alguns instantes e tente novamente.",
    };
  }

  if (
    status === 401 ||
    status === 403 ||
    /api[ _]?key|api_key_invalid|permission_denied|unauthenticated|invalid authentication|forbidden/.test(
      message,
    )
  ) {
    return {
      status: 502,
      code: "auth",
      message:
        "O recurso de IA está temporariamente indisponível por um problema de configuração. Tente novamente mais tarde.",
    };
  }

  return {
    status: 502,
    code: "unavailable",
    message: "Falha ao consultar a IA. Tente novamente em instantes.",
  };
}

export const AI_PARSE_ERROR: AiErrorInfo = {
  status: 502,
  code: "parse_error",
  message: "Não foi possível interpretar a resposta da IA. Tente novamente.",
};
