"""Drive the built reel (reel/dist/index.html) in Chrome with Python Playwright.
Saves into reel/tmp/shots/: a settled still per stop (4.5 s after the click), frames at 25/50/75%
of each transition, contact sheets, and timing.json with the time each stop's text layer settles.
Fails if the page logs a console error or makes any network request other than the file itself.
Usage: python3 reel/tools/shots.py [--headed] [--only 3,4]"""
import sys, json, time, pathlib
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw

ROOT = pathlib.Path(__file__).resolve().parents[1]
FILE = ROOT / "dist" / "index.html"
OUT = ROOT / "tmp" / "shots"; OUT.mkdir(parents=True, exist_ok=True)
args = sys.argv[1:]
only = [int(x) for x in args[args.index("--only") + 1].split(",")] if "--only" in args else None
FRACS = [0.25, 0.5, 0.75]

SIG = """() => { const L = document.querySelector('#layers').lastElementChild; if (!L) return '';
  return [...L.querySelectorAll('*')].map(e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e);
    return [Math.round(r.x), Math.round(r.y), (+s.opacity).toFixed(2), s.visibility, e.children.length ? '' : e.textContent].join(','); }).join(';'); }"""

with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", headless="--headed" not in args, args=["--enable-gpu", "--ignore-gpu-blocklist", "--use-angle=metal"])
    pg = b.new_page(viewport={"width": 1920, "height": 1080})
    errs, reqs = [], []
    pg.on("console", lambda m: m.type == "error" and errs.append(m.text))
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("request", lambda r: reqs.append(r.url))
    pg.goto(FILE.as_uri() + "#1"); pg.wait_for_timeout(1500)
    n = pg.evaluate("__reel.n")
    T = pg.evaluate("__reel.transDur")
    timing = {}
    for k in range(1, n + 1):
        if only and k not in only: continue
        if k > 1:
            # transition frames from the settled previous stop
            for f in FRACS:
                pg.evaluate(f"__reel.go({k - 2}, true)"); pg.wait_for_timeout(700)
                pg.keyboard.press("ArrowRight"); pg.wait_for_timeout(int(T * f * 1000))
                pg.screenshot(path=str(OUT / f"t{k:02d}_{int(f * 100)}.png"))
            pg.evaluate(f"__reel.go({k - 2}, true)"); pg.wait_for_timeout(700)
            t0 = time.time(); pg.keyboard.press("ArrowRight")
        else:
            pg.goto(FILE.as_uri() + "#1"); pg.reload(); t0 = time.time()
        last, changed, shot = None, 0.0, False
        while time.time() - t0 < 7.0:
            s = pg.evaluate(SIG); el = time.time() - t0
            if s != last: last, changed = s, el
            if not shot and el >= 4.5:
                pg.screenshot(path=str(OUT / f"{k:02d}.png")); shot = True
            pg.wait_for_timeout(80)
        timing[k] = round(changed, 2)
        print(f"stop {k:2d}: text settled at {changed:.2f} s", flush=True)
    fps = pg.evaluate("__reel.fps()")
    parts = pg.evaluate("[...Array(__reel.n).keys()].map(i => +__reel.particleSettle(i).toFixed(2))")
    print("particles settle (s):", parts)
    b.close()

def sheet(files, name, c=3, w=640, h=360):
    if not files: return
    s = Image.new("RGB", (w * c, h * ((len(files) + c - 1) // c)), "black"); d = ImageDraw.Draw(s)
    for i, f in enumerate(files):
        s.paste(Image.open(f).resize((w, h)), ((i % c) * w, (i // c) * h)); d.text(((i % c) * w + 8, (i // c) * h + 6), f.stem, fill="#ff6a2b")
    s.save(OUT / name)

sheet(sorted(OUT.glob("[0-9][0-9].png")), "sheet.png")
sheet(sorted(OUT.glob("t*.png")), "sheet-transitions.png")
others = [u for u in reqs if not u.startswith(FILE.as_uri().split("#")[0])]
json.dump({"settle": timing, "particles": parts, "fps": round(fps, 1), "errors": errs, "requests": others}, open(OUT / "timing.json", "w"), indent=1)
print("fps", round(fps, 1), "errors", errs, "other requests", others)
sys.exit(1 if errs or others else 0)
