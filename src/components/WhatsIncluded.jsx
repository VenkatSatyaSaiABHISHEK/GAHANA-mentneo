import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PACKAGE_FEATURES, WHATS_INCLUDED_CONTENT } from "../data/content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { scrollToSection } from "../hooks/useLenis";

gsap.registerPlugin(ScrollTrigger);

export function WhatsIncluded() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef(null);
  const itemRefs = useRef([]);
  const reducedMotion = useReducedMotion();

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

  const handleStepClick = (featureId, index) => {
    setActiveIndex(index);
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
          {/* Left Sticky Stage & Architectural Step Rail */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <div className="flex items-stretch gap-4 sm:gap-5">
                <nav
                  aria-label="Included hardware sections"
                  className="hidden sm:flex flex-col items-center justify-center gap-3 py-4"
                >
                  {PACKAGE_FEATURES.map((feature, index) => {
                    const isActive = index === activeIndex;
                    return (
                      <button
                        key={feature.id}
                        type="button"
                        onClick={() => handleStepClick(feature.id, index)}
                        aria-label={`Jump to ${feature.number} ${feature.shortTitle}`}
                        aria-current={isActive ? "step" : undefined}
                        className="group flex flex-col items-center gap-1 rounded-[4px] p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
                      >
                        <span
                          className={`block w-0.5 rounded-[1px] transition-all duration-200 ${
                            isActive
                              ? "h-5 bg-neutral-950"
                              : "h-3 bg-neutral-300 group-hover:bg-neutral-500"
                          }`}
                        />
                        <span
                          className={`font-mono text-[10px] tabular-nums transition-colors duration-200 ${
                            isActive ? "font-semibold text-black" : "text-neutral-400"
                          }`}
                        >
                          {feature.number}
                        </span>
                      </button>
                    );
                  })}
                </nav>

                {/* Crisp Warm-Stone Stage */}
                <div className="flex flex-1 flex-col justify-between rounded-lg border border-neutral-200 bg-stone p-6 sm:p-8 lg:min-h-[72vh]">
                  <div>
                    <p className="font-sans text-xs font-medium uppercase tracking-[0.08em] text-neutral-500">
                      {WHATS_INCLUDED_CONTENT.eyebrow}
                    </p>
                    <h2 className="text-section-display mt-2 font-display font-medium text-black">
                      {WHATS_INCLUDED_CONTENT.heading}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
                      {WHATS_INCLUDED_CONTENT.subheading}
                    </p>
                  </div>

                  {/* Active Hardware Spec Bar */}
                  <div className="my-5 flex items-center justify-between border-y border-neutral-200 py-3">
                    <span className="font-mono text-xs tabular-nums text-neutral-500">
                      {activeFeature.number} / 06
                    </span>
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={activeFeature.id}
                        initial={reducedMotion ? false : { opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
                        transition={{ duration: 0.2 }}
                        className="font-mono text-xs font-medium text-black"
                      >
                        {activeFeature.shortSpec}
                      </motion.span>
                    </AnimatePresence>
                  </div>

                  {/* Layer Illustration */}
                  <div className="relative flex min-h-[190px] items-center justify-center py-2">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activeFeature.image.src}
                        src={activeFeature.image.src}
                        alt={activeFeature.image.alt}
                        initial={reducedMotion ? false : { opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={reducedMotion ? undefined : { opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        decoding="async"
                        className="max-h-[220px] w-auto object-contain select-none"
                      />
                    </AnimatePresence>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-neutral-200 pt-3 text-xs text-neutral-600">
                    <span>Highlighting:</span>
                    <strong className="font-medium text-black">
                      {activeFeature.segmentLabel}
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Scrolling Hardware Chapters */}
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
                    className="py-10 transition-colors duration-300 first:pt-0 lg:py-20 lg:first:pt-4"
                  >
                    <p
                      className={`font-mono text-xs tabular-nums transition-colors duration-300 ${
                        isActive ? "text-black" : "text-black lg:text-neutral-400"
                      }`}
                    >
                      {feature.number}
                    </p>

                    <h3
                      className={`mt-2.5 font-display text-2xl font-medium tracking-[-0.02em] transition-colors duration-300 sm:text-3xl ${
                        isActive ? "text-black" : "text-black lg:text-neutral-400"
                      }`}
                    >
                      {feature.shortTitle}
                    </h3>

                    <p
                      className={`mt-3.5 max-w-xl text-base leading-relaxed transition-colors duration-300 sm:text-lg ${
                        isActive
                          ? "text-neutral-700"
                          : "text-neutral-700 lg:text-neutral-400"
                      }`}
                    >
                      {feature.summary}
                    </p>

                    <ul
                      className={`mt-5 space-y-2 text-sm font-medium transition-colors duration-300 ${
                        isActive ? "text-black" : "text-black lg:text-neutral-400"
                      }`}
                    >
                      {feature.points.map((pt) => (
                        <li key={pt} className="flex items-center gap-3">
                          <span
                            className={`h-px w-3.5 transition-colors duration-300 ${
                              isActive
                                ? "bg-neutral-900"
                                : "bg-neutral-400 lg:bg-neutral-300"
                            }`}
                            aria-hidden="true"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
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
