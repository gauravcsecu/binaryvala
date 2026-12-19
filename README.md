# Binary Vala — GATE CSE 2027

Offline revision app. App code: `index.html`. Notes, MCQs, PDFs and infographics live in `content/`
and sync automatically when the app opens online.

- `content/index.json` — list of topics and their version numbers
- `content/topics/<topic-id>.json` — notes, formulas, traps, MCQs/PYQs, file list
- `content/files/` — PDFs and images
- `content/demos/` — visual demos for the Demo tab (engine + one file per topic). Sources and build script: `tools/demos/`.
  `content/index.json` → `demos.topics.<topic-id>` gives each topic's version and demo count; the Demo tab shows only for topics listed there.
- **Apne notes (Read / Edit mode)**: user notes and audio are added below any line of the Notes tab. Text is in `S.notes[topic]` (localStorage, part of
  Backup), audio blobs in IndexedDB `binaryvala-audio`. Each note is anchored to the text of its line; when that line changes in `content/`, the note moves
  to the end of the same `## ` section. So keep existing lines and headings as they are when extending a topic.
- **Powers**: content me `n^(n−2)` / `2^k` hi likho; app, demos aur PDFs use khud upar chadha ke dikhate hain (`pw()` in index.html, `tools/powers.py`).
  Cheat sheet HTML me seedha `<sup>` likho.
- **Study timer**: logo (`#ctLogo`) pe tap → circular timer (`#ct` in `index.html`). End time `bv-timer` (localStorage) me, isliye reload pe bhi chalta hai. Dhun Web Audio se banti hai, koi audio file nahi.
