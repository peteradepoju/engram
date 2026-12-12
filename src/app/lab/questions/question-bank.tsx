"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { create, put, useColl, useReady } from "@/lib/data/store";
import { type Question as Q, type QuestionStatus, newId, newProject } from "@/lib/data/model";
const LEVELS = ["computational", "algorithmic", "implementational"];

export function QuestionBank() {
  const ready = useReady();
  const router = useRouter();
  const rows = useColl("questions");
  const [text, setText] = useState("");
  const [show, setShow] = useState("open");

  const qs = [...rows].sort((a, b) => (b.created_at ?? "").localeCompare(a.created_at ?? ""));

  function add() {
    if (!text.trim()) return;
    put("questions", newId(), { journal_id: null, text: text.trim(), tags: [], status: "open", created_at: new Date().toISOString() });
    setText("");
  }
  function update(id: string, patch: Partial<Q>) { put("questions", id, patch); }
  function promote(q: Q) {
    const p = create("projects", newProject(q.text.slice(0, 140), q.id));
    update(q.id, { status: "promoted" });
    router.push(`/lab/project?id=${p.id}`);
  }
  function toggleTag(q: Q, tag: string) {
    const tags = (q.tags ?? []).includes(tag) ? q.tags.filter((t) => t !== tag) : [...q.tags.filter((t) => !LEVELS.includes(t) || !LEVELS.includes(tag)), tag];
    update(q.id, { tags });
  }

  if (!ready) return null;
  const shown = qs.filter((q) => show === "all" || q.status === show);

  return (
    <div className="mt-6 space-y-4">
      <div className="flex gap-2">
        <input className="input" value={text} onChange={(e) => setText(e.target.value)} placeholder="Add a question" onKeyDown={(e) => { if (e.key === "Enter") add(); }} />
        <button className="btn btn-primary" onClick={add} disabled={!text.trim()}>Add</button>
      </div>
      <div className="flex flex-wrap gap-2 text-sm">
        {["open", "promoted", "parked", "answered", "all"].map((s) => (
          <button key={s} className={`chip !py-1 ${show === s ? "!bg-accent !text-white" : ""}`} onClick={() => setShow(s)}>
            {s[0].toUpperCase() + s.slice(1)} ({s === "all" ? qs.length : qs.filter((q) => q.status === s).length})
          </button>
        ))}
      </div>
      <ul className="space-y-3">
        {shown.map((q) => (
          <li key={q.id} className="card p-4">
            <p className="font-medium">{q.text}</p>
            <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs">
              <span className="text-ink-3">Marr level:</span>
              {LEVELS.map((l) => (
                <button key={l} className={`chip ${(q.tags ?? []).includes(l) ? "!bg-accent-soft !text-accent" : ""}`} onClick={() => toggleTag(q, l)}>{l}</button>
              ))}
              {(q.tags ?? []).filter((t) => !LEVELS.includes(t)).map((t) => <span key={t} className="chip">{t}</span>)}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {q.status !== "promoted" ? <button className="btn btn-primary !py-1" onClick={() => promote(q)}>Make it a project</button> : null}
              {q.status === "open" ? <button className="btn !py-1" onClick={() => update(q.id, { status: "parked" as QuestionStatus })}>Park</button> : null}
              {q.status === "parked" ? <button className="btn !py-1" onClick={() => update(q.id, { status: "open" as QuestionStatus })}>Reopen</button> : null}
              {q.status !== "answered" ? <button className="btn !py-1" onClick={() => update(q.id, { status: "answered" as QuestionStatus })}>Answered</button> : null}
            </div>
          </li>
        ))}
        {!shown.length ? <li className="text-sm text-ink-3">Nothing here yet.</li> : null}
      </ul>
    </div>
  );
}
