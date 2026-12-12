"use client";

// Taking your work out, and bringing it back in. The file is the same shape as the one in your
// Drive folder, so a copy from one device can be read by another even with no Drive connected.

import { mergeData, type DataSet } from "./crdt";
import { applyRemote, flush, snapshot } from "./store";

export async function exportData() {
  await flush();
  const body = JSON.stringify({ app: "engram", v: 1, at: new Date().toISOString(), data: snapshot() }, null, 1);
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([body], { type: "application/json" }));
  a.download = `engram-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}

/** Merges a downloaded copy into this device. Nothing is overwritten by an older edit. */
export async function importData(text: string): Promise<number> {
  let parsed: { app?: string; data?: DataSet };
  try { parsed = JSON.parse(text); } catch { throw new Error("That file is not the one Engram writes."); }
  if (parsed?.app !== "engram" || !parsed.data) throw new Error("That file is not an Engram copy.");
  const n = applyRemote(parsed.data);
  await flush();
  return n;
}

/** Used by the one-off move from the old database. */
export const mergeInto = mergeData;
