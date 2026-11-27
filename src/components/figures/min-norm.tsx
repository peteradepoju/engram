"use client";

import { useMemo, useState } from "react";
import { Slider, Stat } from "./util";

/** Among the many lines through one point in two dimensions, the minimum-norm solution is the one orthogonal to the null space. */
export function MinNorm() {
  const [alpha, setAlpha] = useState(0);
  const a = [1, 0.6], y = 1.2;                       // one equation: a . w = y
  const base = [(a[0] * y) / (a[0] ** 2 + a[1] ** 2), (a[1] * y) / (a[0] ** 2 + a[1] ** 2)];
  const nul = [-a[1], a[0]];
  const nn = Math.hypot(nul[0], nul[1]);
  const w = [base[0] + (alpha * nul[0]) / nn, base[1] + (alpha * nul[1]) / nn];
  const sx = (x: number): number => 170 + x * 55, sy = (v: number): number => 85 - v * 55;
  const line = [-1.6, 1.6].map((t) => [base[0] + (t * nul[0]) / nn, base[1] + (t * nul[1]) / nn]);
  return (
    <div className="space-y-3">
      <svg viewBox="0 0 340 170" className="mx-auto w-full max-w-[480px] rounded-lg bg-surface-2" role="img" aria-label="Solution set of an underdetermined system">
        <line x1="20" x2="320" y1={sy(0)} y2={sy(0)} stroke="var(--line)" />
        <line x1={sx(0)} x2={sx(0)} y1="8" y2="162" stroke="var(--line)" />
        <line x1={sx(line[0][0])} y1={sy(line[0][1])} x2={sx(line[1][0])} y2={sy(line[1][1])} stroke="var(--ink-3)" strokeWidth="1.5" />
        <circle cx={sx(base[0])} cy={sy(base[1])} r="4.5" fill="var(--ai)" />
        <circle cx={sx(w[0])} cy={sy(w[1])} r="4" fill="var(--neuro)" />
        <line x1={sx(0)} y1={sy(0)} x2={sx(w[0])} y2={sy(w[1])} stroke="var(--neuro)" strokeWidth="1" strokeDasharray="2 2" />
        <text x="22" y="16" fontSize="8" fill="var(--ink-3)">every point on the line fits the data exactly</text>
        <text x="22" y="27" fontSize="8" fill="var(--ai)">minimum-norm solution</text>
      </svg>
      <Slider label="move along the solution set" value={alpha} min={-1.6} max={1.6} step={0.02} onChange={setAlpha} fmt={(v) => v.toFixed(2)} />
      <div className="grid grid-cols-2 gap-2">
        <Stat label="norm of this solution" value={Math.hypot(w[0], w[1]).toFixed(3)} />
        <Stat label="minimum possible norm" value={Math.hypot(base[0], base[1]).toFixed(3)} />
      </div>
      <p className="text-sm text-ink-2">With two weights and one data point, infinitely many weight vectors fit the data exactly: a whole line of them. Gradient descent from zero converges to the one closest to the origin, the minimum-norm solution, which is also the ridge solution as the penalty goes to zero. This implicit choice, not the fit, is what decides how an overparameterised model generalises.</p>
    </div>
  );
}
