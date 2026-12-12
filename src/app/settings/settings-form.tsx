"use client";

import { useState } from "react";
import { downloadCalendar } from "@/lib/calendar";
import { AI_STUDIO_URL, checkKey, KEY_PROBLEM } from "@/lib/data/gemini";
import { clientId, connect, setClientId, signOut, useGoogle } from "@/lib/data/google";
import { setSettings, useReady, useSettings } from "@/lib/data/store";
import { folderOf, syncNow, useSync } from "@/lib/data/sync";
import { exportData, importData } from "@/lib/data/transfer";

const ZONES = ["Africa/Lagos", "Africa/Johannesburg", "Africa/Nairobi", "Africa/Cairo", "Europe/London", "Europe/Paris", "Europe/Berlin", "America/Toronto", "America/Vancouver", "America/New_York", "Asia/Kolkata", "Asia/Singapore", "Australia/Sydney", "Australia/Perth", "UTC"];

const SYNC_WORDS: Record<string, string> = {
  off: "Not connected",
  syncing: "Syncing…",
  synced: "Up to date",
  paused: "Paused: tap anything to resume",
  offline: "Offline, will sync later",
  error: "Something went wrong",
};

export function SettingsForm() {
  const s = useSettings();
  const ready = useReady();
  const google = useGoogle();
  const sync = useSync();
  const [key, setKey] = useState("");
  const [keyMsg, setKeyMsg] = useState("");
  const [checking, setChecking] = useState(false);
  const [importMsg, setImportMsg] = useState("");
  const [gid, setGid] = useState("");

  if (!ready) return <p className="mt-6 text-ink-3">Loading…</p>;

  const start = s.start_date ?? "";
  const isMonday = start ? new Date(start + "T12:00:00Z").getUTCDay() === 1 : true;

  async function saveKey() {
    setChecking(true);
    const r = await checkKey(key);
    setChecking(false);
    if (!r.ok) { setKeyMsg(KEY_PROBLEM[r.reason]); return; }
    setSettings({ gemini_key: key.trim() });
    setKey("");
    setKeyMsg("Key saved. The tutor is ready.");
  }

  async function onImport(file: File) {
    try {
      const n = await importData(await file.text());
      setImportMsg(`Brought in ${n} record${n === 1 ? "" : "s"}.`);
    } catch (e) {
      setImportMsg((e as Error).message);
    }
  }

  return (
    <div className="mt-6 space-y-6">
      <section className="card space-y-4 p-5">
        <h2 className="font-semibold">You</h2>
        <label className="block text-sm"><span className="text-ink-2">Name</span>
          <input className="input mt-1" defaultValue={s.display_name} onBlur={(e) => setSettings({ display_name: e.target.value })} />
        </label>
        <label className="block text-sm"><span className="text-ink-2">Day 1 of your programme (a Monday)</span>
          <input type="date" className="input mt-1" value={start} onChange={(e) => setSettings({ start_date: e.target.value })} />
          {!isMonday ? <span className="mt-1 block text-warn">Weeks run Monday to Sunday, so a Monday works best.</span> : null}
        </label>
        <label className="block text-sm"><span className="text-ink-2">Time zone (your day and streak reset at local midnight)</span>
          <select className="input mt-1" value={s.timezone} onChange={(e) => setSettings({ timezone: e.target.value })}>
            {[...new Set([s.timezone, ...ZONES])].map((z) => <option key={z}>{z}</option>)}
          </select>
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={s.tutor_enabled} onChange={(e) => setSettings({ tutor_enabled: e.target.checked })} /> Show the AI tutor in lessons
        </label>
      </section>

      <section className="card space-y-3 p-5">
        <h2 className="font-semibold">Sync across your devices</h2>
        <p className="text-sm text-ink-2">
          Engram keeps your progress on this device. Connect Google Drive and it is carried to your other
          devices through a folder of your own. Engram can only see the files it made there, never the rest of your Drive,
          and there is no server in between.
        </p>
        {google.account ? (
          <>
            <p className="text-sm">Connected as <strong>{google.account.email}</strong>. {SYNC_WORDS[sync.status] ?? sync.status}{sync.at ? `, last at ${new Date(sync.at).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}` : ""}.</p>
            {sync.error ? <p className="text-sm text-bad">{sync.error}</p> : null}
            <div className="flex flex-wrap gap-2">
              <button className="btn" onClick={() => void syncNow()}>Sync now</button>
              {folderOf(sync) ? <a className="btn" href={folderOf(sync)!} target="_blank" rel="noreferrer">Open the folder in Drive</a> : null}
              <button className="btn" onClick={() => signOut()}>Disconnect</button>
            </div>
          </>
        ) : (
          <>
            <button className="btn btn-primary" disabled={google.busy} onClick={() => void connect().then((ok) => { if (ok) void syncNow(); })}>
              {google.busy ? "Connecting…" : "Connect Google Drive"}
            </button>
            {google.error ? <p className="text-sm text-bad">{google.error}</p> : null}
            {!clientId() ? (
              <div className="rounded-lg bg-surface-2 p-3 text-sm">
                <p className="text-ink-2">This copy of Engram has no Google client ID built in. Paste one to connect Drive from here.</p>
                <div className="mt-2 flex gap-2">
                  <input className="input font-mono text-xs" value={gid} onChange={(e) => setGid(e.target.value)} placeholder="123.apps.googleusercontent.com" />
                  <button className="btn" disabled={!gid.trim()} onClick={() => { setClientId(gid.trim()); setGid(""); }}>Save</button>
                </div>
              </div>
            ) : null}
          </>
        )}
      </section>

      <section className="card space-y-3 p-5">
        <h2 className="font-semibold">The tutor&apos;s key</h2>
        <p className="text-sm text-ink-2">
          The tutor uses Google&apos;s Gemini with a key of your own, because Engram has no server to keep a shared key on.
          A key is free: make one at <a className="text-accent underline" href={AI_STUDIO_URL} target="_blank" rel="noreferrer">AI Studio</a>, paste it here,
          and it stays on your devices and in your Drive folder.
        </p>
        {s.gemini_key ? (
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="chip !bg-good-soft !text-good">A key is saved</span>
            <button className="btn" onClick={() => { setSettings({ gemini_key: "" }); setKeyMsg("Key removed."); }}>Remove it</button>
          </div>
        ) : null}
        <div className="flex gap-2">
          <input className="input font-mono text-xs" type="password" value={key} onChange={(e) => setKey(e.target.value)} placeholder="Paste your Gemini key" />
          <button className="btn btn-primary" disabled={!key.trim() || checking} onClick={saveKey}>{checking ? "Checking…" : "Save"}</button>
        </div>
        {keyMsg ? <p className="text-sm text-ink-2">{keyMsg}</p> : null}
      </section>

      <section className="card space-y-3 p-5">
        <h2 className="font-semibold">Reminders</h2>
        <p className="text-sm text-ink-2">
          Add your study plan to your calendar: one all-day entry per study day, with the lesson title and a link, and the week&apos;s
          papers on the Sunday before. Download it again if you change your start date.
        </p>
        <button className="btn" disabled={!start} onClick={() => downloadCalendar(start)}>Download the study plan (.ics)</button>
        {!start ? <p className="text-sm text-ink-3">Set your Day 1 above first.</p> : null}
      </section>

      <section className="card space-y-3 p-5">
        <h2 className="font-semibold">Your data</h2>
        <p className="text-sm text-ink-2">
          Everything Engram keeps for you is on this device, and in your Drive folder if you connected one. Nothing is sent anywhere else.
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <button className="btn" onClick={() => void exportData()}>Download a copy</button>
          <label className="btn cursor-pointer">
            Bring in a copy
            <input type="file" accept="application/json" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) void onImport(f); e.target.value = ""; }} />
          </label>
        </div>
        {importMsg ? <p className="text-sm text-ink-2">{importMsg}</p> : null}
      </section>
    </div>
  );
}
