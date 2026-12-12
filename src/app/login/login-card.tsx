"use client";

import Link from "next/link";
import { connect, useGoogle } from "@/lib/data/google";
import { syncNow, useSync } from "@/lib/data/sync";

/** Engram has no accounts. This card connects Google Drive so your work follows you between devices. */
export function LoginCard() {
  const google = useGoogle();
  const sync = useSync();

  async function link() {
    const ok = await connect({ prompt: "select_account" });
    if (ok) void syncNow();
  }

  return (
    <div className="card p-6">
      <h1 className="text-2xl font-semibold" style={{ fontFamily: "var(--font-serif)" }}>Your work follows you</h1>
      <p className="mt-2 text-sm text-ink-2">
        Engram has no accounts and no server. Everything you do is kept on this device, signed in or not.
        Connect Google Drive and your progress, streak, review deck, journal and projects are carried to your
        other phones and laptops.
      </p>
      {google.account ? (
        <>
          <p className="mt-6 rounded-lg bg-good-soft p-3 text-sm">
            Connected as <strong>{google.account.email}</strong>. {sync.status === "synced" ? "Up to date." : "Syncing…"}
          </p>
          <Link href="/today" className="btn btn-primary mt-4 w-full justify-center">Go to today&rsquo;s plan</Link>
        </>
      ) : (
        <button className="btn btn-primary mt-6 w-full justify-center" onClick={link} disabled={google.busy}>
          {google.busy ? "Opening Google…" : "Connect Google Drive"}
        </button>
      )}
      {google.error ? <p className="mt-3 text-sm text-bad">{google.error}</p> : null}
      <p className="mt-6 text-xs text-ink-3">
        Engram asks only for the files it makes in your Drive (one small folder called Engram). It cannot see
        anything else you keep there. You can disconnect at any time in <Link href="/settings" className="underline">Settings</Link>.
      </p>
    </div>
  );
}
