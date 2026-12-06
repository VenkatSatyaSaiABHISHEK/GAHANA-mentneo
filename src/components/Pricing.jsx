import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Check } from "lucide-react";
import { PACKAGE_FEATURES, PRICING_CONTENT } from "../data/content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { OdometerPrice } from "./common/OdometerPrice";
import { Button } from "./ui/button";

function ScrollSegment({ feature, index, total, progress, reducedMotion }) {
  const start = (index / total) * 0.85;
  const end = ((index + 1) / total) * 0.85;
  const scaleX = useTransform(progress, [start, end], [0, 1]);
  const labelColor = useTransform(
    progress,
    [start, Math.min(1, start + 0.08)],
    ["#A3A3A3", "#000000"]
  );

  return (
    <div className="flex flex-col gap-2.5">
      <div className="relative h-[3px] w-full overflow-hidden rounded-full bg-neutral-200">
        {reducedMotion ? (
          <div className="h-full w-full bg-black" />
        ) : (
          <motion.div
            style={{ scaleX, transformOrigin: "left center" }}
            className="h-full w-full bg-black"
          />
        )}
      </div>
      <div className="flex items-center justify-between font-mono text-[11px] font-medium uppercase tracking-[0.12em]">
        {reducedMotion ? (
          <span className="text-black">{feature.segmentLabel}</span>
        ) : (
          <motion.span style={{ color: labelColor }}>
            {feature.segmentLabel}
          </motion.span>
        )}
        <span className="text-[10px] text-neutral-400">{feature.number}</span>
      </div>
    </div>
  );
}

export function Pricing({ onOpenQuote }) {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.82", "end 0.78"],
  });

  return (
    <section
      id="pricing"
      ref={sectionRef}
      className="border-t border-neutral-200 bg-white py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: Odometer Price & Action */}
          <div className="lg:col-span-6">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
              {PRICING_CONTENT.eyebrow}
            </p>
            <h2 className="text-section-display mt-3 font-display font-semibold text-black">
              {PRICING_CONTENT.heading}
            </h2>
            <p className="mt-2 text-base text-neutral-600">
              {PRICING_CONTENT.subtitle}
            </p>

            <div className="mt-10 border-t border-neutral-200 pt-8">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-neutral-500">
                {PRICING_CONTENT.totalLabel}
              </p>

              <div className="mt-4">
                <OdometerPrice
                  amount={PRICING_CONTENT.priceAmount}
                  className="text-5xl font-semibold tracking-[-0.03em] text-black sm:text-6xl lg:text-[4.25rem]"
                />
              </div>

              <p className="mt-4 text-sm text-neutral-500">
                {PRICING_CONTENT.gstNote}
              </p>

              <div className="mt-8">
                <Button size="lg" onClick={onOpenQuote}>
                  {PRICING_CONTENT.ctaLabel}
                </Button>
              </div>
            </div>
          </div>

          {/* Right: Six Included Features Sliding In One by One */}
          <div className="lg:col-span-6">
            <p className="mb-4 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-neutral-500">
              {PRICING_CONTENT.cardTitle}
            </p>
            <ul className="divide-y divide-neutral-200 border-y border-neutral-200">
              {PACKAGE_FEATURES.map((feature, index) => (
                <motion.li
                  key={feature.id}
                  initial={reducedMotion ? false : { opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.55,
                    delay: reducedMotion ? 0 : index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex items-center justify-between gap-4 py-4"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-neutral-300">
                      <Check className="h-3 w-3 text-black" />
                    </span>
                    <div>
                      <p className="font-display text-sm font-semibold text-black sm:text-base">
                        <span className="mr-1.5 font-mono text-xs text-neutral-500">
                          {feature.number}.
                        </span>
                        {feature.shortTitle}
                      </p>
                      <p className="text-xs text-neutral-500 sm:text-sm">
                        {feature.shortSpec}
                      </p>
                    </div>
                  </div>
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70"
                    aria-hidden="true"
                  />
                </motion.li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom 6-Segment Scroll-Linked Package Bar */}
        <div className="mt-16 border-t border-neutral-200 pt-10 sm:mt-20">
          <div className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 lg:grid-cols-6">
            {PACKAGE_FEATURES.map((feature, index) => (
              <ScrollSegment
                key={feature.id}
                feature={feature}
                index={index}
                total={PACKAGE_FEATURES.length}
                progress={scrollYProgress}
                reducedMotion={reducedMotion}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
