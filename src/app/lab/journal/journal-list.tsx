"use client";

import { useState } from "react";
import { newId } from "@/lib/data/model";
import { put, remove as removeRec, useColl } from "@/lib/data/store";
import { recordStudy } from "@/lib/progress";

export function JournalList() {
  const entries = useColl("journal").slice().sort((a, b) => b.created_at.localeCompare(a.created_at));
  const [body, setBody] = useState("");
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("");

  async function add() {
    if (!body.trim()) return;
    const now = new Date().toISOString();
    const entry = newId();
    put("journal", entry, { source: "free", body: body.trim(), created_at: now });
    if (q.trim()) put("questions", newId(), { journal_id: entry, text: q.trim(), tags: [], status: "open", created_at: now });
    await recordStudy(15);
    setBody(""); setQ("");
  }

  function del(id: string) {
    if (confirm("Delete this entry?")) removeRec("journal", id);
  }

  const shown = entries.filter((e) => !filter || e.body.toLowerCase().includes(filter.toLowerCase()));

  return (
    <div className="mt-6 space-y-6">
      <section className="card p-4">
        <div className="font-semibold">New entry</div>
        <textarea className="input mt-2" rows={4} value={body} onChange={(e) => setBody(e.target.value)} placeholder="What did you read or do? What surprised or bothered you?" />
        <input className="input mt-2" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Optional: a research question (goes to the question bank)" />
        <button className="btn btn-primary mt-3" onClick={add} disabled={!body.trim()}>Save entry</button>
      </section>
      <input className="input" value={filter} onChange={(e) => setFilter(e.target.value)} placeholder={`Search ${entries.length} entries`} />
      <ul className="space-y-3">
        {shown.map((e) => (
          <li key={e.id} className="card p-4">
            <div className="flex justify-between text-xs text-ink-3">
              <span>{new Date(e.created_at).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}{e.source && e.source !== "free" ? ` · ${e.source}` : ""}</span>
              <button className="hover:text-bad" onClick={() => del(e.id)}>Delete</button>
            </div>
            <p className="mt-2 whitespace-pre-wrap">{e.body}</p>
          </li>
        ))}
        {!shown.length ? <li className="text-sm text-ink-3">No entries yet. Every lesson ends with a journal prompt.</li> : null}
      </ul>
    </div>
  );
}
