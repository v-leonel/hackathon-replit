---
name: Gemini own-key setup
description: Why PromessaTracker calls Gemini with the user's own API key instead of the Replit AI integration
---

The PromessaTracker AI features (parse-promise, evaluate, chat) call Google Gemini through the `@google/genai` SDK directly, using a single server-held `GEMINI_API_KEY` secret.

**Why:** The Replit AI integration proxy (`setupReplitAIIntegrations`) was blocked by phone verification on the user's account, so the integration approach (dummy keys + proxy base URL) is not available here. The user explicitly opted to supply their own key.

**How to apply:**
- Do NOT try to wire the `ai-integrations-gemini` skill's proxy package for this project — it expects `AI_INTEGRATIONS_GEMINI_BASE_URL`/`AI_INTEGRATIONS_GEMINI_API_KEY` which are not set.
- The helper `getGemini()` returns null when `GEMINI_API_KEY` is absent; AI routes then return 503. This is intentional graceful degradation.
- It is a single shared server key (the user's), not per-user — AI endpoints are an open proxy to Gemini. If this ever goes to real production, add auth + rate limiting on `/api/ai/*` (flagged but intentionally out of scope for the hackathon MVP).
