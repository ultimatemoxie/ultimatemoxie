"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const [visible, setVisible] = useState(Boolean(reduced));

  useEffect(() => {
    if (reduced || inView) {
      setVisible(true);
      return;
    }

    const checkPosition = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      // Reveal immediately if the element is inside or already scrolled past the viewport (e.g. anchor jumps).
      if (rect.top <= window.innerHeight * 1.05) {
        setVisible(true);
      }
    };

    checkPosition();
    window.addEventListener("scroll", checkPosition, { passive: true });
    window.addEventListener("hashchange", checkPosition);
    const safetyTimer = window.setTimeout(checkPosition, 600);

    return () => {
      window.removeEventListener("scroll", checkPosition);
      window.removeEventListener("hashchange", checkPosition);
      window.clearTimeout(safetyTimer);
    };
  }, [inView, reduced]);

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      animate={reduced || visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
