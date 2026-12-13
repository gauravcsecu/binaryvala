# Binary Vala topic videos

One horizontal (1920×1080, 30 fps) YouTube video per topic per day, made from the same content as the app
(content/topics/<id>.json, that day's part only). English voiceover (Kokoro TTS, voice af_heart), animated scenes,
burned-in nothing; subtitles ship as a separate .srt.

## Files
- `player.html` — the scene engine. Layouts: `title`, `notes` (def / formula / items / tip / warn), `code` (code + `mem` box-arrow
  memory diagram or `side` notes), `array` (cells, addresses, moving pointers), `stack` (call stack frames), `table` (truth table, `show` rows),
  `steps` (numerical working, one line per beat), `mcq` (question → `ans` reveal + `e`), `compare` (two columns), `end`.
  Text fields accept `code` in backticks and **bold**.
- `render.py` — spec → mp4 + srt + thumbnail + YouTube text (title, description, chapters, tags).
- `specs/gen_dayNN_<topic>.py` → writes `specs/dayNN-<topic>.json` (the spec). Keep the generator: it is the script source.
- `fonts/`, `logo.png` — local assets (no network needed while rendering).

## Spec
`{id, title, crumb, voice, speed, yt:{title, desc, tags[], keywords[]}, thumb:{kick,t1,t2,chips}, beats:[...]}`.
A beat = one narration line (`say`) + the full screen state. Beats with the same `scene` animate only what changed
(new elements fade in, changed values flash, new arrows draw). `cont: true` copies the previous beat and overrides fields.
Gaurav's rules (13 Dec 2026):
- **No concept may be missing.** Every concept, rule, formula and trap in that day's app material gets on screen, even if only one short line or one beat each. Before rendering, tick each bullet/DEF/formula/trap of the day's notes against the spec.
- **Numbered statements go one per line.** Whenever a question, working or explanation has parts (I, II, III / 1, 2, 3 / S1, S2 / P, Q), put each on its own line using `\n` in the text (mcq `q`, `lines`, `items`, `e`); never run them together in one paragraph.

Narration is written for the ear: say "star p plus plus", not "*p++"; numbers and symbols spelled out.

## Run
```
pip install --break-system-packages kokoro-onnx soundfile
mkdir -p /tmp/kokoro && cd /tmp/kokoro && \
 curl -sSLO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx && \
 curl -sSLO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin && \
 mv kokoro-v1.0.onnx kokoro.onnx && mv voices-v1.0.bin voices.bin
export KOKORO_DIR=/tmp/kokoro
python3 tools/video/specs/gen_day01_pds_c.py
python3 tools/video/render.py tools/video/specs/day01-pds-c.json OUT --preview     # final frame of every beat → OUT/<id>-preview/, check these
python3 tools/video/render.py tools/video/specs/day01-pds-c.json OUT --tts-only    # optional: voice files in parallel with another render
python3 tools/video/render.py tools/video/specs/day01-pds-c.json OUT               # OUT/<id>.mp4, .srt, -thumb.jpg, -youtube.txt
```
Speed on a 2-core box: TTS ≈ 20 s per beat, so pre-make voices for the next video with `--tts-only` while one renders.
Target 8–12 minutes (≈ 1300–1800 words of narration).
Videos are not committed (size); only the engine and specs live in the repo.
