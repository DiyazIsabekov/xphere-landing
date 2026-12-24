"use client";

import { useEffect, useState } from "react";

export function useInView<T extends Element>({ rootMargin = "0px" }: Pick<IntersectionObserverInit, "rootMargin"> = {}) {
  const [element, setElement] = useState<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!element || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin });
    observer.observe(element);
    return () => observer.disconnect();
  }, [element, rootMargin]);

  return [setElement, inView] as const;
}
