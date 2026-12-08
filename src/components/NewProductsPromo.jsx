import { useState } from "react";
import { motion } from "framer-motion";
import { Mic, SlidersHorizontal, Video } from "lucide-react";
import { NEW_PRODUCTS_CONTENT } from "../data/content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { Button } from "./ui/button";

/**
 * Architectural showcase for the shipped Smart Touch Control Panel (3BHK/4BHK)
 * and upcoming Sara voice automation (local Gateway voice control).
 */
export function NewProductsPromo({ onOpenQuote }) {
  const reducedMotion = useReducedMotion();
  const [selectedSceneIdx, setSelectedSceneIdx] = useState(1);
  const [selectedCmdIdx, setSelectedCmdIdx] = useState(0);

  const activeScene =
    NEW_PRODUCTS_CONTENT.smartPanel.scenes[selectedSceneIdx] ||
    NEW_PRODUCTS_CONTENT.smartPanel.scenes[0];

  const activeCmd =
    NEW_PRODUCTS_CONTENT.sara.commands[selectedCmdIdx] ||
    NEW_PRODUCTS_CONTENT.sara.commands[0];

  return (
    <section
      id="new-products"
      className="border-t border-neutral-200 bg-stone py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="font-sans text-xs font-medium uppercase tracking-[0.08em] text-neutral-500">
            {NEW_PRODUCTS_CONTENT.eyebrow}
          </p>
          <h2 className="text-section-display mt-2 font-display font-medium text-black">
            {NEW_PRODUCTS_CONTENT.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
            {NEW_PRODUCTS_CONTENT.subheading}
          </p>
        </div>

        {/* Row 1: Shipped Flagship — Interactive Flush Glass Wall Touch Console */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 grid grid-cols-1 items-center gap-10 rounded-lg border border-neutral-300/80 bg-white p-6 sm:p-10 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-6">
            <span className="font-mono text-[11px] font-medium text-accent">
              {NEW_PRODUCTS_CONTENT.smartPanel.tag}
            </span>
            <h3 className="mt-2 font-display text-2xl font-medium tracking-[-0.02em] text-black sm:text-3xl">
              {NEW_PRODUCTS_CONTENT.smartPanel.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
              {NEW_PRODUCTS_CONTENT.smartPanel.description}
            </p>
            <ul className="mt-5 space-y-2 text-sm text-neutral-800">
              {NEW_PRODUCTS_CONTENT.smartPanel.highlights.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span className="h-px w-3.5 bg-neutral-400" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <Button
                variant="outline"
                onClick={() =>
                  onOpenQuote(
                    "3BHK",
                    "Interested in the Smart Touch Panel & upcoming Sara voice control"
                  )
                }
              >
                {NEW_PRODUCTS_CONTENT.ctaLabel}
              </Button>
            </div>
          </div>

          {/* Interactive Wall Console Frame (replaces static fake ad card) */}
          <div className="lg:col-span-6">
            <div className="mx-auto max-w-md rounded-lg border-2 border-neutral-900 bg-obsidian p-5 text-white shadow-[0_18px_40px_-18px_rgba(0,0,0,0.35)] sm:p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-neutral-400">
                    Gahana · Living Room
                  </p>
                  <p className="font-display text-base font-medium text-white">
                    Home Controls
                  </p>
                </div>
                <span className="font-mono text-xs tabular-nums text-neutral-400">
                  Scene: {activeScene.label}
                </span>
              </div>

              {/* Interactive Scene Rockers */}
              <div
                role="radiogroup"
                aria-label="Preview wall panel scenes"
                className="mt-4 grid grid-cols-3 gap-2"
              >
                {NEW_PRODUCTS_CONTENT.smartPanel.scenes.map((scene, idx) => {
                  const active = idx === selectedSceneIdx;
                  return (
                    <button
                      key={scene.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setSelectedSceneIdx(idx)}
                      className={`rounded-[5px] border px-3 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                        active
                          ? "border-white bg-white text-black"
                          : "border-white/15 bg-white/5 text-neutral-200 hover:border-white/35"
                      }`}
                    >
                      <span className="block font-display text-xs font-medium">
                        {scene.label}
                      </span>
                      <span
                        className={`mt-0.5 block font-mono text-[10px] tabular-nums ${
                          active ? "text-neutral-600" : "text-neutral-400"
                        }`}
                      >
                        Lights {scene.lights}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Live Hardware Status Readout inside Screen */}
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <div className="rounded-[5px] border border-white/10 bg-white/[0.04] p-3">
                  <div className="flex items-center gap-1.5 text-[11px] text-neutral-400">
                    <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Curtains &amp; DALI</span>
                  </div>
                  <p className="mt-1.5 font-mono text-xs tabular-nums text-white">
                    {activeScene.curtain} · {activeScene.lights}
                  </p>
                </div>
                <div className="rounded-[5px] border border-white/10 bg-white/[0.04] p-3">
                  <div className="flex items-center gap-1.5 text-[11px] text-neutral-400">
                    <Video className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Video Doorbell</span>
                  </div>
                  <p className="mt-1.5 font-mono text-xs text-white">
                    Standby · Entry Clear
                  </p>
                </div>
              </div>

              <p className="mt-3.5 border-t border-white/10 pt-3 font-mono text-[11px] text-neutral-400">
                {activeScene.note}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Row 2: Upcoming Voice Integration (Grounded Residential Commands, No AI Orb) */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 grid grid-cols-1 items-center gap-10 rounded-lg border border-neutral-300/80 bg-white p-6 sm:p-10 lg:grid-cols-12 lg:gap-12"
        >
          {/* Interactive Voice Console Module */}
          <div className="order-2 lg:order-1 lg:col-span-6">
            <div className="rounded-lg border border-neutral-200 bg-stone p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-[4px] border border-neutral-300 bg-white text-black">
                    <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs font-medium text-black">
                    SARA VOICE HUB · PREVIEW
                  </span>
                </div>
                <span className="font-mono text-[11px] text-neutral-500">
                  Local Gateway Link
                </span>
              </div>

              {/* Acoustic Waveform Lightbar */}
              <div
                aria-hidden="true"
                className="my-5 flex h-10 items-center justify-center gap-1 rounded-[5px] border border-neutral-200 bg-white px-4"
              >
                {[14, 24, 18, 30, 22, 34, 20, 28, 16, 26, 32, 18, 22, 14].map(
                  (h, i) => (
                    <span
                      key={i}
                      style={{
                        height: `${((h + selectedCmdIdx * 7) % 26) + 8}px`,
                      }}
                      className="w-1 rounded-[1px] bg-neutral-900 transition-all duration-300"
                    />
                  )
                )}
              </div>

              <div className="space-y-2">
                {NEW_PRODUCTS_CONTENT.sara.commands.map((cmd, idx) => {
                  const selected = idx === selectedCmdIdx;
                  return (
                    <button
                      key={cmd.id}
                      type="button"
                      onClick={() => setSelectedCmdIdx(idx)}
                      className={`w-full rounded-[5px] border px-3.5 py-2.5 text-left text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black sm:text-sm ${
                        selected
                          ? "border-neutral-950 bg-neutral-950 font-medium text-white"
                          : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400 hover:text-black"
                      }`}
                    >
                      {cmd.prompt}
                    </button>
                  );
                })}
              </div>

              <p className="mt-4 border-t border-neutral-200 pt-3 font-mono text-xs text-neutral-700">
                Gateway Action: {activeCmd.reply}
              </p>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6">
            <span className="font-mono text-[11px] font-medium text-neutral-500">
              {NEW_PRODUCTS_CONTENT.sara.tag}
            </span>
            <h3 className="mt-2 font-display text-2xl font-medium tracking-[-0.02em] text-black sm:text-3xl">
              {NEW_PRODUCTS_CONTENT.sara.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
              {NEW_PRODUCTS_CONTENT.sara.description}
            </p>
            <ul className="mt-5 space-y-2 text-sm text-neutral-800">
              {NEW_PRODUCTS_CONTENT.sara.highlights.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span className="h-px w-3.5 bg-neutral-400" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
