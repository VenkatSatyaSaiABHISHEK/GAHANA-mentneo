import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PACKAGE_FEATURES, WHATS_INCLUDED_CONTENT } from "../data/content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { scrollToSection } from "../hooks/useLenis";
import { SmartHouseScene } from "./common/SmartHouseScene";

gsap.registerPlugin(ScrollTrigger);

export function WhatsIncluded() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef(null);
  const itemRefs = useRef([]);
  const reducedMotion = useReducedMotion();

  // Preload all 6 feature illustrations so sticky crossfades are instant
  useEffect(() => {
    PACKAGE_FEATURES.forEach((feature) => {
      const img = new window.Image();
      img.src = feature.image.src;
    });
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      itemRefs.current.forEach((el, index) => {
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 45%",
          onEnter: () => setActiveIndex(index),
          onEnterBack: () => setActiveIndex(index),
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activeFeature = PACKAGE_FEATURES[activeIndex] ?? PACKAGE_FEATURES[0];

  const handleDotClick = (featureId) => {
    scrollToSection(`#feature-chapter-${featureId}`);
  };

  return (
    <section
      id="package"
      ref={sectionRef}
      className="border-t border-neutral-200 bg-white py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Column with Soft Shifting Gradient & 6-Dot Progress Rail */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <div className="flex items-stretch gap-4 sm:gap-5">
                {/* Vertical 6-Dot Progress Indicator (01-06) */}
                <nav
                  aria-label="Included features progress"
                  className="hidden sm:flex flex-col items-center justify-center gap-3 py-4"
                >
                  {PACKAGE_FEATURES.map((feature, index) => {
                    const isActive = index === activeIndex;
                    return (
                      <button
                        key={feature.id}
                        type="button"
                        onClick={() => handleDotClick(feature.id)}
                        aria-label={`Jump to ${feature.number} ${feature.shortTitle}`}
                        aria-current={isActive ? "step" : undefined}
                        className="group flex flex-col items-center gap-1 focus:outline-none"
                      >
                        <span
                          className={`block rounded-full transition-all duration-300 ${
                            isActive
                              ? "h-3 w-3 bg-accent ring-4 ring-accent/15"
                              : "h-2 w-2 bg-neutral-300 group-hover:bg-neutral-500"
                          }`}
                        />
                        <span
                          className={`font-mono text-[10px] font-medium tracking-wider transition-colors duration-300 ${
                            isActive ? "text-black" : "text-neutral-400"
                          }`}
                        >
                          {feature.number}
                        </span>
                      </button>
                    );
                  })}
                </nav>

                {/* Fixed Gradient Stage */}
                <div className="relative flex-1 overflow-hidden rounded-3xl border border-neutral-200/80 p-6 sm:p-8 lg:min-h-[76vh] lg:flex lg:flex-col lg:justify-between">
                  {/* Stacked crossfading soft gradient layers */}
                  {PACKAGE_FEATURES.map((feature, index) => (
                    <div
                      key={feature.id}
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 bg-gradient-to-b ${feature.gradientClass} transition-opacity duration-700 ease-out ${
                        index === activeIndex ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  ))}

                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
                        {WHATS_INCLUDED_CONTENT.eyebrow}
                      </p>
                      <span className="font-mono text-xs font-semibold tracking-[0.16em] text-black sm:hidden">
                        {activeFeature.number} / 0{PACKAGE_FEATURES.length}
                      </span>
                    </div>

                    <h2 className="text-section-display mt-3 font-display font-semibold text-black">
                      {WHATS_INCLUDED_CONTENT.heading}
                    </h2>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-600 sm:text-base">
                      {WHATS_INCLUDED_CONTENT.subheading}
                    </p>
                  </div>

                  {/* Desktop Crossfading Illustration + Scroll-linked House Zone Map */}
                  <div className="relative z-10 mt-8 hidden lg:block">
                    <div className="mb-3 flex items-center justify-between border-b border-black/10 pb-2 font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-neutral-500">
                      <span>
                        {activeFeature.number} / 0{PACKAGE_FEATURES.length}
                      </span>
                      <span className="text-black">
                        {activeFeature.shortTitle}
                      </span>
                    </div>

                    <div className="relative flex h-[240px] w-full items-center justify-center overflow-hidden">
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={activeFeature.id}
                          src={activeFeature.image.src}
                          alt={activeFeature.image.alt}
                          decoding="async"
                          initial={
                            reducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, y: 10 }
                          }
                          animate={{ opacity: 1, y: 0 }}
                          exit={
                            reducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, y: -10 }
                          }
                          transition={{
                            duration: 0.32,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="max-h-[225px] w-auto object-contain select-none"
                        />
                      </AnimatePresence>
                    </div>

                    {/* Synchronized Cutaway House Zone Minimap */}
                    <div className="mt-4 flex items-center justify-between gap-4 border-t border-black/10 pt-3">
                      <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-neutral-500">
                        Active house zone:{" "}
                        <strong className="text-black">
                          {activeFeature.segmentLabel}
                        </strong>
                      </span>
                      <div className="w-24 shrink-0">
                        <SmartHouseScene
                          compact
                          activeZone={activeFeature.houseZone}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Scrolling Feature Chapters (Desktop: active=black/inactive=grey; Mobile: always readable black) */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-neutral-200">
              {PACKAGE_FEATURES.map((feature, index) => {
                const isActive = index === activeIndex;
                return (
                  <article
                    key={feature.id}
                    id={`feature-chapter-${feature.id}`}
                    ref={(el) => {
                      itemRefs.current[index] = el;
                    }}
                    className="py-10 first:pt-0 lg:py-24 lg:first:pt-4 transition-colors duration-500"
                  >
                    <div className="flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.2em]">
                      <span
                        className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                          isActive ? "bg-accent" : "bg-accent lg:bg-neutral-300"
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        className={`transition-colors duration-300 ${
                          isActive
                            ? "text-black"
                            : "text-black lg:text-neutral-300"
                        }`}
                      >
                        {feature.number}
                      </span>
                    </div>

                    <h3
                      className={`mt-4 font-display text-2xl font-semibold tracking-[-0.02em] sm:text-3xl transition-colors duration-300 ${
                        isActive
                          ? "text-black"
                          : "text-black lg:text-neutral-300"
                      }`}
                    >
                      {feature.shortTitle}
                    </h3>

                    <p
                      className={`mt-4 max-w-xl text-base leading-relaxed sm:text-lg transition-colors duration-300 ${
                        isActive
                          ? "text-neutral-600"
                          : "text-neutral-600 lg:text-neutral-300"
                      }`}
                    >
                      {feature.summary}
                    </p>

                    <ul
                      className={`mt-6 space-y-2.5 text-sm font-medium sm:text-base transition-colors duration-300 ${
                        isActive
                          ? "text-black"
                          : "text-black lg:text-neutral-300"
                      }`}
                    >
                      {feature.points.map((point) => (
                        <li key={point} className="flex items-center gap-3">
                          <span
                            className={`h-px w-4 transition-colors duration-300 ${
                              isActive
                                ? "bg-neutral-500"
                                : "bg-neutral-400 lg:bg-neutral-200"
                            }`}
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Mobile / Tablet Inline Illustration */}
                    <div className="mt-8 lg:hidden">
                      <img
                        src={feature.image.src}
                        alt={feature.image.alt}
                        decoding="async"
                        className="mx-auto max-h-60 w-auto object-contain select-none"
                      />
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
