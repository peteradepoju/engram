# Engram

**Learn how brains and machines learn.** Live at https://peteradepoju.github.io/engram. A free, 208-week course in NeuroAI (neuroscience, machine learning and deep learning), from mathematics to independent research, at about three hours a day, six days a week.

Each lesson day has interactive figures, step-by-step derivations, curated videos, Python that runs in the browser (Pyodide), auto-marked exercises, a quiz, flashcards for spaced review (FSRS) and a research-journal prompt. Every week has five hand-picked papers with reading guides. The Research Lab turns journal questions into projects, from hypothesis to paper, with drafts and venues tracked.

## Stack

- Next.js 16 (App Router) and TypeScript, Tailwind CSS 4, exported as static files (`output: "export"`) and published to GitHub Pages by `.github/workflows/pages.yml`
- Lessons are MDX in `content/wNNN/dD.mdx`; components are registered in `src/mdx-components.tsx`
- No server and no accounts. Your work is kept on your device (IndexedDB, `src/lib/data/`) and synced, if you want it, through a folder in your own Google Drive. The merge is field by field, so two devices editing at once both keep their edits. The Drive layer is lifted from [Cadence](https://github.com/peteradepoju/cadence)
- Pyodide in a web worker (`public/pyodide-worker.js`); Colab notebooks generated into `public/notebooks/`
- AI tutor: Gemini, called from your browser with a key of your own, pasted in Settings (`src/lib/data/gemini.ts`)
- Reminders: a study-plan `.ics` you download in Settings (`src/lib/calendar.ts`)

## Working on it

```
npm install
npm run dev
python3 scripts/validate.py          # every solution passes, every starter fails, no em dashes
python3 scripts/gen-notebooks.py     # regenerate Colab notebooks after editing lessons
```

Build variables, both public and both optional: `BASE_PATH` (`/engram` for the project site, empty behind a domain of our own) and `NEXT_PUBLIC_GOOGLE_CLIENT_ID` (set as the Actions variable `GOOGLE_CLIENT_ID`; it only says which Google app is asking for Drive access). There are no secrets: nothing in the build needs one.

## Licence

Copyright © 2026 Peter Oluwafemi Adepoju. All rights reserved. The source is public so learners can read it; you may use the course for your own learning, and you may not copy, republish, rebrand or sell it without written permission.
