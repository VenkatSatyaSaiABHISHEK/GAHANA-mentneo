import { useState } from "react";
import { motion } from "framer-motion";
import { Camera, DoorClosed, DoorOpen, Fan, Lightbulb } from "lucide-react";
import { APP_SHOWCASE_CONTENT } from "../data/content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { ScrollTextReveal } from "./common/ScrollTextReveal";
import { InteractiveHouseSim } from "./common/InteractiveHouseSim";
import { Switch } from "./ui/switch";

export function AppShowcase() {
  const reducedMotion = useReducedMotion();
  const [livingLight, setLivingLight] = useState(true);
  const [bedroomLight, setBedroomLight] = useState(false);
  const [fanOn, setFanOn] = useState(true);
  const [doorOpen, setDoorOpen] = useState(false);
  const [zoomedCamera, setZoomedCamera] = useState(null);

  return (
    <section
      id="app"
      className="border-t border-neutral-200 bg-white py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        {/* Scroll Text Reveal Editorial Paragraph */}
        <div className="max-w-5xl">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
            {APP_SHOWCASE_CONTENT.eyebrow}
          </p>
          <div className="mt-5">
            <ScrollTextReveal
              text={APP_SHOWCASE_CONTENT.revealParagraph}
              className="font-display text-2xl font-medium leading-[1.28] tracking-[-0.025em] sm:text-4xl md:text-5xl md:leading-[1.18]"
            />
          </div>
        </div>

        {/* Clean 2-Column Split: Phone App Mockup + Soft-3D Interactive House Simulation */}
        <div className="mt-20 grid grid-cols-1 items-center gap-14 border-t border-neutral-200 pt-16 lg:mt-24 lg:grid-cols-12 lg:gap-16 lg:pt-20">
          {/* Left: Clean Phone Dashboard Mockup */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="mx-auto w-full max-w-[340px] rounded-[2.5rem] border-[2.5px] border-black bg-white p-4 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.14)]">
              <div className="mx-auto mb-4 h-1.5 w-20 rounded-full bg-neutral-200" />

              <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
                <div>
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-neutral-400">
                    Mentneo Gahana
                  </p>
                  <p className="font-display text-base font-semibold text-black">
                    Smart Home Dashboard
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 px-2.5 py-1 font-mono text-[10px] font-medium uppercase text-black">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  Online
                </span>
              </div>

              {/* Lights */}
              <div className="mt-4">
                <div className="mb-2 flex items-center justify-between font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-neutral-500">
                  <span className="flex items-center gap-1.5">
                    <Lightbulb className="h-3.5 w-3.5 text-black" />
                    Smart Lights
                  </span>
                  <span>20–70+ Pts</span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between rounded-xl border border-neutral-200 px-3 py-2.5">
                    <span className="text-xs font-medium text-black">
                      Living Room Pendants
                    </span>
                    <Switch
                      checked={livingLight}
                      onCheckedChange={setLivingLight}
                      aria-label="Toggle Living Room Pendants"
                    />
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-neutral-200 px-3 py-2.5">
                    <span className="text-xs font-medium text-black">
                      Bedroom Ambient Light
                    </span>
                    <Switch
                      checked={bedroomLight}
                      onCheckedChange={setBedroomLight}
                      aria-label="Toggle Bedroom Ambient Light"
                    />
                  </div>
                </div>
              </div>

              {/* Fan */}
              <div className="mt-4">
                <div className="mb-2 flex items-center justify-between font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-neutral-500">
                  <span className="flex items-center gap-1.5">
                    <Fan className="h-3.5 w-3.5 text-black" />
                    Smart Fan
                  </span>
                  <span>5+ Pts</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-neutral-200 px-3 py-2.5">
                  <span className="text-xs font-medium text-black">
                    Bedroom Ceiling Fan
                  </span>
                  <Switch
                    checked={fanOn}
                    onCheckedChange={setFanOn}
                    aria-label="Toggle Bedroom Ceiling Fan"
                  />
                </div>
              </div>

              {/* Door Sensor & Camera */}
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setDoorOpen((prev) => !prev)}
                  className="rounded-xl border border-neutral-200 p-2.5 text-left transition-colors hover:border-black"
                >
                  <div className="flex items-center justify-between">
                    {doorOpen ? (
                      <DoorOpen className="h-4 w-4 text-accent" />
                    ) : (
                      <DoorClosed className="h-4 w-4 text-black" />
                    )}
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        doorOpen ? "bg-accent" : "bg-neutral-400"
                      }`}
                    />
                  </div>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                    Door Sensor
                  </p>
                  <p className="text-xs font-semibold text-black">
                    {doorOpen ? "Open" : "Closed"}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setZoomedCamera(zoomedCamera ? null : "living")
                  }
                  className="rounded-xl border border-neutral-200 p-2.5 text-left transition-colors hover:border-black"
                >
                  <div className="flex items-center justify-between">
                    <Camera className="h-4 w-4 text-black" />
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] font-medium text-accent">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      LIVE
                    </span>
                  </div>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                    Wi-Fi Camera
                  </p>
                  <p className="text-xs font-semibold text-black">
                    {zoomedCamera ? "Zoomed" : "Tap to Zoom"}
                  </p>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right: Soft-3D Interactive House Simulation */}
          <div className="lg:col-span-7">
            <InteractiveHouseSim
              livingLight={livingLight}
              bedroomLight={bedroomLight}
              fanOn={fanOn}
              doorOpen={doorOpen}
              zoomedCamera={zoomedCamera}
              onZoomCamera={setZoomedCamera}
            />

            <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-3 border-t border-neutral-200 pt-6 sm:grid-cols-2">
              {APP_SHOWCASE_CONTENT.highlights.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-center justify-between text-xs font-medium text-neutral-700 sm:text-sm"
                >
                  <span>{item}</span>
                  <span className="font-mono text-[10px] text-neutral-400">
                    0{idx + 1}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
