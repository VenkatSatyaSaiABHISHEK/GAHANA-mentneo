import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HOW_IT_WORKS_CONTENT } from "../data/content";
import { useReducedMotion } from "../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export function HowItWorks() {
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const trackRef = useRef(null);
  const progressFillRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const pinEl = pinRef.current;
      if (!track || !pinEl) return;

      const getDistance = () =>
        Math.max(
          0,
          track.scrollWidth -
            (track.parentElement?.clientWidth ?? window.innerWidth)
        );

      gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: pinEl,
          pin: true,
          scrub: 0.75,
          start: "top top",
          end: () => `+=${Math.max(1200, getDistance() * 1.15)}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressFillRef.current) {
              progressFillRef.current.style.transform = `scaleX(${self.progress})`;
            }
            const nextStep = Math.min(
              HOW_IT_WORKS_CONTENT.steps.length - 1,
              Math.round(self.progress * (HOW_IT_WORKS_CONTENT.steps.length - 1))
            );
            setActiveStep(nextStep);
          },
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  if (reducedMotion) {
    return (
      <section
        id="how-it-works"
        className="border-t border-neutral-200 bg-white py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
            {HOW_IT_WORKS_CONTENT.eyebrow}
          </p>
          <h2 className="text-section-display mt-3 font-display font-semibold text-black">
            {HOW_IT_WORKS_CONTENT.heading}
          </h2>
          <div className="mt-14 divide-y divide-neutral-200">
            {HOW_IT_WORKS_CONTENT.steps.map((step) => (
              <div
                key={step.step}
                className="grid grid-cols-1 items-center gap-10 py-12 lg:grid-cols-12"
              >
                <div className="lg:col-span-6">
                  <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-neutral-400">
                    STEP {step.step}
                  </span>
                  <h3 className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-black sm:text-4xl">
                    {step.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-neutral-600">
                    {step.description}
                  </p>
                </div>
                <div className="lg:col-span-6">
                  <img
                    src={step.image.src}
                    alt={step.image.alt}
                    className="mx-auto max-h-72 w-auto object-contain"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="relative overflow-x-clip border-t border-neutral-200 bg-white"
    >
      <div
        ref={pinRef}
        className="flex min-h-screen flex-col justify-between pt-24 pb-10 sm:pt-28 sm:pb-12"
      >
        {/* Pinned Header + Step Switcher Indicators */}
        <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
                {HOW_IT_WORKS_CONTENT.eyebrow}
              </p>
              <h2 className="text-section-display mt-2 font-display font-semibold text-black">
                {HOW_IT_WORKS_CONTENT.heading}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] font-medium uppercase tracking-[0.14em]">
              {HOW_IT_WORKS_CONTENT.steps.map((step, index) => {
                const isActive = index === activeStep;
                return (
                  <div
                    key={step.step}
                    className={`flex items-center gap-2 transition-colors duration-300 ${
                      isActive ? "text-black" : "text-neutral-400"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                        isActive ? "bg-accent" : "bg-neutral-300"
                      }`}
                      aria-hidden="true"
                    />
                    <span>
                      {step.step}. {step.title}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Horizontal 3-Panel Track */}
        <div className="my-auto w-full overflow-hidden py-4 sm:py-6">
          <div ref={trackRef} className="flex w-[300%] will-change-transform">
            {HOW_IT_WORKS_CONTENT.steps.map((step) => (
              <div
                key={step.step}
                className="w-1/3 shrink-0 px-6 sm:px-8 lg:px-12"
              >
                <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-16">
                  <div className="lg:col-span-6">
                    <span className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.2em] text-neutral-400">
                      <span>STEP {step.step}</span>
                      <span aria-hidden="true">/</span>
                      <span>03</span>
                    </span>
                    <h3 className="mt-2 sm:mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-black sm:text-5xl lg:text-6xl">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 sm:mt-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-neutral-500">
                      {step.subtitle}
                    </p>
                    <p className="mt-3 sm:mt-5 max-w-lg text-sm leading-relaxed text-neutral-600 sm:text-lg">
                      {step.description}
                    </p>
                    <ul className="mt-4 sm:mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-neutral-200 pt-4 sm:pt-5 text-xs sm:text-sm font-medium text-black">
                      {step.highlights.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-accent"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-6">
                    <div className="flex items-center justify-center">
                      <img
                        src={step.image.src}
                        alt={step.image.alt}
                        decoding="async"
                        className="max-h-[200px] w-auto object-contain sm:max-h-[300px] lg:max-h-[390px] select-none"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Progress Line */}
        <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="mb-3 flex items-center justify-between font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-neutral-400">
            <span>{HOW_IT_WORKS_CONTENT.steps[activeStep]?.title}</span>
            <span>0{activeStep + 1} / 03</span>
          </div>
          <div className="relative h-[2px] w-full overflow-hidden bg-neutral-200">
            <div
              ref={progressFillRef}
              className="h-full w-full origin-left bg-black transition-none"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
