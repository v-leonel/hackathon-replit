const DEFAULT_AI_ERROR =
  "Não foi possível usar o recurso de IA agora. Tente novamente em instantes.";

/**
 * Extract a friendly, Portuguese-facing message from an error thrown by the
 * generated API client (an `ApiError` carrying `{ message }` in `.data`).
 * Falls back to a generic AI message when nothing usable is available.
 */
export function getAiErrorMessage(err: unknown): string {
  if (err && typeof err === "object") {
    const data = (err as { data?: unknown }).data;
    if (data && typeof data === "object") {
      const message = (data as { message?: unknown }).message;
      if (typeof message === "string" && message.trim() !== "") {
        return message;
      }
    }
  }
  return DEFAULT_AI_ERROR;
}
