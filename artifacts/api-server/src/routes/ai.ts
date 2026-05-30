import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, politiciansTable, promisesTable } from "@workspace/db";
import {
  ParsePromiseBody,
  ParsePromiseResponse,
  EvaluatePromiseBody,
  EvaluatePromiseResponse,
  ChatWithPoliticianBody,
  ChatWithPoliticianResponse,
} from "@workspace/api-zod";
import { getGemini, AI_MODEL, classifyAiError, AI_PARSE_ERROR } from "../lib/gemini";
import { computeStats } from "../lib/stats";

const router: IRouter = Router();

const CATEGORY_LABELS: Record<string, string> = {
  educacao: "Educação",
  saude: "Saúde",
  seguranca: "Segurança",
  mobilidade: "Mobilidade",
  habitacao: "Habitação",
};

const STATUS_LABELS: Record<string, string> = {
  concluida: "Concluída",
  em_andamento: "Em andamento",
  sem_evidencias: "Sem evidências",
};

function noKey(res: import("express").Response): void {
  res.status(503).json({
    message:
      "Recurso de IA indisponível: a chave da API do Gemini (GEMINI_API_KEY) não está configurada.",
  });
}

function extractJson(text: string): unknown {
  const cleaned = text
    .replace(/```json/gi, "")
    .replace(/```/g, "")
    .trim();
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start === -1 || end === -1) return null;
  try {
    return JSON.parse(cleaned.slice(start, end + 1));
  } catch {
    return null;
  }
}

router.post("/ai/parse-promise", async (req, res): Promise<void> => {
  const parsed = ParsePromiseBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ message: parsed.error.message });
    return;
  }

  const ai = getGemini();
  if (!ai) {
    noKey(res);
    return;
  }

  let content = "";
  try {
    const response = await ai.models.generateContent({
      model: AI_MODEL,
      contents: parsed.data.text,
      config: {
        systemInstruction:
          "Você é um analista de promessas eleitorais. Extraia dados estruturados de uma promessa em português. Responda APENAS com um objeto JSON com as chaves: action (string, a ação principal de forma concisa), category (uma de: educacao, saude, seguranca, mobilidade, habitacao), deadline (ano como número inteiro ou null), quantity (número inteiro ou null), unit (string ou null). Escolha a categoria mais adequada mesmo que não seja explícita.",
        responseMimeType: "application/json",
      },
    });
    content = response.text ?? "";
  } catch (err) {
    req.log.error({ err }, "Gemini parse-promise failed");
    const info = classifyAiError(err);
    res.status(info.status).json({ message: info.message, code: info.code });
    return;
  }

  const json = extractJson(content) as Record<string, unknown> | null;

  if (!json) {
    res.status(AI_PARSE_ERROR.status).json({ message: AI_PARSE_ERROR.message, code: AI_PARSE_ERROR.code });
    return;
  }

  const validCategories = ["educacao", "saude", "seguranca", "mobilidade", "habitacao"];
  const category = validCategories.includes(String(json.category))
    ? (json.category as string)
    : "educacao";

  const result = {
    action: typeof json.action === "string" ? json.action : parsed.data.text.slice(0, 120),
    category,
    deadline:
      typeof json.deadline === "number"
        ? Math.trunc(json.deadline)
        : json.deadline == null
          ? null
          : Number.isFinite(Number(json.deadline))
            ? Math.trunc(Number(json.deadline))
            : null,
    quantity:
      typeof json.quantity === "number"
        ? Math.trunc(json.quantity)
        : json.quantity == null
          ? null
          : Number.isFinite(Number(json.quantity))
            ? Math.trunc(Number(json.quantity))
            : null,
    unit: typeof json.unit === "string" && json.unit.length > 0 ? json.unit : null,
  };

  res.json(ParsePromiseResponse.parse(result));
});

router.post("/ai/evaluate", async (req, res): Promise<void> => {
  const parsed = EvaluatePromiseBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ message: parsed.error.message });
    return;
  }

  const ai = getGemini();
  if (!ai) {
    noKey(res);
    return;
  }

  const evidenceText =
    parsed.data.evidence.length > 0
      ? parsed.data.evidence
          .map((e, i) => `Evidência ${i + 1}: ${e.title}\n${e.description}`)
          .join("\n\n")
      : "Nenhuma evidência fornecida.";

  let content = "";
  try {
    const response = await ai.models.generateContent({
      model: AI_MODEL,
      contents: `Promessa: ${parsed.data.promiseText}\n\n${evidenceText}`,
      config: {
        systemInstruction:
          "Você é um avaliador imparcial de cumprimento de promessas eleitorais. Com base na promessa e nas evidências, classifique o cumprimento. Responda APENAS com JSON contendo: status (uma de: concluida, em_andamento, sem_evidencias), confidence (inteiro de 0 a 100), justification (texto em português explicando a classificação). Se não houver evidências suficientes, use sem_evidencias.",
        responseMimeType: "application/json",
      },
    });
    content = response.text ?? "";
  } catch (err) {
    req.log.error({ err }, "Gemini evaluate failed");
    const info = classifyAiError(err);
    res.status(info.status).json({ message: info.message, code: info.code });
    return;
  }

  const json = extractJson(content) as Record<string, unknown> | null;

  if (!json) {
    res.status(AI_PARSE_ERROR.status).json({ message: AI_PARSE_ERROR.message, code: AI_PARSE_ERROR.code });
    return;
  }

  const validStatus = ["concluida", "em_andamento", "sem_evidencias"];
  const status = validStatus.includes(String(json.status))
    ? (json.status as string)
    : "sem_evidencias";
  let confidence = Number(json.confidence);
  if (!Number.isFinite(confidence)) confidence = 0;
  confidence = Math.max(0, Math.min(100, Math.trunc(confidence)));

  res.json(
    EvaluatePromiseResponse.parse({
      status,
      confidence,
      justification:
        typeof json.justification === "string"
          ? json.justification
          : "Sem justificativa disponível.",
    }),
  );
});

router.post("/ai/chat", async (req, res): Promise<void> => {
  const parsed = ChatWithPoliticianBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ message: parsed.error.message });
    return;
  }

  const ai = getGemini();
  if (!ai) {
    noKey(res);
    return;
  }

  const [politician] = await db
    .select()
    .from(politiciansTable)
    .where(eq(politiciansTable.id, parsed.data.politicianId));

  if (!politician) {
    res.status(404).json({ message: "Político não encontrado" });
    return;
  }

  const promises = await db
    .select()
    .from(promisesTable)
    .where(eq(promisesTable.politicianId, politician.id));

  const stats = computeStats(politician.id, promises);

  const promisesText = promises
    .map(
      (p) =>
        `- [${STATUS_LABELS[p.status] ?? p.status}] (${CATEGORY_LABELS[p.category] ?? p.category}, prazo ${p.deadline}) ${p.text}`,
    )
    .join("\n");

  const context = `Dados do(a) político(a):
Nome: ${politician.name}
Cargo: ${politician.role}
Partido: ${politician.party}
Estado: ${politician.state}
Mandato: ${politician.mandateStart}–${politician.mandateEnd}
Biografia: ${politician.bio}

Índice de Confiabilidade: ${stats.reliabilityIndex}/100
Promessas: ${stats.total} no total — ${stats.completed} concluídas, ${stats.inProgress} em andamento, ${stats.noEvidence} sem evidências.

Lista de promessas:
${promisesText}`;

  const history = (parsed.data.history ?? []).map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));

  let reply = "Desculpe, não consegui gerar uma resposta.";
  try {
    const response = await ai.models.generateContent({
      model: AI_MODEL,
      contents: [
        ...history,
        { role: "user", parts: [{ text: parsed.data.message }] },
      ],
      config: {
        systemInstruction: `Você é o assistente de transparência da PromessaTracker. Responda em português, de forma clara e imparcial, usando EXCLUSIVAMENTE os dados fornecidos abaixo sobre ${politician.name}. Se a informação não estiver nos dados, diga que não há informação disponível. Não invente fatos.\n\n${context}`,
      },
    });
    reply = response.text ?? reply;
  } catch (err) {
    req.log.error({ err }, "Gemini chat failed");
    const info = classifyAiError(err);
    res.status(info.status).json({ message: info.message, code: info.code });
    return;
  }

  res.json(ChatWithPoliticianResponse.parse({ reply }));
});

export default router;
