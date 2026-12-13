"""Binary Vala topic video renderer (1920x1080, 30 fps, English voiceover with Kokoro).

Usage:
  python3 tools/video/render.py tools/video/specs/<id>.json OUTDIR [--preview] [--only i,j]
    --tts-only : only make the voice files (cache), e.g. in parallel with another render
    --preview : only write each beat's final frame as OUTDIR/<id>-preview/bNNN.jpg (fast visual check, no audio)
Needs: kokoro-onnx + soundfile (pip), model files kokoro.onnx + voices.bin in $KOKORO_DIR
       (download: github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0), playwright (python), ffmpeg.
Spec: {id, title, crumb, voice?, speed?, thumb:{kick,t1,t2}, beats:[{scene, sec, lay, ...layout fields..., say}]}
  A beat with "cont": true copies every field of the previous beat, then overrides (same scene, so only changes animate).
Outputs: OUTDIR/<id>.mp4, <id>.srt (YouTube subtitles), <id>-thumb.jpg (1280x720).
"""
import json, sys, os, hashlib, subprocess, math, shutil, re
import numpy as np, soundfile as sf

HERE = os.path.dirname(os.path.abspath(__file__))
FPS, SR = 30, 24000
LEAD, TAIL = 0.35, 0.45

def load_spec(p):
    S = json.load(open(p))
    beats, prev = [], None
    for b in S['beats']:
        if b.get('cont') and prev:
            nb = {k: v for k, v in prev.items() if k not in ('cont', 'say')}
            nb.update({k: v for k, v in b.items() if k != 'cont'})
            b = nb
        beats.append(b); prev = b
    S['beats'] = beats
    return S

def tts_all(S, cache):
    from kokoro_onnx import Kokoro
    kd = os.environ.get('KOKORO_DIR', '/tmp/claude-0/tts')
    k = None
    os.makedirs(cache, exist_ok=True)
    out = []
    for b in S['beats']:
        txt = b.get('say', '').strip()
        if not txt: out.append(None); continue
        h = hashlib.md5((S.get('voice', 'af_heart') + str(S.get('speed', 1.0)) + txt).encode()).hexdigest()
        f = os.path.join(cache, h + '.wav')
        if not os.path.exists(f):
            if k is None: k = Kokoro(os.path.join(kd, 'kokoro.onnx'), os.path.join(kd, 'voices.bin'))
            s, sr = k.create(txt, voice=S.get('voice', 'af_heart'), speed=S.get('speed', 1.0), lang='en-us')
            sf.write(f, s, sr)
        out.append(f)
    return out

def srt_time(t):
    ms = int(round(t * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f'{h:02}:{m:02}:{s:02},{ms:03}'

def cues(text, start, dur):
    parts = [p.strip() for p in re.split(r'(?<=[.!?])\s+', text) if p.strip()]
    chunks = []
    for p in parts:
        words, cur = p.split(), ''
        for w in words:
            if len(cur) + len(w) + 1 > 84 and cur: chunks.append(cur); cur = w
            else: cur = (cur + ' ' + w).strip()
        if cur: chunks.append(cur)
    tot = sum(len(c) for c in chunks) or 1
    t, res = start, []
    for c in chunks:
        d = dur * len(c) / tot; res.append((t, t + d, c)); t += d
    return res

def main():
    spec, outdir = sys.argv[1], sys.argv[2]
    preview = '--preview' in sys.argv
    only = None
    if '--only' in sys.argv: only = set(int(x) for x in sys.argv[sys.argv.index('--only') + 1].split(','))
    S = load_spec(spec); vid = S['id']
    os.makedirs(outdir, exist_ok=True)
    work = os.path.join(outdir, vid + '-work'); os.makedirs(work, exist_ok=True)
    secs = []
    for b in S['beats']:
        if b.get('sec') and b['sec'] not in secs: secs.append(b['sec'])
    wavs = [None] * len(S['beats']) if preview else tts_all(S, os.path.join(outdir, 'tts-cache'))
    if '--tts-only' in sys.argv: print('tts done'); return
    if '--thumb-only' in sys.argv: S['beats'] = S['beats'][:1]; preview = True
    from playwright.sync_api import sync_playwright
    pv = os.path.join(outdir, vid + '-preview')
    if preview: os.makedirs(pv, exist_ok=True)
    segs, timeline = [], []
    with sync_playwright() as pw:
        br = pw.chromium.launch(); pg = br.new_page(viewport={'width': 1920, 'height': 1080})
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto('file://' + os.path.join(HERE, 'player.html')); pg.wait_for_timeout(400)
        pg.evaluate('document.fonts.ready')
        prev = None
        for i, b in enumerate(S['beats']):
            same = prev is not None and prev.get('scene') == b.get('scene')
            meta = {'crumb': S['crumb'], 'secs': secs, 'si': secs.index(b['sec']) if b.get('sec') in secs else -1}
            dur_anim = pg.evaluate('([b,p,m])=>render(b,p,m)', [b, prev if same else None, meta])
            prev = b
            if preview:
                if only and i not in only: continue
                pg.evaluate(f'frame({dur_anim + 1})'); pg.screenshot(path=os.path.join(pv, f'b{i:03}.jpg'), type='jpeg', quality=85)
                continue
            a = sf.read(wavs[i])[0] if wavs[i] else np.zeros(0)
            alen = len(a) / SR
            total = max(dur_anim + 0.15, LEAD + alen + TAIL, b.get('min', 0))
            nfr = int(math.ceil(total * FPS)); afr = min(nfr, int(math.ceil(dur_anim * FPS)) + 1)
            fd = os.path.join(work, f'b{i:03}'); shutil.rmtree(fd, ignore_errors=True); os.makedirs(fd)
            for f in range(afr):
                pg.evaluate(f'frame({f / FPS})')
                pg.screenshot(path=os.path.join(fd, f'f{f:04}.jpg'), type='jpeg', quality=92)
            hold = (nfr - afr) / FPS
            tmp = os.path.join(work, f'b{i:03}.tmp.mp4'); seg = os.path.join(work, f'b{i:03}.mp4')
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', str(FPS), '-i', os.path.join(fd, 'f%04d.jpg'),
                            '-vf', f'tpad=stop_mode=clone:stop_duration={hold:.4f},format=yuv420p', '-frames:v', str(nfr),
                            '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-r', str(FPS), '-g', '60', '-pix_fmt', 'yuv420p', tmp], check=True)
            os.replace(tmp, seg); shutil.rmtree(fd)
            segs.append(seg)
            buf = np.zeros(int(round(nfr / FPS * SR)), dtype=np.float32)
            st = int(LEAD * SR); buf[st:st + len(a)] = a[:max(0, len(buf) - st)]
            timeline.append((buf, b.get('say', ''), alen))
            print(f'beat {i + 1}/{len(S["beats"])}  {nfr / FPS:.1f}s', flush=True)
        # thumbnail
        th = S.get('thumb')
        if th and (not preview or '--thumb-only' in sys.argv):
            pg.evaluate('([b,p,m])=>render(b,p,m)', [dict(lay='thumb', **th), None, {'crumb': '', 'secs': [], 'si': -1}])
            pg.evaluate('frame(5)'); pg.evaluate("document.querySelector('.ft').style.display='none'")
            big = os.path.join(work, 'thumb.png'); pg.screenshot(path=big)
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', big, '-vf', 'scale=1280:720', '-q:v', '2', os.path.join(outdir, vid + '-thumb.jpg')], check=True)
        br.close()
        if errs: print('PAGE ERRORS:', errs); sys.exit(1)
    if preview: print('preview written to', pv); return
    lst = os.path.join(work, 'list.txt')
    open(lst, 'w').write(''.join(f"file '{s}'\n" for s in segs))
    audio = np.concatenate([t[0] for t in timeline]); wav = os.path.join(work, 'audio.wav'); sf.write(wav, audio, SR)
    tmp = os.path.join(outdir, vid + '.tmp.mp4')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', lst, '-i', wav, '-map', '0:v', '-map', '1:a',
                    '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', tmp], check=True)
    os.replace(tmp, os.path.join(outdir, vid + '.mp4'))
    # YouTube metadata with chapters (section start times)
    t, chap, seen = 0.0, [], set()
    for (buf, say, alen), b in zip(timeline, S['beats']):
        sec = b.get('sec') or 'Intro'
        if sec not in seen: seen.add(sec); chap.append((t, sec))
        t += len(buf) / SR
    fmt = lambda x: f'{int(x // 60)}:{int(x % 60):02}'
    yt = S.get('yt', {})
    txt = [yt.get('title', S.get('title', vid)), '', yt.get('desc', ''), '', 'Chapters'] + [f'{fmt(a)} {c}' for a, c in chap] + ['',
           'Practise every question in the Binary Vala app: https://gauravcsecu.github.io/binaryvala/', '', ' '.join(yt.get('tags', ['#GATE2027', '#GATECSE'])),
           '', 'TAGS: ' + ', '.join(yt.get('keywords', ['GATE CSE 2027', 'GATE CSE', 'GATE preparation', 'Binary Vala']))]
    open(os.path.join(outdir, vid + '-youtube.txt'), 'w').write('\n'.join(txt) + '\n')
    t, out, n = 0.0, [], 1
    for buf, say, alen in timeline:
        for a0, a1, c in cues(say, t + LEAD, alen):
            out.append(f'{n}\n{srt_time(a0)} --> {srt_time(a1)}\n{c}\n'); n += 1
        t += len(buf) / SR
    open(os.path.join(outdir, vid + '.srt'), 'w').write('\n'.join(out))
    print(f'done {vid}.mp4  {t / 60:.1f} min')

if __name__ == '__main__':
    main()
