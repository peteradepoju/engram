import type { Metadata } from "next";
import { Suspense } from "react";
import { ProjectEditor } from "./project-editor";

export const metadata: Metadata = { title: "Project" };

// One static page for every project. The id arrives as ?id=..., because project ids are
// the learner's own data and cannot be known when the site is built.
export default function ProjectPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-3xl px-4 pt-8 text-ink-3">Loading…</div>}>
      <ProjectEditor />
    </Suspense>
  );
}
