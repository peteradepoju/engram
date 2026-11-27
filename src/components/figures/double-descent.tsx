"use client";

import { useMemo, useState } from "react";
import { gauss, rng, Slider, Stat } from "./util";

const N = 30;

/** Test error against the number of random features: the double-descent curve for minimum-norm fits. */
export function DoubleDescent() {
  const [ridge, setRidge] = useState(0);
  const curve = useMemo(() => {
    const r = rng(674);
    const xs = Array.from({ length: N }, () => 2 * r() - 1);
    const f = (x: number): number => Math.sin(3 * x);
    const ys = xs.map((x) => f(x) + 0.15 * gauss(r));
    const xte = Array.from({ length: 300 }, (_, i) => -1 + (2 * i) / 299);
    const yte = xte.map(f);
    const wF = Array.from({ length: 200 }, () => 2.5 * gauss(r)), bF = Array.from({ length: 200 }, () => 2 * Math.PI * r());
    const feat = (x: number, P: number): number[] => Array.from({ length: P }, (_, j) => Math.cos(wF[j] * x + bF[j]));
    const Ps = [1, 2, 3, 5, 8, 12, 18, 24, 28, 30, 32, 36, 45, 60, 90, 140, 200];
    return {
      Ps, err: Ps.map((P) => {
        const Phi = xs.map((x) => feat(x, P));
        // minimum-norm least squares via the normal equations in the smaller dimension
        let w: number[];
        const lam = ridge;
        if (P <= N) {
          const G = Array.from({ length: P }, (_, a) => Array.from({ length: P }, (_, b) => Phi.reduce((s, row) => s + row[a] * row[b], 0) + (a === b ? lam + 1e-8 : 0)));
          const rhs = Array.from({ length: P }, (_, a) => Phi.reduce((s, row, i) => s + row[a] * ys[i], 0));
          w = solveSym(G, rhs);
        } else {
          const K = Array.from({ length: N }, (_, a) => Array.from({ length: N }, (_, b) => Phi[a].reduce((s, v, j) => s + v * Phi[b][j], 0) + (a === b ? lam + 1e-8 : 0)));
          const al = solveSym(K, ys);
          w = Array.from({ length: P }, (_, j) => Phi.reduce((s, row, i) => s + al[i] * row[j], 0));
        }
        const pred = xte.map((x) => feat(x, P).reduce((s, v, j) => s + v * w[j], 0));
        return Math.min(2, Math.sqrt(pred.reduce((s, v, i) => s + (v - yte[i]) ** 2, 0) / xte.length));
      }),
    };
  }, [ridge]);
  const sx = (P: number): number => 25 + (Math.log(P) / Math.log(200)) * 290, sy = (e: number): number => 140 - (Math.min(e, 2) / 2) * 125;
  return (
    <div className="space-y-3">
      <svg viewBox="0 0 340 160" className="mx-auto w-full max-w-[480px] rounded-lg bg-surface-2" role="img" aria-label="Double descent curve">
        <line x1={sx(N)} x2={sx(N)} y1="10" y2="140" stroke="var(--ink-3)" strokeDasharray="3 3" />
        <text x={sx(N) + 3} y="20" fontSize="8" fill="var(--ink-3)">features = samples</text>
        <polyline points={curve.Ps.map((P, i) => `${sx(P)},${sy(curve.err[i])}`).join(" ")} fill="none" stroke="var(--ai)" strokeWidth="2" />
        {curve.Ps.map((P, i) => <circle key={P} cx={sx(P)} cy={sy(curve.err[i])} r="2" fill="var(--neuro)" />)}
        <text x="28" y="14" fontSize="8" fill="var(--ink-3)">test error against number of random features (log axis)</text>
      </svg>
      <Slider label="ridge penalty" value={ridge} min={0} max={0.5} step={0.005} onChange={setRidge} fmt={(v) => v.toFixed(3)} />
      <div className="grid grid-cols-3 gap-2">
        <Stat label="error at the interpolation threshold" value={curve.err[curve.Ps.indexOf(30)].toFixed(3)} />
        <Stat label="error with 200 features" value={curve.err[curve.Ps.length - 1].toFixed(3)} />
        <Stat label="best error" value={Math.min(...curve.err).toFixed(3)} />
      </div>
      <p className="text-sm text-ink-2">With fewer features than samples the error follows the classical U-shape. At exactly the interpolation threshold it spikes: the fit is forced through every point with no freedom left. Beyond it the minimum-norm solution among the many that interpolate is smooth again, and the error falls a second time. A ridge penalty removes the spike, which is why regularised models never show it.</p>
    </div>
  );
}

function solveSym(A: number[][], b: number[]): number[] {
  const n = A.length, M = A.map((row, i) => [...row, b[i]]);
  for (let i = 0; i < n; i++) {
    let piv = i;
    for (let k = i + 1; k < n; k++) if (Math.abs(M[k][i]) > Math.abs(M[piv][i])) piv = k;
    [M[i], M[piv]] = [M[piv], M[i]];
    const d = M[i][i] || 1e-12;
    for (let k = i + 1; k < n; k++) { const f = M[k][i] / d; for (let j = i; j <= n; j++) M[k][j] -= f * M[i][j]; }
  }
  const x = Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) { let s = M[i][n]; for (let j = i + 1; j < n; j++) s -= M[i][j] * x[j]; x[i] = s / (M[i][i] || 1e-12); }
  return x;
}
