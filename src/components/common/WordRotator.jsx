import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotion } from "../../hooks/useReducedMotion";

/**
 * Cycles through an array of phrases on an interval with a calm fade, slide,
 * and subtle blur transition. Keeps stable multi-line height on mobile.
 */
export function WordRotator({
  phrases,
  intervalMs = 2000,
  className = "",
}) {
  const [index, setIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!phrases || phrases.length <= 1) return undefined;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % phrases.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [phrases, intervalMs]);

  const currentPhrase = phrases?.[index] ?? "";

  return (
    <span
      className={`relative block min-h-[2.6em] sm:min-h-[1.35em] ${className}`}
      aria-live="polite"
    >
      <AnimatePresence mode="wait">
        <motion.span
          key={currentPhrase}
          initial={
            reducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 8, filter: "blur(4px)" }
          }
          animate={
            reducedMotion
              ? { opacity: 1 }
              : { opacity: 1, y: 0, filter: "blur(0px)" }
          }
          exit={
            reducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: -6, filter: "blur(4px)" }
          }
          transition={{
            duration: reducedMotion ? 0.2 : 0.3,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="block"
        >
          {currentPhrase}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
