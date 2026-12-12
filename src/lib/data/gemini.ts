"use client";

// The tutor runs on your own Gemini key. Calls go from your device straight to Google:
// Engram has no server to put a key on, and a key in a static page would be everyone's key.
// The key check and its messages are lifted from Cadence (github.com/peteradepoju/cadence).

import { settings } from "./store";

export const AI_STUDIO_URL = "https://aistudio.google.com/apikey";
const BASE = "https://generativelanguage.googleapis.com/v1beta";
export const DEFAULT_MODEL = "gemini-flash-latest";

/**
 * A loose check that catches paste mistakes only (an empty box, a sentence, a half-copied key).
 * Google has changed its key format before, so no prefix or exact length is assumed: any single
 * unbroken token of 20 to 512 key-like characters passes, and Google's own check decides.
 */
export function looksLikeKey(k: string): boolean {
  return /^[A-Za-z0-9._~+/=:-]{20,512}$/.test(k.trim());
}

export type KeyCheck = { ok: true } | { ok: false; reason: "format" | "invalid" | "not_enabled" | "quota" | "network" };

export async function checkKey(key: string): Promise<KeyCheck> {
  const k = key.trim();
  if (!looksLikeKey(k)) return { ok: false, reason: "format" };
  try {
    const res = await fetch(`${BASE}/models?pageSize=1`, { headers: { "x-goog-api-key": k } });
    if (res.ok) return { ok: true };
    const msg = JSON.stringify(await res.json().catch(() => ({})));
    if (res.status === 429) return { ok: false, reason: "quota" };
    if (/SERVICE_DISABLED|has not been used|is disabled/i.test(msg)) return { ok: false, reason: "not_enabled" };
    return { ok: false, reason: "invalid" };
  } catch {
    return { ok: false, reason: "network" };
  }
}

export const KEY_PROBLEM: Record<Exclude<KeyCheck, { ok: true }>["reason"], string> = {
  format: "That does not look like a whole key yet. Copy the full key from AI Studio (use its Copy button) and paste it here.",
  invalid: "Google did not accept this key. Copy it again from AI Studio and paste it here.",
  not_enabled: "This key's project does not have the Gemini API turned on. In AI Studio, make the key again and choose Create API key in new project.",
  quota: "This key has used up today's free allowance. It will work again tomorrow, or you can use another key.",
  network: "Could not reach Google. Check your connection and try again.",
};

const SYSTEM = `You are the tutor on Engram, a free course that teaches NeuroAI (neuroscience, machine learning and deep learning) from scratch to research level.
Teach like a patient, rigorous university tutor:
- Start from intuition, then give the maths, then a tiny example. Use plain words and short paragraphs.
- Write inline maths as $...$ and important equations as $$...$$ on a line of their own. Use only these delimiters.
- Do not greet the learner or welcome them; start with the explanation.
- If the learner asks for an exercise answer, give a hint first and ask what they tried. Give the full answer only if they ask again.
- When an idea has a brain side and a machine side, mention both briefly.
- Say when something is uncertain or debated in the research. Never invent papers or citations; if you mention a paper, give authors and year only when you are sure.
- Use British spelling. Never use em dashes. Keep answers under 250 words unless asked for more.`;

export type Msg = { role: "user" | "assistant"; content: string };

export const hasKey = () => !!settings().gemini_key.trim();

/** Asks the tutor. Returns the reply, or a sentence explaining why there is none. */
export async function askTutor(messages: Msg[], context: string): Promise<string> {
  const s = settings();
  const key = s.gemini_key.trim();
  if (!key) return "The tutor needs your own Gemini key. Settings has a box for it, and a free key takes a minute to make at aistudio.google.com/apikey.";
  const model = s.gemini_model || DEFAULT_MODEL;
  let res: Response;
  try {
    res = await fetch(`${BASE}/models/${model}:generateContent`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: `${SYSTEM}\n\n${context}` }] },
        contents: messages.slice(-10).map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] })),
        generationConfig: { temperature: 0.4, maxOutputTokens: 900 },
      }),
    });
  } catch {
    return "I could not reach Google. Check your connection and try again.";
  }
  if (res.status === 429) return "Your key has used up its allowance for now. It resets after a while, and the lesson carries on without me.";
  if (res.status === 400 || res.status === 403) return "Google refused that key. Check it in Settings, or make a new one at aistudio.google.com/apikey.";
  if (!res.ok) return "Google is busy. Try again in a minute.";
  const data = await res.json().catch(() => null);
  const reply: string = data?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? "").join("") ?? "";
  return reply.replace(/—/g, ", ") || "I have no answer for that. Try rephrasing.";
}
