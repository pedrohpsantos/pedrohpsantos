"""Pointer benchmark: frame pacing while the mouse sweeps the project list, the featured cards and the round buttons.
usage: pointer_bench.py <runs> [url]   (CPU throttled 4x, desktop viewport)"""
import json
import statistics
import sys
from collections import defaultdict
from playwright.sync_api import sync_playwright

runs = int(sys.argv[1])
URL = sys.argv[2] if len(sys.argv) > 2 else "http://127.0.0.1:4180/pedrohpsantos/"
NAMES = ["Paint", "Layout", "UpdateLayoutTree", "FunctionCall", "RasterTask", "UpdateLayer"]

START = """() => { window.__ts = []; window.__run = true;
  (function loop(t) { window.__ts.push(t); if (window.__run) requestAnimationFrame(loop); })(performance.now()); }"""


PHASES = []


def pct(values, p):
    ordered = sorted(values)
    return ordered[min(len(ordered) - 1, int(len(ordered) * p))]


def sweep(page, target, steps=70):
    box = page.locator(target).first.bounding_box()
    for i in range(steps):
        x = box["x"] + (i * 37) % box["width"]
        y = box["y"] + (i * 11) % box["height"]
        page.mouse.move(x, y)
        page.wait_for_timeout(16)


def one(browser):
    ctx = browser.new_context(viewport={"width": 1440, "height": 900})
    page = ctx.new_page()
    ctx.new_cdp_session(page).send("Emulation.setCPUThrottlingRate", {"rate": 4})
    page.goto(URL, wait_until="load")
    page.wait_for_timeout(4500)
    page.evaluate("document.querySelector('.selected').scrollIntoView({block:'center'})")
    page.wait_for_timeout(1200)
    browser.start_tracing(page=page, categories=["devtools.timeline", "disabled-by-default-devtools.timeline"], screenshots=False)
    page.evaluate(START)
    windows = []
    def timed(selector, steps=70):
        a = page.evaluate("performance.now()"); sweep(page, selector, steps); windows.append((a, page.evaluate("performance.now()")))
    timed(".work-preview")                           # follow-cursor preview over the list
    page.evaluate("document.querySelector('.featured').scrollIntoView({block:'center'})")
    page.wait_for_timeout(600)
    timed(".feature-card")                           # hover zoom on the cover
    page.evaluate("document.querySelector('.intro-section .orb').scrollIntoView({block:'center'})")
    page.wait_for_timeout(600)
    timed(".intro-section .orb", 40)                 # magnetic button
    ts = page.evaluate("() => { window.__run = false; return window.__ts; }")
    dts = [b - a for a, b in zip(ts, ts[1:]) if any(lo <= b <= hi for lo, hi in windows)]
    per = [[b - a for a, b in zip(ts, ts[1:]) if lo <= b <= hi] for lo, hi in windows]
    PHASES.append([(round(statistics.mean(x), 1), round(pct(x, .95), 1), sum(1 for d in x if d > 50)) for x in per])
    raw = browser.stop_tracing()
    ctx.close()
    events = json.loads(raw)
    events = events["traceEvents"] if isinstance(events, dict) else events
    sums = defaultdict(float)
    for e in events:
        if e.get("ph") == "X" and e.get("name") in NAMES:
            sums[e["name"]] += e.get("dur", 0) / 1000.0
    return {"frames": len(dts), "mean": statistics.mean(dts), "p95": pct(dts, .95), "max": max(dts),
            "over25": sum(1 for d in dts if d > 25), "over50": sum(1 for d in dts if d > 50), **{k: round(v) for k, v in sums.items()}}


with sync_playwright() as pw:
    b = pw.chromium.launch()
    results = [one(b) for _ in range(runs)]
    b.close()
med = {k: round(statistics.median(r[k] for r in results), 1) for k in results[0]}
print("phases (mean,p95,over50) per run: list | cards | orb ->", PHASES)
print("pointer " + " ".join(f"{k}={v}" for k, v in med.items()))
