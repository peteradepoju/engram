import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { WEEKS, dayTitle, isWritten, lessonId, partOf, weekSlug, DAYS_PER_WEEK } from "@/lib/curriculum";
import { papersForWeek, PAPER_KIND_LABEL } from "@/data/papers";
import { SHELF, bookLink, booksForWeek, readingsForWeek } from "@/data/readings";
import { CompletedProvider, DoneMark } from "@/components/progress/completed";

type Params = { week: string };
const parse = (s: string) => { const m = /^w(\d{3})$/.exec(s); const n = m ? Number(m[1]) : 0; return n >= 1 && n <= 208 ? n : null; };

export function generateStaticParams() {
  return WEEKS.map((w) => ({ week: weekSlug(w.n) }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const n = parse((await params).week);
  return n ? { title: `Week ${n}: ${WEEKS[n - 1].title}` } : {};
}

export default async function WeekPage({ params }: { params: Promise<Params> }) {
  const n = parse((await params).week);
  if (!n) notFound();
  const week = WEEKS[n - 1];
  const part = partOf(n);
  const papers = papersForWeek(n);
  const books = booksForWeek(n);
  const readings = readingsForWeek(n);
  return (
    <CompletedProvider>
      <div className="mx-auto max-w-3xl px-4 pt-6 sm:pt-8">
        <nav className="hidden text-sm text-ink-3 sm:block"><Link href="/curriculum" className="hover:text-ink">Curriculum</Link> · <Link href={`/curriculum#part-${part.n}`} className="hover:text-ink">Part {part.n}: {part.short}</Link></nav>
        <div className="eyebrow sm:mt-6">Week {n} · Part {part.n}: {part.short}</div>
        <h1 className="mt-1 text-[1.75rem] font-semibold leading-tight sm:text-3xl" style={{ fontFamily: "var(--font-serif)" }}>{week.title}</h1>
        {week.kind === "rest" ? (
          <p className="mt-4 text-ink-2">A rest week: no lessons and no streak pressure. Optional: one long-form talk from the Hub, one book chapter, and a tidy of your journal and question bank.</p>
        ) : (
          <>
            {!isWritten(n) ? <p className="mt-4 rounded-lg bg-warn-soft p-3 text-sm">This week is being written. The day plan below will appear when it is published.</p> : null}
            <ol className="card mt-6 divide-y divide-line overflow-hidden">
              {Array.from({ length: DAYS_PER_WEEK }, (_, i) => i + 1).map((d) => (
                <li key={d}>
                  <Link href={`/learn/${weekSlug(n)}/d${d}`} className="tap flex items-center gap-3 px-4 py-3.5 hover:bg-surface-2 active:bg-surface-2">
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${d === 6 ? "bg-warn-soft text-warn" : "bg-accent-soft text-accent"}`}>{d === 6 ? "F" : d}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs text-ink-3">Day {d}{d === 6 ? (n >= 105 ? " · Research Day" : " · Forge") : ""}</span>
                      <span className="block leading-snug">{isWritten(n) ? dayTitle(n, d) : d === 6 ? (n >= 105 ? "Research Day" : "Forge") : "In preparation"}</span>
                    </span>
                    <DoneMark id={lessonId(n, d)} />
                    <span className="text-ink-3" aria-hidden>›</span>
                  </Link>
                </li>
              ))}
            </ol>
            {papers.length ? (
              <section className="mt-8">
                <h2 className="text-xl font-semibold">Papers this week</h2>
                <ul className="card mt-3 divide-y divide-line overflow-hidden">
                  {papers.map((p) => (
                    <li key={p.id}><Link href={`/papers/${p.id}`} className="tap flex gap-3 px-4 py-3 hover:bg-surface-2 active:bg-surface-2">
                      <span className="chip shrink-0">{PAPER_KIND_LABEL[p.kind]}</span>
                      <span className="min-w-0 flex-1">{p.title} <span className="text-ink-3">({p.year})</span></span>
                    </Link></li>
                  ))}
                </ul>
              </section>
            ) : null}
            {books.length ? (
              <section className="mt-8">
                <h2 className="text-xl font-semibold">Books this week</h2>
                <p className="mt-1 text-sm text-ink-3">About half an hour a day. Each lesson page names the sections for that day.</p>
                <ul className="card mt-3 divide-y divide-line overflow-hidden">
                  {books.map((id) => {
                    const b = SHELF[id];
                    if (!b) return null;
                    const href = bookLink(b);
                    const days = readings.filter((x) => x.reading.book === id).map((x) => x.day);
                    return (
                      <li key={id} className="flex flex-wrap items-baseline gap-x-2 gap-y-1 px-4 py-3">
                        {href ? <a href={href} target="_blank" rel="noreferrer" className="font-medium">{b.title}</a> : <span className="font-medium">{b.title}</span>}
                        <span className="text-sm text-ink-3">{b.authors.split(",")[0].split(" ").slice(-1)[0]}, {b.year}</span>
                        <span className="ml-auto shrink-0 font-mono text-xs text-ink-3">{days.length === 1 ? `Day ${days[0]}` : `Days ${[...new Set(days)].join(", ")}`}</span>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ) : null}
          </>
        )}
        <div className="mt-8 flex justify-between">
          {n > 1 ? <Link className="btn" href={`/curriculum/${weekSlug(n - 1)}`}>← Week {n - 1}</Link> : <span />}
          {n < 208 ? <Link className="btn" href={`/curriculum/${weekSlug(n + 1)}`}>Week {n + 1} →</Link> : <span />}
        </div>
      </div>
    </CompletedProvider>
  );
}
