"use client";
import { useEffect } from "react";

export function MotionEffects() {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const fine = matchMedia("(hover:hover) and (pointer:fine)");
    let cancelled = false;
    let dispose: (() => void) | undefined;
    let generation = 0;
    let idle = 0;
    const checkHeader = () => root.toggleAttribute("data-scrolled", window.scrollY > 105);
    checkHeader();
    window.addEventListener("scroll", checkHeader, { passive: true });
    // The name marquee and the globe only animate while the hero is on screen.
    const hero = document.querySelector<HTMLElement>(".hero");
    const heroWatch = hero && "IntersectionObserver" in window
      ? new IntersectionObserver(([entry]) => root.toggleAttribute("data-hero-hidden", !entry.isIntersecting))
      : undefined;
    if (hero) heroWatch?.observe(hero);
    async function configure() {
      const ticket = ++generation;
      dispose?.();
      dispose = undefined;
      if (reduced.matches || root.hasAttribute("data-motion-paused")) return;
      const [{ gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
        import("gsap"), import("gsap/ScrollTrigger"), import("lenis"),
      ]);
      if (cancelled || ticket !== generation) return;
      gsap.registerPlugin(ScrollTrigger);
      const lenis = new Lenis({ autoRaf: false, smoothWheel: true, syncTouch: false, anchors: true,
        prevent: node => node.closest("dialog") !== null });
      const update = (seconds: number) => { if (!document.hidden) lenis.raf(seconds * 1000); };
      // The Lenis loop only runs while the visitor is scrolling: it sleeps after 1.2 s without input and wakes on the next one,
      // so an idle page does no per-frame work.
      let awake = false;
      let sleepTimer: ReturnType<typeof setTimeout> | undefined;
      const rest = () => {
        if (lenis.isScrolling) { sleepTimer = setTimeout(rest, 400); return; }
        gsap.ticker.remove(update);
        awake = false;
      };
      const wake = () => {
        if (!awake) {
          awake = true;
          lenis.raf(gsap.ticker.time * 1000); // reset Lenis's clock so the first frame after a pause is not one huge step
          gsap.ticker.add(update);
        }
        clearTimeout(sleepTimer);
        sleepTimer = setTimeout(rest, 1200);
      };
      const inputs = ["wheel", "touchstart", "keydown", "scroll"] as const;
      inputs.forEach(name => window.addEventListener(name, wake, { passive: true }));
      wake();
      lenis.on("scroll", ScrollTrigger.update);
      root.setAttribute("data-motion-on", "");
      const marquee = document.querySelector<HTMLElement>(".marquee-track");
      const rolling = marquee?.getAnimations()[0];
      let direction = 1;
      let rate = 1;
      let settle: ReturnType<typeof setTimeout> | undefined;
      // Changing the playback rate re-syncs the compositor animation, so only do it when the speed really changes.
      const setRate = (next: number, force = false) => {
        if (!rolling || (!force && Math.abs(next - rate) < .15)) return;
        rate = next;
        rolling.updatePlaybackRate(next);
      };
      const magnets: (() => void)[] = [];
      const ctx = gsap.context(() => {});
      dispose = () => {
        clearTimeout(settle);
        clearTimeout(sleepTimer);
        inputs.forEach(name => window.removeEventListener(name, wake));
        rolling?.updatePlaybackRate(1);
        magnets.forEach(remove=>remove());
        ctx.revert();
        gsap.ticker.remove(update);
        lenis.destroy();
        root.removeAttribute("data-motion-on");
      };
      // Each step runs in its own task so setup never becomes one long main-thread block.
      const steps: (() => void)[] = [
        () => {
          if (rolling) ScrollTrigger.create({ start: 0, end: "max", onUpdate: self => {
            direction = self.direction;
            setRate(direction * (1 + Math.min(2.7, Math.abs(self.getVelocity()) / 1100)));
            clearTimeout(settle);
            settle = setTimeout(() => setRate(direction, true), 130);
          } });
        },
        () => {
          const words = gsap.utils.toArray<HTMLElement>(".word-reveal span");
          if (words.length) gsap.fromTo(words, { opacity: .5 }, { opacity: 1, stagger: .08,
            ease: "none", scrollTrigger: { trigger: ".intro-section", start: "top 90%", end: "center 52%", scrub: .3 } });
        },
        () => document.querySelectorAll<HTMLElement>(".gallery-row").forEach((row, i) => {
          gsap.fromTo(row, { xPercent: i ? -10 : -2 }, { xPercent: i ? -2 : -10,
            ease: "none", scrollTrigger: { trigger: ".gallery", start: "top bottom", end: "bottom top", scrub: .45 } });
        }),
        () => {
          // Section entrances: once per visit, 8-20 px and opacity only, group done within ~600 ms.
          // Only elements still below the fold are hidden, so nothing visible on arrival waits for an animation.
          const reveal = document.hidden ? [] : gsap.utils.toArray<HTMLElement>("[data-reveal]")
            .filter(node => node.getBoundingClientRect().top > window.innerHeight);
          if (reveal.length) {
            gsap.set(reveal, { opacity: 0, y: 16 });
            ScrollTrigger.batch(reveal, { once: true, start: "top 92%", onEnter: batch =>
              gsap.to(batch, { opacity: 1, y: 0, duration: .4, ease: "power2.out", stagger: .05, overwrite: true }) });
          }
        },
        () => {
          const curve = document.querySelector(".footer-curve>div");
          if (curve) gsap.to(curve, { scaleY: .04, ease: "none", scrollTrigger:{
            trigger: ".footer-curve", start:"top 82%",end:"bottom 24%",scrub:true } });
        },
      ];
      for (const step of steps) {
        await new Promise<void>(resolve => setTimeout(resolve, 0));
        if (cancelled || ticket !== generation) return;
        ctx.add(step);
      }
      if (fine.matches) document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach(node => {
        const x = gsap.quickTo(node, "x", {duration:.32,ease:"power3.out"});
        const y = gsap.quickTo(node, "y", {duration:.32,ease:"power3.out"});
        const move = (event: PointerEvent) => {
          const box = node.getBoundingClientRect();
          x((event.clientX - box.left - box.width/2)*.15);
          y((event.clientY - box.top - box.height/2)*.15);
        };
        const reset = () => {x(0);y(0);};
        node.addEventListener("pointermove",move);
        node.addEventListener("pointerleave",reset);
        magnets.push(()=>{
          node.removeEventListener("pointermove",move);node.removeEventListener("pointerleave",reset);
          x.tween.kill();y.tween.kill();gsap.set(node,{clearProps:"transform"});
        });
      });
    }
    const restart = () => { void configure().catch(error => console.warn("Portfolio motion", error instanceof Error ? error.name : "unavailable")); };
    // Motion libraries load after the page has loaded and the main thread is idle, off the LCP path.
    const schedule = () => { idle = window.requestIdleCallback ? window.requestIdleCallback(restart, { timeout: 2000 }) : window.setTimeout(restart, 300); };
    if (document.readyState === "complete") schedule(); else window.addEventListener("load", schedule, { once: true });
    reduced.addEventListener("change",restart);
    window.addEventListener("portfolio-motion-change",restart);
    return () => {
      cancelled=true;
      window.removeEventListener("load", schedule);
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle); else window.clearTimeout(idle);
      dispose?.();
      reduced.removeEventListener("change",restart);
      window.removeEventListener("portfolio-motion-change",restart);
      window.removeEventListener("scroll",checkHeader);
      heroWatch?.disconnect();
      root.removeAttribute("data-hero-hidden");
      root.removeAttribute("data-motion-on");
      root.removeAttribute("data-scrolled");
      root.removeAttribute("data-motion-paused");
    };
  },[]);
  return null;
}
