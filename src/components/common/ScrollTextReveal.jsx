import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

function RevealWord({ word, progress, range }) {
  // Smooth legible grey -> black progression on both mobile and desktop
  const color = useTransform(progress, range, ["#A3A3A3", "#000000"]);
  return (
    <motion.span style={{ color }} className="inline-block mr-[0.26em]">
      {word}
    </motion.span>
  );
}

/**
 * Transitions each word of an editorial paragraph from readable grey to pure black
 * proportionally as the user scrolls past (reverses cleanly when scrolling back up).
 */
export function ScrollTextReveal({ text, className = "" }) {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.92", "end 0.56"],
  });

  const words = text.split(" ");

  return (
    <p ref={containerRef} className={className} aria-label={text}>
      {words.map((word, index) => {
        const start = (index / words.length) * 0.85;
        const end = Math.min(1, start + 1.4 / words.length);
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
