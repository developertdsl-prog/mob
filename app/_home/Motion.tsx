"use client";

import { useEffect } from "react";

/**
 * All scroll-driven motion for the main page. The server renders everything visible; this switches
 * motion on, so search engines, no-JS visitors and reduced-motion users get the plain page.
 *
 * data-reveal    fades / wipes in once, when it scrolls into view (delay with --d)
 * data-count     counts up to its value when its data-reveal parent appears
 * data-parallax  moves slower than its parent section
 * data-pin       tall section with a sticky inside; steps its data-pin-item children
 */
export function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const all = (q: string) => [...document.querySelectorAll<HTMLElement>(q)];
    const parallax = calm ? [] : all("[data-parallax]");
    const pin = calm ? null : document.querySelector<HTMLElement>("[data-pin]");
    const pinItems = calm ? [] : all("[data-pin-item]");

    if (!calm) {
      root.dataset.motion = "on";
      // The pinned section makes the page taller, so re-aim at any #section in the address.
      if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
    }

    const count = (el: HTMLElement) => {
      const end = Number(el.dataset.count);
      const text = el.textContent || "";
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / 1300);
        el.textContent = t < 1 ? text.replace(String(end), String(Math.round(end * (1 - (1 - t) ** 4)))) : text;
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          io.unobserve(el);
          el.dataset.shown = "";
          // Reveals can nest; each number belongs to its nearest one, so it only ever counts once.
          el.querySelectorAll<HTMLElement>("[data-count]").forEach((n) => { if (n.closest("[data-reveal]") === el) count(n); });
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    if (!calm) all("[data-reveal]").forEach((el) => io.observe(el));

    let frame = 0;
    let lastY = scrollY;
    const update = () => {
      frame = 0;
      const vh = innerHeight;
      root.toggleAttribute("data-scrolled", scrollY > 40);
      if (Math.abs(scrollY - lastY) > 6) {
        root.toggleAttribute("data-bar-hidden", scrollY > lastY && scrollY > vh * 0.8);
        lastY = scrollY;
      }
      for (const el of parallax) {
        const r = el.parentElement!.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) continue;
        const p = (r.top + r.height / 2 - vh / 2) / ((vh + r.height) / 2);
        el.style.transform = `translate3d(0, ${(-p * r.height * 0.11).toFixed(1)}px, 0)`;
      }
      if (pin) {
        const r = pin.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh)));
        pin.style.setProperty("--p", p.toFixed(4));
        const n = pinItems.length;
        pinItems.forEach((el, i) => {
          el.toggleAttribute("data-active", Math.min(n - 1, Math.floor(p * n)) === i);
          el.style.setProperty("--fill", String(Math.min(1, Math.max(0, p * n - i))));
        });
      }
    };
    const onScroll = () => { frame ||= requestAnimationFrame(update); };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      delete root.dataset.motion;
      root.removeAttribute("data-scrolled");
      root.removeAttribute("data-bar-hidden");
    };
  }, []);
  return null;
}
