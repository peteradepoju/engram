"use client";

import Link from "next/link";
import { useColl } from "@/lib/data/store";

/** "Start the course" for a first visit; "Go to today" once there is any progress on this device. */
export function AccountCta() {
  const started = useColl("lessons").length > 0 || useColl("days").length > 0;
  return (
    <Link href="/today" className="btn btn-primary justify-center !py-3">
      {started ? "Go to today's plan" : "Start the course"}
    </Link>
  );
}
