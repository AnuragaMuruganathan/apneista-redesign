"""Layout QA for the Apneista site.

Usage:
  python scripts/qa.py <base-url> <out-dir> [--routes / /courses] [--viewports 1440x900 390x844] [--reduced] [--checks-only]

For every route x viewport it:
  * fails if the page scrolls horizontally
  * reports sections taller than the viewport (pinned sections are expected to be)
  * screenshots each section (stepping through tall/pinned ones) into a contact sheet
Then it checks anchor landings below the fixed header, legacy redirects and the booking link.
Uses the installed Google Chrome so the H.264 reel can play.
"""

import argparse
import io
import json
import os
import sys
from urllib.parse import unquote

from PIL import Image
from playwright.sync_api import sync_playwright

ROUTES = ["/", "/courses", "/training", "/trips", "/events", "/faqs"]
VIEWPORTS = ["390x844", "768x1024", "1280x720", "1440x900", "1920x1080"]
ANCHORS = ["/courses#level-2", "/courses#instructor", "/training#yoga", "/trips#liberty-wreck", "/#amed", "/faqs#faq-2"]
REDIRECTS = {
    "/reviews-2": "/courses#level-1",
    "/new-page": "/trips#mantas",
    "/locatoin": "/#amed",
    "/book-now": "/",
    "/freediving": "/courses",
}

# Screen units are the top-level blocks of a page: each <section>, or a [data-screen-group] that may
# hold two sections sharing one screen (side by side / stacked halves) on larger viewports.
MEASURE = """() => {
  const navH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 0;
  const vh = window.innerHeight;
  const screen = vh - navH;
  const out = { overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth, navH, vh, screen, sections: [], overlays: [] };
  const name = (s) => s.id || s.getAttribute('aria-label') || s.getAttribute('aria-labelledby') || s.className.slice(0, 30);
  const units = [...document.querySelectorAll('#content > main > section, #content > main > [data-screen-group], #content > section')];
  for (const s of units) {
    const r = s.getBoundingClientRect();
    const spacer = s.querySelector('.pin-spacer');
    const unit = { name: name(s), top: Math.round(r.top + window.scrollY), height: Math.round(r.height), pinned: !!spacer };
    if (spacer) unit.stage = Math.round(spacer.firstElementChild.getBoundingClientRect().height);
    if (s.hasAttribute('data-screen-group')) unit.children = [...s.querySelectorAll(':scope > section')].map(c => ({ name: name(c), height: Math.round(c.getBoundingClientRect().height) }));
    out.sections.push(unit);
  }
  // Anything fixed and visible other than the header sits on top of content.
  for (const el of document.querySelectorAll('body *')) {
    const cs = getComputedStyle(el);
    if (cs.position !== 'fixed' || el.closest('header') || el.closest('dialog') || cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) continue;
    const b = el.getBoundingClientRect();
    if (b.width * b.height < 4 || el.classList.contains('sr-only')) continue;
    out.overlays.push((el.id || el.className || el.tagName).toString().slice(0, 60));
  }
  return out;
}"""

TOLERANCE = 2


def fits(h, screen):
    return abs(h - screen) <= TOLERANCE


def settle(page, ms=700):
    page.wait_for_timeout(ms)


def scroll_to(page, y):
    page.evaluate("y => window.scrollTo(0, y)", y)
    settle(page, 900)


def sheet(images, path, cols=4, width=480):
    thumbs = []
    for label, png in images:
        im = Image.open(io.BytesIO(png)).convert("RGB")
        h = int(im.height * width / im.width)
        thumbs.append(im.resize((width, h)))
    if not thumbs:
        return
    rows = (len(thumbs) + cols - 1) // cols
    cell_h = max(t.height for t in thumbs)
    out = Image.new("RGB", (cols * (width + 8), rows * (cell_h + 8)), "#444")
    for i, t in enumerate(thumbs):
        out.paste(t, ((i % cols) * (width + 8), (i // cols) * (cell_h + 8)))
    out.save(path, quality=82)


def run_route(page, base, route, vp, out_dir, shots=True):
    page.goto(base + route, wait_until="load")
    settle(page, 1800)
    m = page.evaluate(MEASURE)
    problems = []
    if m["overflowX"] > 0:
        problems.append(f"horizontal overflow {m['overflowX']}px")
    screen = m["screen"]
    for o in m["overlays"]:
        problems.append(f"fixed overlay '{o}'")
    for s in m["sections"]:
        if s["pinned"]:
            if not fits(s["stage"], screen):
                problems.append(f"pinned '{s['name']}' stage {s['stage']}px != screen {screen}px")
        elif "children" in s:
            if not (fits(s["height"], screen) or all(fits(c["height"], screen) for c in s["children"])):
                detail = ", ".join(f"{c['name']} {c['height']}" for c in s["children"])
                problems.append(f"group '{s['name']}' {s['height']}px ({detail}) != screen {screen}px")
        elif not fits(s["height"], screen):
            problems.append(f"'{s['name']}' {s['height']}px != screen {screen}px")
    images = []
    if shots:
        for s in m["sections"]:
            y = max(0, s["top"] - m["navH"])
            end = s["top"] + s["height"] - m["vh"]
            steps = [y]
            if s["height"] > m["vh"] * 1.3:
                step = int(screen * 0.85)
                cur = y + step
                while cur < end:
                    steps.append(cur)
                    cur += step
                steps.append(max(y, end))
            for i, sy in enumerate(steps):
                scroll_to(page, sy)
                images.append((f"{s['name']}#{i}", page.screenshot()))
        name = f"{route.strip('/').replace('/', '_') or 'home'}_{vp[0]}x{vp[1]}"
        sheet(images, os.path.join(out_dir, f"{name}.jpg"), cols=4 if vp[0] > 800 else 6, width=480 if vp[0] > 800 else 260)
    return m, problems


def check_anchors(page, base):
    results = []
    for target in ANCHORS:
        page.goto(base + target, wait_until="load")
        settle(page, 1800)
        el_id = unquote(target.split("#")[1])
        r = page.evaluate(
            "id => { const el = document.getElementById(id); const nav = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')); return el ? { top: Math.round(el.getBoundingClientRect().top), nav } : null }",
            el_id,
        )
        ok = r is not None and abs(r["top"] - r["nav"]) <= 24
        results.append((target, r, "ok" if ok else "MISALIGNED"))
    return results


def check_redirects(page, base):
    results = []
    for src, dest in REDIRECTS.items():
        page.goto(base + src, wait_until="load")
        settle(page, 600)
        got = page.url.replace(base, "")
        results.append((src, got, "ok" if got.split("?")[0] == dest else f"expected {dest}"))
    return results


def check_booking(page, base):
    page.goto(base + "/courses", wait_until="load")
    settle(page, 1200)
    page.evaluate("window.__opened = []; window.open = (u) => { window.__opened.push(u); return null; }")
    page.evaluate("document.getElementById('level-2').scrollIntoView()")
    settle(page, 1500)
    page.locator("#level-2 button", has_text="Book Level 2").click()
    settle(page, 700)
    dialog_open = page.evaluate("!!document.querySelector('dialog[open]')")
    selected = page.locator("dialog[open] select").input_value()
    page.fill("dialog[open] input[name=name]", "Test Diver")
    page.fill("dialog[open] input[name=dates]", "12-14 March")
    page.locator("dialog[open] button[type=submit]").click()
    settle(page, 300)
    opened = [u for u in page.evaluate("window.__opened") if u]
    page.keyboard.press("Escape")
    settle(page, 600)
    closed = page.evaluate("!document.querySelector('dialog[open]')")
    return {"dialogOpened": dialog_open, "preselected": selected, "whatsapp": unquote(opened[0]) if opened else None, "closedWithEsc": closed}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("base")
    ap.add_argument("out")
    ap.add_argument("--routes", nargs="*", default=ROUTES)
    ap.add_argument("--viewports", nargs="*", default=VIEWPORTS)
    ap.add_argument("--reduced", action="store_true")
    ap.add_argument("--checks-only", action="store_true")
    ap.add_argument("--no-shots", action="store_true")
    args = ap.parse_args()
    os.makedirs(args.out, exist_ok=True)
    report = {"layout": {}, "anchors": [], "redirects": [], "booking": None}
    failed = False

    with sync_playwright() as p:
        browser = p.chromium.launch(channel="chrome")
        if not args.checks_only:
            for v in args.viewports:
                w, h = map(int, v.split("x"))
                ctx = browser.new_context(viewport={"width": w, "height": h}, reduced_motion="reduce" if args.reduced else "no-preference")
                page = ctx.new_page()
                for route in args.routes:
                    m, problems = run_route(page, args.base, route, (w, h), args.out, shots=not args.no_shots)
                    report["layout"][f"{route} @ {v}"] = {"problems": problems, "sections": m["sections"]}
                    status = "ok" if not problems else "; ".join(problems)
                    print(f"[layout] {route:10} {v:10} {status}")
                    failed |= bool(problems)
                ctx.close()

        for v in ("1440x900", "390x844"):
            w, h = map(int, v.split("x"))
            ctx = browser.new_context(viewport={"width": w, "height": h})
            page = ctx.new_page()
            for target, r, status in check_anchors(page, args.base):
                print(f"[anchor] {v:9} {target:22} {r} {status}")
                report["anchors"].append([v, target, r, status])
                failed |= status != "ok"
            ctx.close()

        ctx = browser.new_context(viewport={"width": 1440, "height": 900})
        page = ctx.new_page()
        for src, got, status in check_redirects(page, args.base):
            print(f"[redirect] {src:24} -> {got:24} {status}")
            report["redirects"].append([src, got, status])
            failed |= status != "ok"
        report["booking"] = check_booking(page, args.base)
        print("[booking]", json.dumps(report["booking"]))
        ctx.close()
        browser.close()

    with open(os.path.join(args.out, "report.json"), "w") as f:
        json.dump(report, f, indent=1)
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
