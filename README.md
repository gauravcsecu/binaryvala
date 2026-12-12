# Binary Vala — GATE CSE 2027

Offline revision app. App code: `index.html`. Notes, MCQs, PDFs and infographics live in `content/`
and sync automatically when the app opens online.

- `content/index.json` — list of topics and their version numbers
- `content/topics/<topic-id>.json` — notes, formulas, traps, MCQs/PYQs, file list
- `content/files/` — PDFs and images
- `content/demos/` — visual demos for the Demo tab (engine + one file per topic). Sources and build script: `tools/demos/`.
  `content/index.json` → `demos.topics.<topic-id>` gives each topic's version and demo count; the Demo tab shows only for topics listed there.
