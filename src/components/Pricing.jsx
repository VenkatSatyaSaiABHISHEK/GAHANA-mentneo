import { useMemo, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Check } from "lucide-react";
import { PACKAGE_FEATURES, PRICING_CONTENT } from "../data/content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { OdometerPrice } from "./common/OdometerPrice";
import { Button } from "./ui/button";
import { Slider } from "./ui/slider";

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

/**
 * Calibrated room & point estimator starting from ₹1,49,999:
 * - Essential Package (4 Rooms, 20 Lights, 5 Fans, Door Sensor, Wi-Fi Camera, App, Gateway) = ₹1,49,999
 * - Scales cleanly up through 50 lights, 70+ lights (2x+ villa tiers), extra fans, Smart Panel, & Sara AI
 */
function calculateEstimate({
  rooms,
  lights,
  fans,
  doorSensor,
  camera,
  smartPanel,
  saraVoice,
}) {
  let total = 149999;
  total += Math.max(0, rooms - 4) * 4000;
  total += Math.max(0, lights - 20) * 1500;
  total += Math.max(0, fans - 5) * 3500;
  if (!doorSensor) total -= 5000;
  if (!camera) total -= 9000;
  if (smartPanel) total += 18000;
  if (saraVoice) total += 15000;
  return Math.max(149999, total);
}

export function Pricing({ onOpenQuote }) {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const [config, setConfig] = useState({
    rooms: 4,
    lights: 20,
    fans: 5,
    doorSensor: true,
    camera: true,
    smartPanel: false,
    saraVoice: false,
  });

  const estimatedPrice = useMemo(() => calculateEstimate(config), [config]);
  const formattedEstimate = `₹${new Intl.NumberFormat("en-IN").format(estimatedPrice)}`;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.82", "end 0.78"],
  });

  const applyPreset = (preset) => {
    setConfig({
      rooms: preset.rooms,
      lights: preset.lights,
      fans: preset.fans,
      doorSensor: preset.doorSensor,
      camera: preset.camera,
      smartPanel: preset.smartPanel,
      saraVoice: preset.saraVoice,
    });
  };

  const handleRequestQuoteWithEstimate = () => {
    const parts = [
      `${config.rooms} Rooms`,
      `${config.lights} Lights`,
      `${config.fans} Fans`,
      config.doorSensor ? "Door Sensor" : null,
      config.camera ? "Wi-Fi Camera" : null,
      config.smartPanel ? "Smart Wall Panel" : null,
      config.saraVoice ? "Sara AI Hub" : null,
    ]
      .filter(Boolean)
      .join(" · ");
    onOpenQuote(`${parts} (Est. ${formattedEstimate})`);
  };

  return (
    <section
      id="pricing"
      ref={sectionRef}
      className="border-t border-neutral-200 bg-white py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: Starting From ₹1,49,999 Badge, Odometer & Presets */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
                {PRICING_CONTENT.eyebrow}
              </p>
              <span className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-black">
                {PRICING_CONTENT.startingBadge}
              </span>
            </div>

            <h2 className="text-section-display mt-3 font-display font-semibold text-black">
              {PRICING_CONTENT.heading}
            </h2>
            <p className="mt-2 text-base text-neutral-600">
              {PRICING_CONTENT.subtitle}
            </p>

            {/* Quick Scale Tier Presets */}
            <div className="mt-7 flex flex-wrap gap-2">
              {PRICING_CONTENT.presets.map((preset) => {
                const isSelected =
                  config.rooms === preset.rooms &&
                  config.lights === preset.lights &&
                  config.fans === preset.fans &&
                  config.smartPanel === preset.smartPanel &&
                  config.saraVoice === preset.saraVoice;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => applyPreset(preset)}
                    className={`rounded-xl border px-3.5 py-2 text-left transition-colors ${
                      isSelected
                        ? "border-black bg-black text-white"
                        : "border-neutral-200 bg-white text-black hover:border-neutral-400"
                    }`}
                  >
                    <p className="font-display text-xs font-semibold">
                      {preset.label}
                    </p>
                    <p
                      className={`font-mono text-[10px] ${
                        isSelected ? "text-neutral-300" : "text-neutral-500"
                      }`}
                    >
                      {preset.sublabel}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 border-t border-neutral-200 pt-8">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-neutral-500">
                {PRICING_CONTENT.totalLabel}
              </p>

              <div className="mt-4">
                <OdometerPrice
                  amount={estimatedPrice}
                  className="text-5xl font-semibold tracking-[-0.03em] text-black sm:text-6xl lg:text-[4.25rem]"
                />
              </div>

              <p className="mt-4 text-sm text-neutral-500">
                {PRICING_CONTENT.gstNote}
              </p>

              <div className="mt-8">
                <Button size="lg" onClick={handleRequestQuoteWithEstimate}>
                  {PRICING_CONTENT.ctaLabel}
                </Button>
              </div>
            </div>
          </div>

          {/* Right: Sleek Radix-UI Sliders & Feature Breakdown Card */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-neutral-500">
                {PRICING_CONTENT.cardTitle}
              </p>

              {/* Modern Radix UI Sliders */}
              <div className="mt-5 space-y-5 border-b border-neutral-200 pb-6">
                <div>
                  <div className="mb-1 flex items-center justify-between text-xs font-medium text-black">
                    <span>Rooms</span>
                    <span className="font-mono text-xs font-semibold">
                      {config.rooms} Rooms
                    </span>
                  </div>
                  <Slider
                    min={4}
                    max={12}
                    step={1}
                    value={[config.rooms]}
                    aria-label="Number of rooms"
                    onValueChange={([val]) =>
                      setConfig((prev) => ({ ...prev, rooms: val }))
                    }
                  />
                </div>

                <div>
                  <div className="mb-1 flex items-center justify-between text-xs font-medium text-black">
                    <span>Smart Light Points</span>
                    <span className="font-mono text-xs font-semibold">
                      {config.lights} Lights
                    </span>
                  </div>
                  <Slider
                    min={20}
                    max={80}
                    step={5}
                    value={[config.lights]}
                    aria-label="Number of smart light points"
                    onValueChange={([val]) =>
                      setConfig((prev) => ({ ...prev, lights: val }))
                    }
                  />
                  <div className="mt-1 flex justify-between font-mono text-[10px] text-neutral-400">
                    <span>20</span>
                    <span>40</span>
                    <span>50</span>
                    <span>70</span>
                    <span>80+</span>
                  </div>
                </div>

                <div>
                  <div className="mb-1 flex items-center justify-between text-xs font-medium text-black">
                    <span>Smart Fan Points</span>
                    <span className="font-mono text-xs font-semibold">
                      {config.fans} Fans
                    </span>
                  </div>
                  <Slider
                    min={5}
                    max={15}
                    step={1}
                    value={[config.fans]}
                    aria-label="Number of smart fan points"
                    onValueChange={([val]) =>
                      setConfig((prev) => ({ ...prev, fans: val }))
                    }
                  />
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {[
                    { key: "doorSensor", label: "Smart Door Sensor" },
                    { key: "camera", label: "Smart Wi-Fi Camera" },
                    { key: "smartPanel", label: "Smart Wall Panel" },
                    { key: "saraVoice", label: "Sara AI Voice Hub" },
                  ].map(({ key, label }) => {
                    const active = config[key];
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() =>
                          setConfig((prev) => ({ ...prev, [key]: !prev[key] }))
                        }
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-wider transition-colors ${
                          active
                            ? "border-black bg-black text-white"
                            : "border-neutral-300 bg-white text-neutral-700 hover:border-black"
                        }`}
                      >
                        <Check className="h-3 w-3" />
                        <span>{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 6 Sliding Package Pillars */}
              <ul className="mt-4 divide-y divide-neutral-100">
                {PACKAGE_FEATURES.map((feature, index) => (
                  <motion.li
                    key={feature.id}
                    initial={reducedMotion ? false : { opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.5,
                      delay: reducedMotion ? 0 : index * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex items-center justify-between gap-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-neutral-300">
                        <Check className="h-2.5 w-2.5 text-black" />
                      </span>
                      <div>
                        <p className="font-display text-sm font-semibold text-black">
                          <span className="mr-1.5 font-mono text-[11px] text-neutral-500">
                            {feature.number}.
                          </span>
                          {feature.shortTitle}
                        </p>
                        <p className="text-xs text-neutral-500">
                          {feature.shortSpec}
                        </p>
                      </div>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </div>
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
