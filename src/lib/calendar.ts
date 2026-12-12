"use client";

// Your study plan as a calendar file. On Vercel this was a live feed at a private URL;
// a static site cannot serve one per learner, so the file is built here on your device and
// you add it to your calendar. Download it again when your start date changes.

import { PAPERS } from "@/data/papers";
import { WEEKS, addDays, dateOf, dayTitle, isWritten } from "@/lib/curriculum";

const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
const fold = (s: string) => s.match(/.{1,70}/g)!.join("\r\n ");
const ymd = (d: string) => d.replace(/-/g, "");

/** One all-day event per study day, for every week of the course. */
export function studyCalendar(start: string, site: string): string {
  const stamp = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Engram//NeuroAI course//EN", "CALSCALE:GREGORIAN", "X-WR-CALNAME:Engram study plan"];

  for (const w of WEEKS) {
    const monday = dateOf(w.n, 1, start);
    if (w.kind === "rest") {
      lines.push("BEGIN:VEVENT", `UID:engram-rest-${w.n}-${start}@engram`, `DTSTAMP:${stamp}`,
        `DTSTART;VALUE=DATE:${ymd(monday)}`, `DTEND;VALUE=DATE:${ymd(addDays(monday, 7))}`,
        fold(`SUMMARY:${esc(`Engram rest week ${w.n}`)}`), "TRANSP:TRANSPARENT", "END:VEVENT");
      continue;
    }
    for (let d = 1; d <= 6; d++) {
      const date = dateOf(w.n, d, start);
      const title = isWritten(w.n) ? dayTitle(w.n, d) : w.title;
      const url = `${site}/learn/w${String(w.n).padStart(3, "0")}/d${d}`;
      lines.push("BEGIN:VEVENT", `UID:engram-${w.n}-${d}-${start}@engram`, `DTSTAMP:${stamp}`,
        `DTSTART;VALUE=DATE:${ymd(date)}`, `DTEND;VALUE=DATE:${ymd(addDays(date, 1))}`,
        fold(`SUMMARY:${esc(`Engram W${w.n} D${d}: ${title}`)}`),
        fold(`DESCRIPTION:${esc(`3 hours: lesson, paper, review and journal.\n${url}`)}`),
        fold(`URL:${url}`), "TRANSP:TRANSPARENT", "END:VEVENT");
    }
    const papers = PAPERS.filter((p) => p.week === w.n);
    if (papers.length) {
      const sunday = addDays(monday, -1);
      lines.push("BEGIN:VEVENT", `UID:engram-papers-${w.n}-${start}@engram`, `DTSTAMP:${stamp}`,
        `DTSTART;VALUE=DATE:${ymd(sunday)}`, `DTEND;VALUE=DATE:${ymd(monday)}`,
        fold(`SUMMARY:${esc(`Engram papers for week ${w.n}`)}`),
        fold(`DESCRIPTION:${esc(papers.map((p) => `Day ${p.day}: ${p.title} (${p.year})`).join("\n"))}`),
        "TRANSP:TRANSPARENT", "END:VEVENT");
    }
  }
  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}

/** Hands the browser a file to save. */
export function downloadCalendar(start: string) {
  const site = typeof window !== "undefined" ? window.location.origin + (process.env.NEXT_PUBLIC_BASE_PATH ?? "") : "";
  const blob = new Blob([studyCalendar(start, site)], { type: "text/calendar;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "engram-study-plan.ics";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
