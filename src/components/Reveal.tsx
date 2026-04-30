"use client";

import { useEffect, useRef, useState, type ElementType } from "react";
import { cx } from "@/lib/cx";

/**
 * Reveal — fade + ligero translate al entrar en viewport.
 *
 * Anima una sola vez. El soporte para `prefers-reduced-motion` se resuelve
 * en CSS (ver `globals.css` → `[data-reveal]`).
 *
 * Filosofía OMA: el movimiento es restringido, intencional, no decorativo.
 * No usar para elementos pequeños o que ya estén en viewport en la primera
 * vista — usar para piezas que merecen ser "presentadas" al lector.
 */
export function Reveal({
  children,
  as: Tag = "div",
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  as?: ElementType;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      data-reveal={revealed ? "in" : "out"}
      className={cx(
        "transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.2,0.6,0.2,1)]",
        className,
      )}
      style={{
        opacity: revealed ? 1 : 0,
        transform: revealed ? "translateY(0)" : "translateY(8px)",
        transitionDelay: `${delay}ms`,
        willChange: "opacity, transform",
      }}
    >
      {children}
    </Tag>
  );
}
