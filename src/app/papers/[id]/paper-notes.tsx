"use client";

import { useState } from "react";
import Link from "next/link";
import { put, useReady, useRec } from "@/lib/data/store";
import { newId } from "@/lib/data/model";
import { recordStudy } from "@/lib/progress";

const STATUS = [["unread", "Not started"], ["skimmed", "First pass"], ["read", "Second pass"], ["deep", "Deep read"]] as const;
const CRIT = [["claim", "Claim: the main claim in one sentence"], ["evidence", "Evidence: what supports it"], ["method", "Method: how it was done, what is left out"], ["weakness", "Weakness: where it is weakest"], ["next", "Next: what you would do next"]] as const;

type Critique = Partial<Record<(typeof CRIT)[number][0], string>>;

/** The learner's own notes, reading status and critique for a paper. Saves as you type, on this device. */
export function PaperNotes({ paperId, source }: { paperId: string; source: string }) {
  const ready = useReady();
  const rec = useRec("paperNotes", paperId);
  const [idea, setIdea] = useState("");
  const [ideaSent, setIdeaSent] = useState(false);

  const status = rec?.status ?? "unread";
  const notes = rec?.notes ?? "";
  const crit = (rec?.critique ?? {}) as Critique;

  function save(patch: { status?: string; notes?: string; critique?: Critique }) {
    put("paperNotes", paperId, { ...patch, updated_at: new Date().toISOString() } as never);
  }

  function sendIdea() {
    if (!idea.trim()) return;
    const id = newId();
    put("questions", id, { journal_id: null, text: idea.trim(), tags: [`paper:${paperId}`], status: "open", created_at: new Date().toISOString() });
    void recordStudy(5);
    setIdeaSent(true);
  }

  if (!ready) return null;

  return (
    <section className="mt-8 space-y-5">
      <div className="flex items-center justify-between"><h2 className="text-xl font-semibold">My notes</h2><span className="text-xs text-ink-3">Saved on this device</span></div>
      <div className="flex flex-wrap gap-2">
        {STATUS.map(([v, l]) => (
          <button key={v} className={`chip !py-1.5 ${status === v ? "!bg-accent !text-white" : ""}`}
            onClick={() => { save({ status: v }); if (v !== "unread") void recordStudy(30); }}>{l}</button>
        ))}
      </div>
      <textarea className="input" rows={6} value={notes} placeholder="Five Cs, answers to the questions, anything you noticed." onChange={(e) => save({ notes: e.target.value })} />
      <div>
        <h3 className="font-semibold">My critique</h3>
        <div className="mt-2 space-y-2">
          {CRIT.map(([k, l]) => (
            <label key={k} className="block text-sm">
              <span className="text-ink-2">{l}</span>
              <textarea className="input mt-1" rows={2} value={crit[k] ?? ""} onChange={(e) => save({ critique: { ...crit, [k]: e.target.value } })} />
            </label>
          ))}
        </div>
      </div>
      <div className="rounded-xl border border-good/40 bg-good-soft p-4">
        <div className="font-semibold">Did this paper give you a research question?</div>
        {ideaSent ? <p className="mt-2 text-sm">Added to your <Link className="text-accent underline" href="/lab/questions">question bank</Link>.</p> : (
          <div className="mt-2 flex gap-2">
            <input className="input !bg-surface" value={idea} onChange={(e) => setIdea(e.target.value)} placeholder="Write it as a question" />
            <button className="btn btn-primary" onClick={sendIdea} disabled={!idea.trim()}>Add</button>
          </div>
        )}
      </div>
      <input type="hidden" value={source} />
    </section>
  );
}
