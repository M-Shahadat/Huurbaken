"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const SELECTOR = ".reveal, .reveal-far, .reveal-left, .reveal-right, .reveal-pop, .reveal-wipe, .reveal-strip, .beacon-in";

/**
 * Plays each section's entrance animation once, when it scrolls into view.
 * Elements already on screen when a page opens are left alone, so nothing flashes.
 * Without JavaScript, or with "reduce motion" switched on, everything is simply shown.
 */
export function RevealOnScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;
    let observer: IntersectionObserver | undefined;
    const start = () => {

    const els = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR)).filter((el) => !el.closest("[aria-busy=true]"));
    const vh = window.innerHeight;

    // Elements whose hidden state has no visible area (clipped headings, squares scaled to 0)
    // can't be observed themselves, so we watch their parent instead.
    const watchers = new Map<Element, HTMLElement[]>();
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          for (const el of watchers.get(entry.target) ?? []) el.classList.remove("rv-hide");
          watchers.delete(entry.target);
          observer?.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0 },
    );

    // Measure everything first, then change classes, so the browser lays out the page only once.
    const rects = els.map((el) => el.getBoundingClientRect());
    for (const [i, el] of els.entries()) {
      const r = rects[i];
      if (r.top < vh * 0.9 && r.bottom > 0) continue; // already visible: don't hide it
      const parent = el.parentElement;
      if (parent?.classList.contains("stagger")) {
        const i = Array.prototype.indexOf.call(parent.children, el);
        el.style.setProperty("--rv-delay", `${Math.min(i, 5) * 90}ms`);
      }
      const target = el.matches(".reveal-wipe, .beacon-in") && parent ? parent : el;
      el.classList.add("rv-hide");
      const list = watchers.get(target);
      if (list) list.push(el);
      else {
        watchers.set(target, [el]);
        observer.observe(target);
      }
    }
    };
    // Run after the page has painted, off the critical path.
    const frame = requestAnimationFrame(() => requestAnimationFrame(start));
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [pathname]);

  return null;
}
