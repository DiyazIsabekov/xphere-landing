"use client";

import { useEffect } from "react";

export function ScrollReveals() {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined" || typeof Element.prototype.animate !== "function") return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const targets = document.querySelectorAll<HTMLElement>("[data-scroll-reveal]");
    const active = new Map<HTMLElement, Animation>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const element = entry.target as HTMLElement;
        if (!entry.isIntersecting) continue;
        observer.unobserve(element);

        if (motion.matches || element.contains(document.activeElement)) continue;
        const animation = element.animate(
          [{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "translateY(0)" }],
          { duration: 560, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
        );
        active.set(element, animation);
        animation.onfinish = () => active.delete(element);
      }
    });

    for (const target of targets) {
      if (target.getBoundingClientRect().top >= window.innerHeight) observer.observe(target);
    }

    function cancelReveals() {
      if (!motion.matches) return;
      for (const animation of active.values()) animation.cancel();
      active.clear();
    }

    function revealFocusedContent(event: FocusEvent) {
      if (!(event.target instanceof HTMLElement)) return;
      const target = event.target.closest<HTMLElement>("[data-scroll-reveal]");
      if (!target) return;
      observer.unobserve(target);
      active.get(target)?.cancel();
      active.delete(target);
    }

    motion.addEventListener("change", cancelReveals);
    document.addEventListener("focusin", revealFocusedContent);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", cancelReveals);
      document.removeEventListener("focusin", revealFocusedContent);
      for (const animation of active.values()) animation.cancel();
    };
  }, []);

  return null;
}
