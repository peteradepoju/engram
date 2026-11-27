import { SHELF, bookLink, type Reading } from "@/data/readings";

function Entry({ x }: { x: Reading }) {
  const b = SHELF[x.book];
  if (!b) return null;
  const href = bookLink(b);
  const label = [b.authors.split(",")[0].split(" ").slice(-1)[0], b.edition ? `${b.edition}, ${b.year}` : b.year].join(", ");
  return (
    <li className="px-4 py-3">
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        {href ? (
          <a href={href} target="_blank" rel="noreferrer" className="font-medium">{b.title}</a>
        ) : (
          <span className="font-medium">{b.title}</span>
        )}
        <span className="text-sm text-ink-3">{label}</span>
        {x.skim ? <span className="chip shrink-0">skim</span> : null}
        {b.free ? <span className="chip shrink-0 !bg-good-soft !text-good">free</span> : null}
      </div>
      <div className="mt-1 text-[0.97rem]">
        {x.at}
        {x.pp ? <span className="text-ink-2"> · {x.pp}</span> : null}
      </div>
      <p className="mt-1 text-sm text-ink-2">{x.why}</p>
    </li>
  );
}

/** The day's textbook pages, shown next to the day's paper. */
export function DayBooks({ readings }: { readings: Reading[] }) {
  if (!readings.length) return null;
  return (
    <section className="card mt-3 overflow-hidden">
      <div className="border-b border-line px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="chip shrink-0 !bg-accent-soft !text-accent">Book · 30 min</span>
          <span className="font-semibold">Today&apos;s pages</span>
        </div>
        <p className="mt-1 text-sm text-ink-3">
          Read these after the lesson, not before. Chapter and section numbers are the anchor; page ranges are for the edition named, and shift between printings.
        </p>
      </div>
      <ul className="divide-y divide-line">
        {readings.map((x, i) => <Entry key={`${x.book}-${i}`} x={x} />)}
      </ul>
    </section>
  );
}
