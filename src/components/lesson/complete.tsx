"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { completeLesson, isLessonComplete } from "@/lib/progress";

export function CompleteLesson({ lessonId, next }: { lessonId: string; next?: { href: string; title: string } }) {
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => { void isLessonComplete(lessonId).then(setDone); }, [lessonId]);

  return (
    <section className="card mt-12 p-5">
      <div className="font-semibold">{done ? "Lesson complete. Well done." : "Finished the lesson?"}</div>
      <p className="mt-1 text-sm text-ink-2">{done ? "Today counts toward your streak." : "Mark it complete to keep your streak and track your progress."}</p>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        <button className="btn btn-primary justify-center" disabled={done || busy} onClick={async () => { setBusy(true); setDone(await completeLesson(lessonId)); setBusy(false); }}>
          {done ? "✓ Completed" : busy ? "Saving…" : "Mark complete"}
        </button>
        {next ? <Link className="btn justify-center text-left sm:max-w-full" href={next.href}><span className="text-ink-3">Next:</span> {next.title} →</Link> : null}
      </div>
    </section>
  );
}
