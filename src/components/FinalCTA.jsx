import { motion } from "framer-motion";
import { FINAL_CTA_CONTENT } from "../data/content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { Button } from "./ui/button";

export function FinalCTA({ onOpenQuote }) {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="final-cta"
      className="border-t border-neutral-200 bg-white py-28 sm:py-36 lg:py-40"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="max-w-5xl">
          <h2 className="text-closing-display font-display font-semibold text-black">
            {FINAL_CTA_CONTENT.lines.map((line, index) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  initial={reducedMotion ? false : { y: "100%", opacity: 0 }}
                  whileInView={{ y: "0%", opacity: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{
                    duration: 0.75,
                    delay: index * 0.14,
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
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{
              duration: 0.65,
              delay: 0.28,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center"
          >
            <Button size="lg" onClick={onOpenQuote}>
              {FINAL_CTA_CONTENT.ctaLabel}
            </Button>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-neutral-500">
              {FINAL_CTA_CONTENT.subtext}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
