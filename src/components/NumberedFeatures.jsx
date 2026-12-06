import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { NUMBERED_FEATURES_CONTENT, PACKAGE_FEATURES } from "../data/content";
import { useReducedMotion } from "../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export function NumberedFeatures() {
  const sectionRef = useRef(null);
  const rowRefs = useRef([]);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const ctx = gsap.context(() => {
      rowRefs.current.forEach((row) => {
        if (!row) return;
        const line = row.querySelector("[data-row-line]");
        const content = row.querySelectorAll("[data-row-reveal]");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: "top 88%",
            once: true,
          },
        });

        tl.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: reducedMotion ? 0.35 : 0.7,
            ease: "power3.out",
          }
        ).fromTo(
          content,
          { opacity: 0, y: reducedMotion ? 0 : 26 },
          {
            opacity: 1,
            y: 0,
            duration: reducedMotion ? 0.3 : 0.65,
            stagger: reducedMotion ? 0.04 : 0.08,
            ease: "power3.out",
          },
          "-=0.3"
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="features"
      ref={sectionRef}
      className="border-t border-neutral-200 bg-white py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mb-16 max-w-2xl sm:mb-20">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
            {NUMBERED_FEATURES_CONTENT.eyebrow}
          </p>
          <h2 className="text-section-display mt-3 font-display font-semibold text-black">
            {NUMBERED_FEATURES_CONTENT.heading}
          </h2>
        </div>

        <div>
          {PACKAGE_FEATURES.map((feature, index) => (
            <div
              key={feature.id}
              ref={(el) => {
                rowRefs.current[index] = el;
              }}
              className="py-10 sm:py-14"
            >
              {/* Animated full-width hairline */}
              <div
                data-row-line
                className="mb-10 h-px w-full origin-left bg-neutral-300"
              />

              <div className="grid grid-cols-1 items-baseline gap-6 md:grid-cols-12 md:gap-10">
                <div data-row-reveal className="md:col-span-3">
                  <span
                    className="outline-number font-display text-6xl font-bold leading-none tracking-tight sm:text-7xl lg:text-[6.25rem]"
                    aria-hidden="true"
                  >
                    {feature.number}
                  </span>
                </div>

                <div data-row-reveal className="md:col-span-5">
                  <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-black sm:text-2xl">
                    {feature.heading}
                  </h3>
                </div>

                <div data-row-reveal className="md:col-span-4">
                  <ul className="space-y-2.5 text-sm font-medium text-neutral-700 sm:text-base">
                    {feature.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
          <div className="h-px w-full bg-neutral-300" />
        </div>
      </div>
    </section>
  );
}
