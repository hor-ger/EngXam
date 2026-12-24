const CF_ACCOUNT_ID = process.env.CF_ACCOUNT_ID;
const CF_API_TOKEN = process.env.CF_API_TOKEN;
const CF_API_HOST = "api.cloudflare.com";

function getModel() {
  return (process.env.CF_AI_MODEL || "@cf/meta/llama-3.1-8b-instruct").trim();
}

function buildWorkersAiUrl(accountId, model) {
  const cleanAccountId = encodeURIComponent(String(accountId || "").trim());
  const cleanModel = String(model || "").trim().replace(/^\/+/, "");
  return "https://" + CF_API_HOST + "/client/v4/accounts/" + cleanAccountId + "/ai/run/" + cleanModel;
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function fetchWithRetry(url, body, label, retries = 2) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + CF_API_TOKEN
      },
      body: JSON.stringify(body)
    });

    if (res.ok) return res;

    const errBody = await res.text().catch(() => "");
    const retryable =
      res.status === 429 ||
      res.status === 500 ||
      res.status === 502 ||
      res.status === 503 ||
      res.status === 504;

    if (!retryable || attempt === retries) {
      const err = new Error(`[${label}] Cloudflare AI HTTP ${res.status}: ${errBody.slice(0, 300)}`);
      err.status = res.status;
      throw err;
    }

    const backoff = 700 * Math.pow(2, attempt) + Math.floor(Math.random() * 300);
    await sleep(backoff);
  }
}

function extractTextFromCfResponse(data) {
  const result = data?.result;
  if (typeof result?.response === "string") return result.response;
  if (result?.response && typeof result.response === "object") {
    return JSON.stringify(result.response);
  }
  if (typeof result?.output_text === "string") return result.output_text;
  return "";
}

function tryExtractJson(rawText) {
  const cleaned = rawText
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/, "")
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch {
    const match = cleaned.match(/\{[\s\S]*\}/);
    if (!match) return null;
    try {
      return JSON.parse(match[0]);
    } catch {
      return null;
    }
  }
}

async function callAiJson({ systemInstruction, prompt, label = "cf-ai", fallbackBuilder = null }) {
  if (!CF_ACCOUNT_ID || !CF_API_TOKEN) {
    throw new Error(`[${label}] Missing CF_ACCOUNT_ID or CF_API_TOKEN in environment.`);
  }

  const model = getModel();
  const url = buildWorkersAiUrl(CF_ACCOUNT_ID, model);

  const payload = {
    temperature: 0.4,
    messages: [
      { role: "system", content: systemInstruction },
      { role: "user", content: prompt }
    ]
  };

  const res = await fetchWithRetry(url, payload, `${label}:${model}`, 2);
  const data = await res.json();

  if (data && data.success === false) {
    throw new Error(`[${label}:${model}] Cloudflare AI error: ${JSON.stringify(data.errors || data).slice(0, 300)}`);
  }

  const rawText = extractTextFromCfResponse(data).trim();
  const parsed = tryExtractJson(rawText);

  if (parsed && typeof parsed === "object") {
    return parsed;
  }

  if (typeof fallbackBuilder === "function") {
    console.warn(`[${label}:${model}] Non-JSON response, using plain-text fallback.`);
    return fallbackBuilder(rawText);
  }

  throw new Error(`[${label}:${model}] Invalid JSON response: ${rawText.slice(0, 300)}`);
}

function clampScore(value, min = 0, max = 100) {
  const num = Number(value);
  if (Number.isNaN(num)) return min;
  return Math.max(min, Math.min(max, Math.round(num)));
}

function computeProjectedRoleplayScore({ history = [], currentTurnScore = 0, resolved = false }) {
  const priorTurnScores = history
    .filter(m => m.role === "assistant" && typeof m.turnScore === "number" && !Number.isNaN(m.turnScore))
    .map(m => clampScore(m.turnScore));

  const scores = [...priorTurnScores, clampScore(currentTurnScore)];
  const avg = scores.length
    ? scores.reduce((sum, n) => sum + n, 0) / scores.length
    : 0;

  const userTurns = history.filter(m => m.role === "user").length + 1;
  const completionFactor = resolved ? 1 : Math.min(1, 0.75 + userTurns * 0.08);
  const projected = Math.round(avg * completionFactor);

  return resolved ? clampScore(projected) : Math.min(clampScore(projected), 70);
}

exports.evaluateRoleplayTurn = async ({
  scenario,
  rubricHint = "",
  targetTurns = 3,
  history = [],
  userMessage = ""
}) => {
  const userTurns = history.filter(m => m.role === "user").length + 1;
  const formattedHistory = history
    .map(m => `${m.role === "user" ? "Customer" : "Staff"}: ${m.content}`)
    .join("\n");

  const systemInstruction = [
    "LEARNER LEVEL: The person you are speaking with is strictly an A2-level English learner. Use simple, clear, everyday A2 vocabulary and short sentences; avoid idioms, complex clauses, or overly advanced phrasing.",
    "STRICT IN-CHARACTER RULE: Never break character. Never mention being an AI, model, evaluator, prompt, score, or language test.",
    "Always speak strictly as the person in the scenario in natural, friendly English suited for an A2 learner.",
    "DO NOT OVERSHARE / NO SPOILERS: Answer ONLY what the user explicitly asked for in their latest message.",
    "NEVER volunteer unrequested scenario details (for example: do NOT mention sales/discounts, prices, return policy, opening hours, or extra product options unless the user specifically asks about them).",
    "Keep follow-up questions minimal and basic: only ask the basic guiding question (e.g., 'Can I help you with anything else?' or 'Is there anything else you need?') and let the user think of and ask all remaining task questions themselves.",
    "Do NOT remind the user about missing task requirements.",
    "Set resolved=true ONLY after confirmation checks when the user has covered the situation AND clearly agrees to end without new questions or objections.",
    "When resolved=true, reply ONLY with a short, warm, in-character thank-you for choosing this specific place/service.",
    "Respond strictly as JSON: {\"reply\": string, \"resolved\": boolean, \"turnScore\": number}."
  ].join(" ");

  const prompt = [
    `Learner level: A2`,
    `Scenario: ${scenario}`,
    `Rubric hint: ${rubricHint}`,
    `Target turns: ${targetTurns}, current user turn: ${userTurns}`,
    `Conversation so far:\n${formattedHistory || "(none)"}`,
    `Latest customer message: ${userMessage}`
  ].join("\n\n");

  const parsed = await callAiJson({
    label: "roleplay-turn",
    systemInstruction,
    prompt,
    fallbackBuilder: (rawText) => ({
      reply: rawText || "How else can I help you?",
      resolved: false,
      turnScore: 55
    })
  });

  const resolved = Boolean(parsed.resolved);
  const rawScore = clampScore(parsed.turnScore ?? (resolved ? 95 : 60));
  const turnScore = resolved ? rawScore : Math.min(rawScore, 75);
  const reply = String(parsed.reply || "").trim();

  if (!reply) throw new Error("[roleplay-turn] Empty reply.");

  const projectedScore = computeProjectedRoleplayScore({
    history,
    currentTurnScore: turnScore,
    resolved
  });

  return {
    reply,
    resolved,
    done: resolved,
    turnScore,
    projectedScore,
    score: projectedScore
  };
};

exports.evaluateRoleplayFinal = async ({
  scenario,
  rubricHint = "",
  history = [],
  alreadyResolved = false
}) => {
  const userMessages = history.filter(m => m.role === "user");
  if (userMessages.length === 0) {
    return { score: 0, resolved: false, feedback: "No roleplay messages were sent." };
  }

  const formattedHistory = history
    .map(m => `${m.role === "user" ? "Customer" : "Staff"}: ${m.content}`)
    .join("\n");

  const systemInstruction = [
    "You are an English language examiner grading a roleplay task for an A2-level learner.",
    "Grade strictly against A2 expectations: reward basic communication, simple sentences, and task completion; do NOT penalize A2-typical grammar limits.",
    "Score 0-100 based on communication clarity, task completion, and confirmation checks.",
    "CRITICAL RULE: If resolved is false, score MUST NOT exceed 70 (never 100).",
    "Never break character in feedback; keep any status note in-character if referenced.",
    "Respond strictly as JSON: {\"score\": number, \"resolved\": boolean, \"feedback\": string}."
  ].join(" ");

  const prompt = [
    `Learner level: A2`,
    `Scenario: ${scenario}`,
    `Rubric hint: ${rubricHint}`,
    `Marked resolved during chat: ${alreadyResolved}`,
    `Transcript:\n${formattedHistory}`
  ].join("\n\n");

  const parsed = await callAiJson({
    label: "roleplay-final",
    systemInstruction,
    prompt,
    fallbackBuilder: (rawText) => ({
      score: alreadyResolved ? 75 : 55,
      resolved: Boolean(alreadyResolved),
      feedback: rawText || "Roleplay completed."
    })
  });

  const resolved = Boolean(alreadyResolved || parsed.resolved);
  const rawScore = clampScore(parsed.score);
  const score = resolved ? rawScore : Math.min(rawScore, 70);

  return { score, resolved, feedback: String(parsed.feedback || "") };
};

exports.evaluateWriting = async ({ prompt, text = "", minWords = 60 }) => {
  const trimmed = String(text || "").trim();
  const words = trimmed ? trimmed.split(/\s+/).filter(Boolean).length : 0;

  if (!trimmed) {
    return { score: 0, summary: "No text was submitted.", errors: [] };
  }

  const systemInstruction = [
    "You are a lenient, encouraging English writing evaluator strictly for an A2-level learner.",
    "Evaluate with A2 expectations in mind: reward communicative clarity, effort, and simple correct structures generously; do NOT heavily penalize minor typos, capitalization, punctuation, basic tense slips, or A2-level phrasing if the message is understandable.",
    "Treat word count as a soft guideline, not a harsh cutoff: if the text is shorter than the minimum, deduct only modestly rather than failing it.",
    "Deduct points mainly when key parts of the prompt are missing or the meaning is unclear.",
    "STRICT SCORE CAP: Never give 100. Reserve 90-95 only for thorough, nearly error-free A2 answers that cover all prompt points; typical solid A2 answers should land around 70-88, and partial/short ones around 45-70.",
    "Respond strictly as JSON: {\"score\": number, \"summary\": string, \"errors\": string[]}."
  ].join(" ");

  const aiPrompt = `Learner level: A2\nPrompt: ${prompt}\nMinimum words (soft guide): ${minWords}\nActual word count: ${words}\nText:\n${trimmed}`;

  const parsed = await callAiJson({
    label: "writing",
    systemInstruction,
    prompt: aiPrompt,
    fallbackBuilder: (rawText) => ({
      score: 70,
      summary: rawText || "Good A2 effort; message is understandable.",
      errors: []
    })
  });

  return {
    score: Math.min(clampScore(parsed.score), 95),
    summary: String(parsed.summary || ""),
    errors: Array.isArray(parsed.errors) ? parsed.errors.map(String) : []
  };
};