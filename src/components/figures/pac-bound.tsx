"use client";

import { useMemo, useState } from "react";
import { rng, Slider, Stat } from "./util";

/** The PAC sample-size bound for a finite hypothesis class against the empirical failure rate. */
export function PacBound() {
  const [eps, setEps] = useState(0.1);
  const [logH, setLogH] = useState(10);
  const n = useMemo(() => Math.ceil((logH + Math.log(1 / 0.05)) / eps), [eps, logH]);
  const sim = useMemo(() => {
    const r = rng(671), H = Math.min(Math.round(Math.exp(logH)), 2000), trials = 300;
    let bad = 0;
    const ns = Math.max(5, Math.min(n, 4000));
    for (let t = 0; t < trials; t++) {
      // one hypothesis is perfect; the others each have true error eps and must survive ns samples by chance
      let anyBadConsistent = false;
      const p = Math.pow(1 - eps, ns);
      for (let h = 1; h < H; h++) if (r() < p) { anyBadConsistent = true; break; }
      if (anyBadConsistent) bad++;
    }
    return { failure: bad / trials, ns, H };
  }, [eps, logH, n]);
  const sx = (e: number): number => 25 + ((Math.log(e) - Math.log(0.01)) / (Math.log(0.5) - Math.log(0.01))) * 290;
  const sy = (v: number): number => 140 - (Math.log(Math.max(v, 1)) / Math.log(20000)) * 125;
  const curve = Array.from({ length: 60 }, (_, i) => Math.exp(Math.log(0.01) + (i / 59) * (Math.log(0.5) - Math.log(0.01))));
  return (
    <div className="space-y-3">
      <svg viewBox="0 0 340 160" className="mx-auto w-full max-w-[480px] rounded-lg bg-surface-2" role="img" aria-label="PAC sample size against accuracy">
        <polyline points={curve.map((e) => `${sx(e)},${sy((logH + Math.log(20)) / e)}`).join(" ")} fill="none" stroke="var(--ai)" strokeWidth="2" />
        <circle cx={sx(eps)} cy={sy(n)} r="4" fill="var(--neuro)" />
        <text x="28" y="14" fontSize="8" fill="var(--ink-3)">samples needed (log) against target error (log)</text>
        {[0.01, 0.05, 0.2, 0.5].map((e) => <text key={e} x={sx(e)} y="154" fontSize="8" textAnchor="middle" fill="var(--ink-3)">{e}</text>)}
      </svg>
      <Slider label="target error ε" value={eps} min={0.01} max={0.5} step={0.005} onChange={setEps} fmt={(v) => v.toFixed(3)} />
      <Slider label="log of the number of hypotheses" value={logH} min={1} max={20} step={0.5} onChange={setLogH} fmt={(v) => v.toFixed(1)} />
      <div className="grid grid-cols-3 gap-2">
        <Stat label="samples the bound requires" value={`${n}`} />
        <Stat label="allowed failure probability" value="0.05" />
        <Stat label="simulated failure rate" value={sim.failure.toFixed(3)} />
      </div>
      <p className="text-sm text-ink-2">For a finite set of hypotheses, (log |H| + log(1/δ))/ε samples guarantee that every hypothesis consistent with the data has true error below ε, with probability 1 − δ. The requirement grows linearly in log |H|, so doubling the number of hypotheses costs only a constant, but it grows as 1/ε, so halving the error doubles the data. The simulation counts how often some bad hypothesis survives.</p>
    </div>
  );
}
