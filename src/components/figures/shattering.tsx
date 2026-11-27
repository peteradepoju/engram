"use client";

import { useMemo, useState } from "react";
import { Slider, Stat } from "./util";

const PTS = [[0.25, 0.3], [0.55, 0.75], [0.8, 0.25], [0.45, 0.45]];

/** Which labelings of a few points a linear classifier can realise: shattering and the VC dimension. */
export function Shattering() {
  const [npts, setNpts] = useState(3);
  const [pattern, setPattern] = useState(0);
  const pts = PTS.slice(0, npts);
  const labels = Array.from({ length: npts }, (_, i) => (pattern >> i) & 1);
  const sep = useMemo(() => {
    // search for a separating line by scanning angles and offsets
    for (let a = 0; a < 180; a += 1) {
      const th = (a * Math.PI) / 180, w = [Math.cos(th), Math.sin(th)];
      const proj = pts.map((p) => w[0] * p[0] + w[1] * p[1]);
      const sorted = proj.slice().sort((x, y) => x - y);
      for (let k = 0; k <= sorted.length; k++) {
        const b = k === 0 ? sorted[0] - 0.05 : k === sorted.length ? sorted[sorted.length - 1] + 0.05 : (sorted[k - 1] + sorted[k]) / 2;
        for (const flip of [1, -1]) {
          if (proj.every((v, i) => (flip * (v - b) > 0 ? 1 : 0) === labels[i])) return { w: [flip * w[0], flip * w[1]], b: flip * b };
        }
      }
    }
    return null;
  }, [npts, pattern, pts, labels]);
  const realisable = useMemo(() => {
    let count = 0;
    for (let pat = 0; pat < 1 << npts; pat++) {
      const lab = Array.from({ length: npts }, (_, i) => (pat >> i) & 1);
      let ok = false;
      for (let a = 0; a < 180 && !ok; a += 1) {
        const th = (a * Math.PI) / 180, w = [Math.cos(th), Math.sin(th)];
        const proj = pts.map((p) => w[0] * p[0] + w[1] * p[1]);
        const sorted = proj.slice().sort((x, y) => x - y);
        for (let k = 0; k <= sorted.length && !ok; k++) {
          const b = k === 0 ? sorted[0] - 0.05 : k === sorted.length ? sorted[sorted.length - 1] + 0.05 : (sorted[k - 1] + sorted[k]) / 2;
          for (const flip of [1, -1]) if (proj.every((v, i) => (flip * (v - b) > 0 ? 1 : 0) === lab[i])) ok = true;
        }
      }
      if (ok) count++;
    }
    return count;
  }, [npts, pts]);
  const sx = (x: number): number => 95 + x * 150, sy = (y: number): number => 150 - y * 140;
  return (
    <div className="space-y-3">
      <svg viewBox="0 0 340 170" className="mx-auto w-full max-w-[480px] rounded-lg bg-surface-2" role="img" aria-label="Shattering points with a line">
        {sep && (() => { const { w, b } = sep; const pts2 = [0, 1].map((t) => { const x = t; return [x, (b - w[0] * x) / (w[1] || 1e-6)]; }); return <line x1={sx(pts2[0][0])} y1={sy(pts2[0][1])} x2={sx(pts2[1][0])} y2={sy(pts2[1][1])} stroke="var(--ink-3)" strokeWidth="1.5" />; })()}
        {pts.map((p, i) => <circle key={i} cx={sx(p[0])} cy={sy(p[1])} r="7" fill={labels[i] ? "var(--neuro)" : "none"} stroke="var(--neuro)" strokeWidth="2" />)}
        <text x="20" y="16" fontSize="9" fill={sep ? "var(--good)" : "var(--bad)"}>{sep ? "a line realises this labelling" : "no line realises this labelling"}</text>
      </svg>
      <Slider label="number of points" value={npts} min={2} max={4} step={1} onChange={(v) => { setNpts(v); setPattern(0); }} />
      <Slider label="labelling" value={pattern} min={0} max={(1 << npts) - 1} step={1} onChange={setPattern} />
      <div className="grid grid-cols-2 gap-2">
        <Stat label="labellings a line can realise" value={`${realisable} of ${1 << npts}`} />
        <Stat label="shattered?" value={realisable === 1 << npts ? "yes" : "no"} />
      </div>
      <p className="text-sm text-ink-2">A hypothesis class shatters a set of points if it can realise every labelling of them. Lines in the plane shatter three points in general position, but not four: the VC dimension of a linear classifier in two dimensions is 3, and in d dimensions it is d + 1. Step through the labellings to find the one that defeats four points.</p>
    </div>
  );
}
