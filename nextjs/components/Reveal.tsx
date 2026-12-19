"use client";

import { createElement, useEffect, useRef, useState, type ReactNode } from "react";

/** Eleman ekrana girdiğinde bir kez true olur (kaydırınca belirme animasyonu için). */
export function useReveal<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}

type RevealProps = {
  as?: "div" | "article" | "li";
  className?: string;
  children: ReactNode;
};

/** Sunucu bileşenlerinin içinde kullanılabilen, "reveal" animasyonlu sarmalayıcı. */
export default function Reveal({ as = "div", className = "", children }: RevealProps) {
  const { ref, visible } = useReveal<HTMLElement>();
  const classes = `${className} reveal${visible ? " visible" : ""}`.trim();

  return createElement(as, { ref, className: classes }, children);
}
