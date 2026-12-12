"use client";

import { createEmptyCard, fsrs, Rating, type Card, type Grade } from "ts-fsrs";
import { todayIn } from "@/lib/curriculum";
import { newId } from "@/lib/data/model";
import { all, get, put, settings } from "@/lib/data/store";

// Progress, exercises, quizzes and the review deck. Everything is written to the device first
// (src/lib/data/store.ts) and carried to your Google Drive by the sync loop if you connect it.
// The functions stay async so that call sites did not have to change when the database went away.

/** Marks today as a study day (keeps the streak) and adds minutes to it. */
export async function recordStudy(minutes = 0) {
  const day = todayIn(settings().timezone);
  put("days", day, { minutes: (get("days", day)?.minutes ?? 0) + minutes });
}

export async function completeLesson(lessonId: string, minutes = 120) {
  put("lessons", lessonId, { completed_at: new Date().toISOString(), deleted: false });
  await recordStudy(minutes);
  return true;
}

export async function isLessonComplete(lessonId: string) {
  return !!get("lessons", lessonId);
}

export async function saveExercise(itemId: string, ok: boolean, answer: string) {
  const cur = get("exercises", itemId);
  put("exercises", itemId, {
    ok: ok || !!cur?.ok,
    attempts: (cur?.attempts ?? 0) + 1,
    answer,
    updated_at: new Date().toISOString(),
  });
}

export async function saveQuiz(quizId: string, score: number, total: number) {
  put("quizzes", newId(), { quiz_id: quizId, score, total, created_at: new Date().toISOString() });
}

// ---------- Spaced review (FSRS) ----------

export type CardContent = { id: string; front: string; back: string };
export type CardState = { card: Card; front: string; back: string; source: string };
export type StoredCard = { card_id: string; due: string; state: CardState };

const scheduler = fsrs({ request_retention: 0.9, enable_fuzz: true });

const stored = (r: { id: string; due: string; state: Record<string, unknown> }): StoredCard =>
  ({ card_id: r.id, due: r.due, state: r.state as unknown as CardState });

/** Adds cards to the learner's deck. Cards already in the deck keep their schedule. */
export async function addCards(source: string, cards: CardContent[]) {
  let added = 0;
  for (const c of cards) {
    if (get("cards", c.id)) continue;
    const card = createEmptyCard(new Date());
    put("cards", c.id, {
      due: card.due.toISOString(),
      state: { card, front: c.front, back: c.back, source } as unknown as Record<string, unknown>,
      updated_at: new Date().toISOString(),
    });
    added++;
  }
  return added;
}

export async function dueCards(): Promise<StoredCard[]> {
  const now = new Date().toISOString();
  return all("cards").filter((c) => c.due <= now).sort((a, b) => a.due.localeCompare(b.due)).slice(0, 200).map(stored);
}

export async function deckSize(): Promise<number> {
  return all("cards").length;
}

export const GRADES: { grade: Grade; label: string; hint: string }[] = [
  { grade: Rating.Again, label: "Again", hint: "I didn't know it" },
  { grade: Rating.Hard, label: "Hard", hint: "Got it, with effort" },
  { grade: Rating.Good, label: "Good", hint: "Got it" },
  { grade: Rating.Easy, label: "Easy", hint: "Instant" },
];

function revive(card: Card): Card {
  return { ...card, due: new Date(card.due), last_review: card.last_review ? new Date(card.last_review) : undefined };
}

export function previewIntervals(stored: StoredCard) {
  const now = new Date();
  const out: Record<number, string> = {};
  const rec = scheduler.repeat(revive(stored.state.card), now);
  for (const g of GRADES) {
    const due = rec[g.grade].card.due;
    const mins = Math.round((due.getTime() - now.getTime()) / 60000);
    out[g.grade] = mins < 60 ? `${Math.max(1, mins)} min` : mins < 1440 ? `${Math.round(mins / 60)} h` : `${Math.round(mins / 1440)} d`;
  }
  return out;
}

export async function gradeCard(card: StoredCard, grade: Grade) {
  const next = scheduler.next(revive(card.state.card), new Date(), grade).card;
  put("cards", card.card_id, {
    due: next.due.toISOString(),
    state: { ...card.state, card: next } as unknown as Record<string, unknown>,
    updated_at: new Date().toISOString(),
  });
  await recordStudy(0);
}
