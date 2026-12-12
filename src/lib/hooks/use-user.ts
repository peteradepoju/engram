"use client";

import { DEFAULT_START } from "@/lib/curriculum";
import { useGoogle, type Account } from "@/lib/data/google";
import { setSettings, useReady, useSettings } from "@/lib/data/store";

export type Profile = {
  id: string;
  display_name: string | null;
  timezone: string;
  start_date: string;
  tutor_enabled: boolean;
};

/**
 * Engram keeps your work on this device, so there is always someone to keep it for: you.
 * `account` is the Google account you connected for syncing between devices, or null when
 * you have not connected one. Nothing is gated on it.
 */
export function useUser(): { user: { id: string }; account: Account | null; loading: boolean } {
  const g = useGoogle();
  const ready = useReady();
  return { user: { id: "me" }, account: g.account, loading: !ready };
}

/** Your name, timezone and start date, kept with everything else. */
export function useProfile() {
  const s = useSettings();
  const ready = useReady();
  const profile: Profile = {
    id: "me",
    display_name: s.display_name || null,
    timezone: s.timezone,
    start_date: s.start_date ?? DEFAULT_START,
    tutor_enabled: s.tutor_enabled,
  };
  const setProfile = (patch: Partial<Profile>) =>
    setSettings({
      ...(patch.display_name !== undefined ? { display_name: patch.display_name ?? "" } : {}),
      ...(patch.timezone !== undefined ? { timezone: patch.timezone } : {}),
      ...(patch.start_date !== undefined ? { start_date: patch.start_date } : {}),
      ...(patch.tutor_enabled !== undefined ? { tutor_enabled: patch.tutor_enabled } : {}),
    });
  return { user: { id: "me" }, profile, setProfile, ready };
}
