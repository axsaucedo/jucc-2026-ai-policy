"""Screenshot every slide of slides/index.html into a folder, plus a contact sheet.
Usage: python3 tools/shoot.py slides/index.html tmp/shots"""
import sys, pathlib
from playwright.sync_api import sync_playwright
from PIL import Image
f = pathlib.Path(sys.argv[1]).resolve(); out = pathlib.Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome")
    pg = b.new_page(viewport={"width": 1600, "height": 900})
    errs = []; pg.on("console", lambda m: m.type == "error" and errs.append(m.text)); pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(f.as_uri() + "#1"); pg.wait_for_timeout(500)
    n = pg.evaluate("document.querySelectorAll('section').length")
    for k in range(1, n + 1):
        pg.evaluate(f"show({k-1})"); pg.wait_for_timeout(800)
        pg.screenshot(path=str(out / f"{k:02d}.png"))
    b.close()
fs = sorted(out.glob("[0-9]*.png")); W, H, c = 800, 450, 3
s = Image.new("RGB", (W * c, H * ((len(fs) + c - 1) // c)))
for k, x in enumerate(fs): s.paste(Image.open(x).resize((W, H)), ((k % c) * W, (k // c) * H))
s.save(out / "sheet.png"); print("slides", n, "errors", errs)
