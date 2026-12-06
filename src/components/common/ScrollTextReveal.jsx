import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

function RevealWord({ word, progress, range }) {
  const color = useTransform(progress, range, ["#D4D4D8", "#000000"]);
  return (
    <motion.span style={{ color }} className="inline-block mr-[0.28em]">
      {word}
    </motion.span>
  );
}

/**
 * Transitions each word of a large editorial paragraph from light grey to pure black
 * proportionally as the user scrolls past the paragraph (pure color transition,
 * zero spatial motion so it remains safe under prefers-reduced-motion).
 */
export function ScrollTextReveal({ text, className = "" }) {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.45"],
  });

  const words = text.split(" ");

  return (
    <p ref={containerRef} className={className} aria-label={text}>
      {words.map((word, index) => {
        const start = index / words.length;
        const end = Math.min(1, start + 1.35 / words.length);
        return (
          <RevealWord
            key={`${word}-${index}`}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
          />
        );
      })}
    </p>
  );
}
