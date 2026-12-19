"use client";

import { useEffect, useRef, useState } from "react";

/** Ekrana girince 0'dan hedef sayıya yumuşakça sayan istatistik. */
export default function Counter({ target, duration = 1600 }: { target: number; duration?: number }) {
  const ref = useRef<HTMLElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        setValue(Math.round(target * (1 - Math.pow(1 - progress, 3)))); // easeOutCubic
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target, duration]);

  return <strong ref={ref}>{value.toLocaleString("tr-TR")}</strong>;
}
