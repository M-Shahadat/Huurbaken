"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * After navigating to a link like /nl/#faq from another page, scroll to the section
 * once it is actually on screen. Next.js tries this itself, but when the page shows a
 * loading skeleton first, the section isn't there yet and you end up at the top.
 */
export function ScrollToHash() {
  const pathname = usePathname();

  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    let frame = 0;
    let tries = 0;
    const find = () => {
      const el = document.getElementById(id);
      if (el && !el.closest("[aria-busy=true]")) {
        el.scrollIntoView({ block: "start" });
        return;
      }
      if (tries++ < 180) frame = requestAnimationFrame(find); // give up after ~3 seconds
    };
    frame = requestAnimationFrame(find);
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
}
