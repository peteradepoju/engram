"use client";

import { createContext, useContext } from "react";
import { useColl } from "@/lib/data/store";

const Ctx = createContext<Set<string>>(new Set());

/** The lessons you have finished, for tick marks across a page. Read from the device copy. */
export function CompletedProvider({ children }: { children: React.ReactNode }) {
  const done = new Set(useColl("lessons").map((l) => l.id));
  return <Ctx.Provider value={done}>{children}</Ctx.Provider>;
}

export function DoneMark({ id }: { id: string }) {
  const done = useContext(Ctx);
  return done.has(id) ? <span className="text-good" aria-label="completed">✓</span> : null;
}

export function WeekDone({ ids }: { ids: string[] }) {
  const done = useContext(Ctx);
  const n = ids.filter((i) => done.has(i)).length;
  if (!n) return null;
  return <span className={`chip ${n === ids.length ? "!bg-good-soft !text-good" : ""}`}>{n}/{ids.length}</span>;
}
