import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowDown, Play } from "lucide-react";
import { HERO_CONTENT } from "../data/content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { scrollToSection } from "../hooks/useLenis";
import { Button } from "./ui/button";
import { WordRotator } from "./common/WordRotator";
import { SmartHouseScene } from "./common/SmartHouseScene";

const HERO_SCROLL_ZONES = ["all", "lights", "fans", "door", "camera", "phone"];

export function Hero({ onOpenQuote, onOpenFilm }) {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const [activeZone, setActiveZone] = useState("all");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest < 0.08) {
      setActiveZone("all");
      return;
    }
    const zoneIndex = Math.min(
      HERO_SCROLL_ZONES.length - 1,
      Math.floor(latest * HERO_SCROLL_ZONES.length)
    );
    setActiveZone(HERO_SCROLL_ZONES[zoneIndex]);
  });

  const handleNavClick = (event, target) => {
    event.preventDefault();
    scrollToSection(target);
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-between bg-white pt-24 pb-20 sm:pt-28 sm:pb-12 lg:pt-32"
    >
      <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-10 px-6 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        {/* Left: Brand Headline, Rotator & CTAs */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
            <span className="inline-flex items-center gap-2 text-black">
              <span
                className="h-1.5 w-1.5 rounded-full bg-accent"
                aria-hidden="true"
              />
              {HERO_CONTENT.eyebrow}
            </span>
            <span aria-hidden="true" className="text-neutral-300">
              /
            </span>
            <span>{HERO_CONTENT.subtitle}</span>
          </div>

          <h1 className="text-hero-display font-display font-semibold text-black">
            {HERO_CONTENT.title}
          </h1>

          <div className="mt-4 sm:mt-5">
            <WordRotator
              phrases={HERO_CONTENT.rotatingPhrases}
              intervalMs={2000}
              className="font-display text-2xl font-normal tracking-[-0.025em] text-neutral-600 sm:text-3xl md:text-4xl"
            />
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-3.5">
            <Button size="lg" onClick={onOpenQuote}>
              {HERO_CONTENT.primaryCta}
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#package" onClick={(e) => handleNavClick(e, "#package")}>
                {HERO_CONTENT.secondaryCta}
              </a>
            </Button>
            {onOpenFilm && (
              <Button
                size="lg"
                variant="ghost"
                onClick={onOpenFilm}
                className="gap-2 px-4 text-neutral-700 hover:text-black"
              >
                <Play className="h-4 w-4 fill-current text-accent" aria-hidden="true" />
                <span>{HERO_CONTENT.filmCta}</span>
              </Button>
            )}
          </div>

          <div className="mt-8 border-t border-neutral-200 pt-4 sm:mt-10 sm:pt-5">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-neutral-600">
              {HERO_CONTENT.priceSummary}
            </p>
          </div>
        </motion.div>

        {/* Right: Soft-3D Animated Cutaway Smart House */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <div className="mx-auto max-w-xl lg:max-w-none">
            <SmartHouseScene activeZone={activeZone} />
          </div>
        </motion.div>
      </div>

      {/* Minimal Scroll Indicator */}
      <div className="mx-auto mt-8 flex w-full max-w-7xl items-center justify-between px-6 sm:px-8 lg:px-12">
        <a
          href="#package"
          onClick={(e) => handleNavClick(e, "#package")}
          className="group inline-flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500 transition-colors hover:text-black"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-neutral-300 transition-colors group-hover:border-black">
            <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
          </span>
          <span>{HERO_CONTENT.scrollHint}</span>
        </a>
        <div className="hidden h-px flex-1 max-w-[160px] bg-neutral-200 sm:block" />
      </div>
    </section>
  );
}
