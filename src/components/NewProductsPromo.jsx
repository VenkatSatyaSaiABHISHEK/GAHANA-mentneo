import { motion } from "framer-motion";
import { NEW_PRODUCTS_CONTENT } from "../data/content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { SaraGlobe } from "./common/SaraGlobe";
import { Button } from "./ui/button";

/**
 * Calm editorial product launch promotion for Mentneo's upcoming flagship additions:
 * - Gahana Smart Wall Panel (touch console)
 * - SARA AI Voice Assistant (with monochrome rotating 3D dotted globe)
 */
export function NewProductsPromo({ onOpenQuote }) {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="new-products"
      className="border-t border-neutral-200 bg-white py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
            {NEW_PRODUCTS_CONTENT.eyebrow}
          </p>
          <h2 className="text-section-display mt-3 font-display font-semibold text-black">
            {NEW_PRODUCTS_CONTENT.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-neutral-600 sm:text-lg">
            {NEW_PRODUCTS_CONTENT.subheading}
          </p>
        </div>

        {/* Two Architectural Product Spotlights Separated by Clean Hairlines (No Cluttered Boxes) */}
        <div className="mt-16 divide-y divide-neutral-200 border-y border-neutral-200">
          {/* 01. GAHANA SMART TOUCH PANEL */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 items-center gap-10 py-14 lg:grid-cols-12 lg:gap-16 lg:py-20"
          >
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-neutral-500">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                <span>{NEW_PRODUCTS_CONTENT.smartPanel.tag}</span>
              </div>
              <h3 className="mt-4 font-display text-3xl font-semibold tracking-[-0.025em] text-black sm:text-4xl">
                {NEW_PRODUCTS_CONTENT.smartPanel.title}
              </h3>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-600 sm:text-lg">
                {NEW_PRODUCTS_CONTENT.smartPanel.description}
              </p>
              <ul className="mt-6 space-y-2.5 text-sm font-medium text-black">
                {NEW_PRODUCTS_CONTENT.smartPanel.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="h-px w-4 bg-neutral-400" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Minimal Architectural Touch Console Silhouette */}
            <div className="lg:col-span-6">
              <div className="mx-auto max-w-md">
                <div className="aspect-[16/10] w-full rounded-2xl border-[2.5px] border-black bg-[#0B0B0D] p-6 text-white shadow-[0_30px_70px_-24px_rgba(0,0,0,0.2)] flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400">
                      Mentneo · Smart Touch Panel
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  </div>
                  <div>
                    <p className="font-display text-2xl font-medium tracking-tight text-white sm:text-3xl">
                      Wall-Mount Touch Control
                    </p>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-400">
                      Lights · Fans · Door · Camera
                    </p>
                  </div>
                  <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] uppercase tracking-widest text-neutral-400">
                    <span>Flush Glass Bezel</span>
                    <span className="text-white">New Release</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 02. SARA AI VOICE ASSISTANT WITH ROTATING DOTTED GLOBE */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 items-center gap-10 py-14 lg:grid-cols-12 lg:gap-16 lg:py-20"
          >
            <div className="order-2 flex flex-col items-center justify-center lg:order-1 lg:col-span-6">
              <SaraGlobe active className="scale-110 sm:scale-125" />
              <p className="mt-6 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-neutral-500">
                SARA · AI Voice Intelligence
              </p>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-6">
              <div className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-neutral-500">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                <span>{NEW_PRODUCTS_CONTENT.sara.tag}</span>
              </div>
              <h3 className="mt-4 font-display text-3xl font-semibold tracking-[-0.025em] text-black sm:text-4xl">
                {NEW_PRODUCTS_CONTENT.sara.title}
              </h3>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-600 sm:text-lg">
                {NEW_PRODUCTS_CONTENT.sara.description}
              </p>
              <ul className="mt-6 space-y-2.5 text-sm font-medium text-black">
                {NEW_PRODUCTS_CONTENT.sara.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="h-px w-4 bg-neutral-400" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Button
                  variant="outline"
                  onClick={() =>
                    onOpenQuote("3BHK", "Interested in Smart Touch Panel & Sara AI")
                  }
                >
                  {NEW_PRODUCTS_CONTENT.ctaLabel}
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
