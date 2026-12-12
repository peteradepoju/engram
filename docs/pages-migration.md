# Moving Engram to GitHub Pages and your own Drive

Peter asked for the Cadence arrangement: the app is static files on GitHub Pages, every
personal thing lives in the learner's own Google Drive, and there is no server anywhere.
No Vercel, no Supabase, no bill, nothing to keep awake. This is the plan. It is written
before the work starts so you can stop me at any line.

## What the site becomes

| Now | After |
| --- | --- |
| Next.js on Vercel, SSR and middleware | Next.js static export, served by GitHub Pages |
| Supabase Postgres, 14 tables, RLS | A file in your Drive, merged across devices |
| Supabase auth, server session cookie | Google sign-in in the browser, `drive.file` scope only |
| `/api/tutor` with Peter's Gemini key | Your own Gemini key, kept on your device |
| Web push at 7am from Vercel | A calendar file you add to your phone |
| `engram.vercel.app` | `peteradepoju.github.io/engram`, or a domain of yours |

The course itself does not change: 366 lesson pages, the papers, the figures, the books,
the Pyodide cells and the Colab notebooks are already static and are copied across as they are.

## Decisions I am taking unless you say otherwise

1. **Keep Next.js**, with `output: "export"`. Cadence is Vite, but Engram's lessons are MDX
   compiled by Next, and a port would mean rewriting the whole lesson pipeline for nothing.
   The output is the same: a folder of static files.
2. **Local first.** Progress works signed out, kept in IndexedDB on the device. Connecting
   Drive is optional and only adds syncing between devices. A free course should not demand
   a Google account before it will remember which lesson you are on.
3. **The Drive layer is lifted from Cadence**, not reinvented: the same hybrid logical clock,
   the same one file per device in a `sync` folder, the same field by field merge. Two apps,
   one scheme, one set of bugs.
4. **`drive.file` scope only**, as in Cadence: Engram can see the files it made and nothing
   else in your Drive. The folder is yours to open, copy or delete.
5. **The public portfolio flag stays as a field** but nothing reads it yet (nothing does today
   either), so no shared storage is needed.

## What is lost

- **The 7am push.** Web push needs a private key and something that wakes up; neither exists
  on a static host. Settings will offer a calendar file instead, and the app will still show
  the day's plan when you open it.
- **The live calendar feed.** A subscribed URL has to be served per learner. You will download
  an `.ics` and re-download it when the schedule changes.
- **The tutor's shared key.** Each learner pastes their own free Gemini key, as in Cadence,
  with the same validation and the same plain-English errors when a key is wrong or out of quota.

## Where it stands

Stages 1 to 6 are done and on the `pages-drive` branch. What is left is stage 7, and two
things only you can do: set **Settings > Pages > Source** to **GitHub Actions**, and make a
Google OAuth client ID (Web application, authorised JavaScript origin
`https://peteradepoju.github.io`) and save it as the Actions variable `GOOGLE_CLIENT_ID`.
Until that variable exists, Drive sync is the one thing that will not work; everything else
already runs offline on the device, and you can paste a client ID in Settings to test it.

## The stages

Each stage ends with a green build, so the site is never broken for more than one commit.
Vercel keeps serving the old site until the last stage, so there is no gap.

1. **Static export.** `output: "export"`, base path from an environment variable, drop
   `src/proxy.ts`, remove the three server routes, keep `/api/course` (already static), fix the
   service worker and manifest paths, add the GitHub Actions workflow that builds and publishes.
2. **The data layer.** `src/lib/data/`: IndexedDB store, the CRDT, the Google token client, the
   Drive client, the sync loop. Collections: settings, lessons, days, exercises, quizzes, cards,
   paper notes, journal, questions, projects, drafts, applications.
3. **The call sites.** `src/lib/progress.ts` keeps its exported functions and loses Supabase
   underneath. Then the twelve screens that query the database directly: lab, journal, questions,
   projects, paper notes, career tracker, settings, login.
4. **The tutor.** Gemini called from the device with the learner's key; Settings gains a key box
   that checks the key before saving it.
5. **Reminders.** The push plumbing comes out; the calendar file goes in.
6. **Your data.** A one-off export of your Supabase rows into the new format, imported once so
   your streak, cards and journal survive the move.
7. **Cut over.** Publish to Pages, check it on your phone, then point the domain and retire the
   Vercel project and the Supabase project.

## What this costs

A few days of writing time, which is why the weekly lessons pause while it runs. Weeks 54 to 65
are published and Week 67 is drafted, so the course stays ahead of your schedule meanwhile.
