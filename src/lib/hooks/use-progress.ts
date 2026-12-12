"use client";

import { useSyncExternalStore } from "react";
import { all, subscribe, version } from "@/lib/data/store";

export type ProgressData = {
  completed: Set<string>;
  studyDays: Map<string, number>; // date -> minutes
  dueCards: number;
  deck: number;
  journalCount: number;
  questionCount: number;
  papersRead: number;
  quizzes: { quiz_id: string; score: number; total: number; created_at: string }[];
};

function read(): ProgressData {
  const now = new Date().toISOString();
  const cards = all("cards");
  return {
    completed: new Set(all("lessons").map((l) => l.id)),
    studyDays: new Map(all("days").map((d) => [d.id, d.minutes])),
    dueCards: cards.filter((c) => c.due <= now).length,
    deck: cards.length,
    journalCount: all("journal").length,
    questionCount: all("questions").length,
    papersRead: all("paperNotes").filter((p) => p.status === "read" || p.status === "deep").length,
    quizzes: all("quizzes")
      .map((q) => ({ quiz_id: q.quiz_id, score: q.score, total: q.total, created_at: q.created_at }))
      .sort((a, b) => b.created_at.localeCompare(a.created_at))
      .slice(0, 500),
  };
}

let cache: { v: number; data: ProgressData } | null = null;

/** Everything the dashboard pages need, straight from the device copy. */
export function useProgress(_userId?: string): ProgressData {
  return useSyncExternalStore(subscribe, () => {
    const v = version();
    if (!cache || cache.v !== v) cache = { v, data: read() };
    return cache.data;
  }, () => cache?.data ?? read());
}
