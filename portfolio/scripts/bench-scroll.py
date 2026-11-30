"""Scroll benchmark: frame pacing + Chromium trace attribution, per variant.
usage: perf_bench.py <profile> <runs> <variant,variant,...> [url]
Frames come from a requestAnimationFrame loop that scrolls the page down and back up;
CPU is throttled 4x to make main-thread cost visible. Software rendering: compare variants, not absolutes."""
import json
import statistics
import sys
from collections import defaultdict
from pathlib import Path
from playwright.sync_api import sync_playwright

profile, runs, variants = sys.argv[1], int(sys.argv[2]), sys.argv[3].split(",")
URL = sys.argv[4] if len(sys.argv) > 4 else "http://127.0.0.1:4180/pedrohpsantos/"
PROFILES = {"desktop": dict(viewport=(1440, 900), mobile=False), "mobile": dict(viewport=(390, 844), mobile=True)}
cfg = PROFILES[profile]

CSS = {
    "base": "",
    "no-hero-fx": ".hero-photo::after{display:none!important}.hero-photo img{filter:none!important}",
    "layers": ".gallery-row,.marquee-track,.footer-curve>div{will-change:transform}.word-reveal span{will-change:opacity}",
    "contain": ".gallery-tile,.feature-cover,.work-mobile-cover{contain:paint layout style}.gallery{contain:layout paint}",
    "no-gallery": ".gallery{display:none!important}",
    "anim-paused": ".marquee-track,.globe-grid{animation:none!important}",
    "L-marquee": ".marquee-track{will-change:transform}.globe-grid{will-change:transform}",
    "L-gallery": ".gallery-row{will-change:transform}",
    "L-words": ".word-reveal span{will-change:opacity}",
    "L-curve": ".footer-curve>div{will-change:transform}",
    "blend-off": ".hero-photo::after{mix-blend-mode:normal!important;opacity:.06!important}.hero-photo img{filter:none!important}",
    "combo": ".marquee-track,.globe-grid,.gallery-row,.footer-curve>div{will-change:transform}.hero-photo::after{mix-blend-mode:normal!important;opacity:.06!important}.hero-photo img{filter:none!important}",
    "no-cover-fx": ".evidence-cover::before{display:none!important}.evidence-cover{container-type:normal!important}",
}
# Variants that act through JS state instead of CSS.
PAUSED_JS = "document.documentElement.setAttribute('data-motion-paused','')"

SCROLL = """async () => {
  const dts = []; const loaf = [];
  const po = new PerformanceObserver(list => { for (const e of list.getEntries()) loaf.push({ d: e.duration, b: e.blockingDuration || 0 }); });
  try { po.observe({ type: 'long-animation-frame', buffered: false }); } catch (e) {}
  const total = document.documentElement.scrollHeight - innerHeight;
  const speed = 28;
  async function pass(dir) {
    let last = performance.now(); let guard = 0;
    await new Promise(resolve => {
      function step(t) {
        dts.push(t - last); last = t; guard++;
        const y = scrollY + dir * speed; window.scrollTo(0, y);
        if ((dir > 0 && y >= total) || (dir < 0 && y <= 0) || guard > 900) resolve(); else requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }
  await pass(1); await pass(-1);
  po.disconnect();
  return { dts: dts.slice(3), loaf, height: total };
}"""

NAMES = ["Paint", "PrePaint", "Layout", "UpdateLayoutTree", "FunctionCall", "UpdateLayer", "Layerize", "RasterTask",
         "ImageDecodeTask", "CommitLayerTree", "RunTask"]


def pct(values, p):
    ordered = sorted(values)
    return ordered[min(len(ordered) - 1, int(len(ordered) * p))]


def one_run(browser, variant):
    ctx = browser.new_context(viewport={"width": cfg["viewport"][0], "height": cfg["viewport"][1]},
                              is_mobile=cfg["mobile"], has_touch=cfg["mobile"])
    page = ctx.new_page()
    cdp = ctx.new_cdp_session(page)
    cdp.send("Emulation.setCPUThrottlingRate", {"rate": 4})
    if variant == "motion-paused":
        page.add_init_script(PAUSED_JS)
    css = CSS.get(variant, "")
    if css:
        page.add_init_script("document.addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent=%s;document.head.append(s)})" % json.dumps(css))
    page.goto(URL, wait_until="load")
    page.wait_for_timeout(4500)  # motion libraries load after load + idle
    browser.start_tracing(page=page, categories=["devtools.timeline", "disabled-by-default-devtools.timeline"], screenshots=False)
    result = page.evaluate(SCROLL)
    raw = browser.stop_tracing()
    ctx.close()
    events = json.loads(raw)
    events = events["traceEvents"] if isinstance(events, dict) else events
    sums = defaultdict(float)
    for event in events:
        if event.get("ph") == "X" and event.get("name") in NAMES:
            sums[event["name"]] += event.get("dur", 0) / 1000.0
    dts = result["dts"]
    return {
        "frames": len(dts), "mean": statistics.mean(dts), "p50": pct(dts, .5), "p95": pct(dts, .95), "p99": pct(dts, .99), "max": max(dts),
        "over25": sum(1 for d in dts if d > 25), "over50": sum(1 for d in dts if d > 50),
        "loaf_n": len(result["loaf"]), "loaf_block": sum(x["b"] for x in result["loaf"]),
        **{k: round(v) for k, v in sums.items()},
    }


rows = {}
with sync_playwright() as pw:
    browser = pw.chromium.launch()
    for variant in variants:
        results = [one_run(browser, variant) for _ in range(runs)]
        med = {k: round(statistics.median(r[k] for r in results), 1) for k in results[0]}
        rows[variant] = med
        keys = ["frames", "mean", "p95", "p99", "max", "over25", "over50", "loaf_n", "loaf_block", "Paint", "Layout", "UpdateLayoutTree", "FunctionCall", "RasterTask"]
        print(f"{profile:7s} {variant:14s} " + " ".join(f"{k}={med.get(k, 0)}" for k in keys), flush=True)
    browser.close()
Path(f"bench-{profile}-{'_'.join(variants)[:60]}.json").write_text(json.dumps(rows, indent=1), encoding="utf-8")
