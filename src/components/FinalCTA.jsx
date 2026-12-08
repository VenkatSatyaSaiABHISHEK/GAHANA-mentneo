import { motion } from "framer-motion";
import { FINAL_CTA_CONTENT } from "../data/content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { Button } from "./ui/button";

export function FinalCTA({ onOpenQuote }) {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="final-cta"
      className="border-t border-neutral-200 bg-obsidian py-24 text-white sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="max-w-5xl">
          <h2 className="text-closing-display font-display font-medium text-white">
            {FINAL_CTA_CONTENT.lines.map((line, index) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  initial={reducedMotion ? false : { y: "100%", opacity: 0 }}
                  whileInView={{ y: "0%", opacity: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{
                    duration: 0.65,
                    delay: index * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block"
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h2>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{
              duration: 0.55,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-9 flex flex-col items-start gap-5 sm:flex-row sm:items-center"
          >
            <Button size="lg" variant="inverse" onClick={onOpenQuote}>
              {FINAL_CTA_CONTENT.ctaLabel}
            </Button>
            <p className="font-mono text-xs tabular-nums tracking-[0.02em] text-neutral-400">
              {FINAL_CTA_CONTENT.subtext}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
