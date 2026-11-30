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
    let firstFrame = 0;
    const checkHeader = () => root.toggleAttribute("data-scrolled", window.scrollY > 105);
    checkHeader();
    window.addEventListener("scroll", checkHeader, { passive: true });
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
      gsap.ticker.add(update);
      lenis.on("scroll", ScrollTrigger.update);
      const marquee = document.querySelector<HTMLElement>(".marquee-track");
      const rolling = marquee?.getAnimations()[0];
      let direction = 1;
      let settle: ReturnType<typeof setTimeout> | undefined;
      const ctx = gsap.context(() => {
        if (rolling) {
          ScrollTrigger.create({ start: 0, end: "max", onUpdate: self => {
            direction = self.direction;
            rolling.updatePlaybackRate(direction * (1 + Math.min(2.7, Math.abs(self.getVelocity()) / 1100)));
            clearTimeout(settle);
            settle = setTimeout(() => rolling.updatePlaybackRate(direction), 130);
          } });
        }
        const words = gsap.utils.toArray<HTMLElement>(".word-reveal span");
        if (words.length) gsap.fromTo(words, { opacity: .36 }, { opacity: 1, stagger: .08,
          ease: "none", scrollTrigger: { trigger: ".intro-section", start: "top 90%", end: "center 52%", scrub: .3 } });
        document.querySelectorAll<HTMLElement>(".gallery-row").forEach((row, i) => {
          gsap.fromTo(row, { xPercent: i ? -10 : -2 }, { xPercent: i ? -2 : -10,
            ease: "none", scrollTrigger: { trigger: ".gallery", start: "top bottom", end: "bottom top", scrub: .45 } });
        });
        const curve = document.querySelector(".footer-curve>div");
        if (curve) gsap.to(curve, { scaleY: .04, ease: "none", scrollTrigger:{
          trigger: ".footer-curve", start:"top 82%",end:"bottom 24%",scrub:true } });
      });
      const magnets: (() => void)[] = [];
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
      dispose = () => {
        clearTimeout(settle);
        rolling?.updatePlaybackRate(1);
        magnets.forEach(remove=>remove());
        ctx.revert();
        gsap.ticker.remove(update);
        lenis.destroy();
      };
    }
    const restart = () => { void configure().catch(error => console.warn("Portfolio motion", error instanceof Error ? error.name : "unavailable")); };
    firstFrame = requestAnimationFrame(() => { firstFrame = requestAnimationFrame(restart); });
    reduced.addEventListener("change",restart);
    window.addEventListener("portfolio-motion-change",restart);
    return () => {
      cancelled=true;
      cancelAnimationFrame(firstFrame);
      dispose?.();
      reduced.removeEventListener("change",restart);
      window.removeEventListener("portfolio-motion-change",restart);
      window.removeEventListener("scroll",checkHeader);
      root.removeAttribute("data-scrolled");
      root.removeAttribute("data-motion-paused");
    };
  },[]);
  return null;
}
