import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Play } from "lucide-react";
import { HERO_CONTENT } from "../data/content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { scrollToSection } from "../hooks/useLenis";
import { Button } from "./ui/button";
import { SmartHouseScene } from "./common/SmartHouseScene";

const ZONE_TABS = [
  { id: "all", label: "Whole Home" },
  { id: "lights", label: "Lights" },
  { id: "fans", label: "Fans" },
  { id: "door", label: "Door Sensor" },
  { id: "camera", label: "Video Door" },
  { id: "controller", label: "Gateway" },
];

export function Hero({ onOpenQuote, onOpenFilm }) {
  const reducedMotion = useReducedMotion();
  const [activeZone, setActiveZone] = useState("all");

  const handleNavClick = (event, target) => {
    event.preventDefault();
    scrollToSection(target);
  };

  return (
    <section
      id="top"
      className="relative flex flex-col justify-between bg-white pt-28 pb-14 sm:pt-32 sm:pb-16 lg:min-h-[calc(100vh-1rem)] lg:pt-32 lg:pb-14"
    >
      <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-10 px-6 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
        {/* Left: Confident Editorial Positioning & Primary Actions */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <p className="font-sans text-xs font-medium uppercase tracking-[0.08em] text-neutral-500">
            {HERO_CONTENT.eyebrow}
          </p>

          <h1 className="text-hero-display mt-3 font-display font-medium text-black">
            {HERO_CONTENT.title}
          </h1>

          <p className="mt-4 max-w-xl font-display text-xl font-normal tracking-[-0.015em] text-neutral-800 sm:text-2xl lg:text-[1.7rem] lg:leading-[1.25]">
            {HERO_CONTENT.headline}
          </p>

          <p className="mt-3 max-w-lg text-sm leading-relaxed text-neutral-600 sm:text-base">
            {HERO_CONTENT.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-9 sm:gap-3.5">
            <Button size="lg" onClick={onOpenQuote}>
              {HERO_CONTENT.primaryCta}
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#package" onClick={(e) => handleNavClick(e, "#package")}>
                {HERO_CONTENT.secondaryCta}
              </a>
            </Button>
            {onOpenFilm && (
              <button
                type="button"
                onClick={onOpenFilm}
                className="group inline-flex items-center gap-2.5 rounded-[5px] px-2 py-2 text-sm font-medium text-neutral-700 transition-colors hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 sm:ml-1"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-[4px] border border-neutral-300 bg-white text-neutral-900 transition-colors group-hover:border-neutral-950">
                  <Play className="ml-0.5 h-3 w-3 fill-current" aria-hidden="true" />
                </span>
                <span className="underline-offset-4 group-hover:underline">
                  {HERO_CONTENT.filmCta}
                </span>
              </button>
            )}
          </div>

          <div className="mt-8 border-t border-neutral-200 pt-4 sm:mt-10 sm:pt-5">
            <p className="font-mono text-xs tabular-nums tracking-[0.02em] text-neutral-600">
              {HERO_CONTENT.priceSummary}
            </p>
          </div>
        </motion.div>

        {/* Right: Matte 3D Cutaway House + Interactive Zone Focus */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.99 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <SmartHouseScene activeZone={activeZone} />

          <div
            role="group"
            aria-label="Highlight smart home subsystems"
            className="mt-3 flex flex-wrap items-center justify-center gap-1.5"
          >
            {ZONE_TABS.map((zone) => {
              const active = zone.id === activeZone;
              return (
                <button
                  key={zone.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveZone(zone.id)}
                  className={`rounded-[4px] border px-2.5 py-1 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-1 ${
                    active
                      ? "border-neutral-950 bg-neutral-950 text-white"
                      : "border-neutral-200 bg-white text-neutral-600 hover:border-neutral-400 hover:text-black"
                  }`}
                >
                  {zone.label}
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Clean Scroll Trigger */}
      <div className="mx-auto mt-10 flex w-full max-w-7xl items-center justify-between px-6 sm:px-8 lg:px-12">
        <a
          href="#package"
          onClick={(e) => handleNavClick(e, "#package")}
          className="group inline-flex items-center gap-2 rounded-[4px] py-1 text-xs font-medium text-neutral-500 transition-colors hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
        >
          <ArrowDown
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
            aria-hidden="true"
          />
          <span>{HERO_CONTENT.scrollHint}</span>
        </a>
      </div>
    </section>
  );
}
