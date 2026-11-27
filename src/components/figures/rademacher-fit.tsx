"use client";

import { useMemo, useState } from "react";
import { gauss, polyEval, polyFit, rng, Slider, Stat } from "./util";

const N = 25;

/** Rademacher complexity by simulation: how well a class fits random labels. */
export function RademacherFit() {
  const [deg, setDeg] = useState(3);
  const res = useMemo(() => {
    const r = rng(673);
    const xs = Array.from({ length: N }, (_, i) => -1 + (2 * i) / (N - 1));
    let total = 0;
    const last: number[] = [];
    for (let rep = 0; rep < 40; rep++) {
      const sig = xs.map(() => (r() < 0.5 ? -1 : 1));
      const w = polyFit(xs, sig, deg, 1e-9);
      const corr = xs.reduce((s, x, i) => s + sig[i] * Math.max(-1, Math.min(1, polyEval(w, x))), 0) / N;
      total += corr / 40;
      if (rep === 0) { last.push(...sig); }
    }
    const sig0 = last, w0 = polyFit(xs, sig0, deg, 1e-9);
    return { xs, rad: total, sig0, w0 };
  }, [deg]);
  const sx = (x: number): number => 25 + ((x + 1) / 2) * 290, sy = (y: number): number => 80 - y * 45;
  const grid = Array.from({ length: 200 }, (_, i) => -1 + (2 * i) / 199);
  return (
    <div className="space-y-3">
      <svg viewBox="0 0 340 160" className="mx-auto w-full max-w-[480px] rounded-lg bg-surface-2" role="img" aria-label="Fitting random labels">
        <line x1="25" x2="315" y1={sy(0)} y2={sy(0)} stroke="var(--line)" />
        <polyline points={grid.map((x) => `${sx(x)},${Math.max(5, Math.min(155, sy(polyEval(res.w0, x))))}`).join(" ")} fill="none" stroke="var(--ai)" strokeWidth="2" />
        {res.xs.map((x, i) => <circle key={i} cx={sx(x)} cy={sy(res.sig0[i])} r="3" fill="var(--neuro)" />)}
        <text x="28" y="14" fontSize="8" fill="var(--ink-3)">random ±1 labels and the best fit from the class</text>
      </svg>
      <Slider label="polynomial degree" value={deg} min={0} max={24} step={1} onChange={setDeg} />
      <div className="grid grid-cols-2 gap-2">
        <Stat label="empirical Rademacher complexity" value={res.rad.toFixed(3)} />
        <Stat label="free parameters" value={`${deg + 1}`} />
      </div>
      <p className="text-sm text-ink-2">Rademacher complexity measures how well a class of functions can fit random labels: draw signs at random, fit the best function, and average their correlation. A constant can barely do it; a degree-24 polynomial through 25 points fits any labelling perfectly. Generalisation bounds say the gap between training and test error is at most about twice this quantity.</p>
    </div>
  );
}
