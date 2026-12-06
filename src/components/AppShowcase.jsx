import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Camera, DoorClosed, DoorOpen, Fan, Lightbulb } from "lucide-react";
import { APP_SHOWCASE_CONTENT } from "../data/content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { ScrollTextReveal } from "./common/ScrollTextReveal";
import { Switch } from "./ui/switch";

export function AppShowcase() {
  const reducedMotion = useReducedMotion();
  const [lightStates, setLightStates] = useState(() =>
    APP_SHOWCASE_CONTENT.mockupDevices.lights.map((l) => l.initialOn)
  );
  const [fanStates, setFanStates] = useState(() =>
    APP_SHOWCASE_CONTENT.mockupDevices.fans.map((f) => f.initialOn)
  );
  const [doorOpen, setDoorOpen] = useState(false);
  const [userInteracted, setUserInteracted] = useState(false);

  useEffect(() => {
    if (userInteracted) return undefined;

    let step = 0;
    const intervalDelay = reducedMotion ? 3000 : 2200;
    const timer = window.setInterval(() => {
      step = (step + 1) % 5;
      if (step === 1) {
        setLightStates((prev) => [prev[0], prev[1], !prev[2], prev[3]]);
      } else if (step === 2) {
        setFanStates((prev) => [prev[0], !prev[1]]);
      } else if (step === 3) {
        setDoorOpen((prev) => !prev);
      } else if (step === 4) {
        setLightStates((prev) => [!prev[0], prev[1], prev[2], prev[3]]);
      } else {
        setDoorOpen(false);
        setLightStates([true, true, false, true]);
        setFanStates([true, false]);
      }
    }, intervalDelay);

    return () => window.clearInterval(timer);
  }, [reducedMotion, userInteracted]);

  const toggleLight = (idx) => {
    setUserInteracted(true);
    setLightStates((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const toggleFan = (idx) => {
    setUserInteracted(true);
    setFanStates((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const toggleDoor = () => {
    setUserInteracted(true);
    setDoorOpen((prev) => !prev);
  };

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
          <div className="mt-6">
            <ScrollTextReveal
              text={APP_SHOWCASE_CONTENT.revealParagraph}
              className="font-display text-3xl font-medium leading-[1.18] tracking-[-0.028em] sm:text-4xl md:text-5xl"
            />
          </div>
        </div>

        {/* Bottom Split: Capabilities List + Animated Phone Mockup */}
        <div className="mt-20 grid grid-cols-1 items-center gap-16 border-t border-neutral-200 pt-16 lg:mt-24 lg:grid-cols-12 lg:pt-20">
          <div className="lg:col-span-6">
            <h2 className="text-section-display font-display font-semibold text-black">
              {APP_SHOWCASE_CONTENT.heading}
            </h2>

            <ul className="mt-8 divide-y divide-neutral-200 border-y border-neutral-200">
              {APP_SHOWCASE_CONTENT.highlights.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-center justify-between py-4 text-base font-medium text-black"
                >
                  <span>{item}</span>
                  <span className="font-mono text-xs font-medium tracking-widest text-neutral-400">
                    0{idx + 1}
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500">
              Interactive preview — tap any toggle in the dashboard
            </p>
          </div>

          {/* Phone Mockup */}
          <div className="lg:col-span-6">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto w-full max-w-[340px]"
            >
              <div className="rounded-[2.5rem] border-[3px] border-black bg-white p-4 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.12)]">
                {/* Speaker Notch */}
                <div className="mx-auto mb-4 h-1.5 w-20 rounded-full bg-neutral-200" />

                {/* App Header */}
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

                {/* Lights Section */}
                <div className="mt-4">
                  <div className="mb-2 flex items-center justify-between font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-neutral-500">
                    <span className="flex items-center gap-1.5">
                      <Lightbulb className="h-3.5 w-3.5 text-black" />
                      Lights (Up to 20)
                    </span>
                    <span>
                      {lightStates.filter(Boolean).length}/{lightStates.length} ON
                    </span>
                  </div>
                  <div className="space-y-2">
                    {APP_SHOWCASE_CONTENT.mockupDevices.lights.map((light, idx) => (
                      <div
                        key={light.id}
                        className="flex items-center justify-between rounded-xl border border-neutral-200 px-3 py-2"
                      >
                        <span className="text-xs font-medium text-black">
                          {light.name}
                        </span>
                        <Switch
                          checked={lightStates[idx]}
                          onCheckedChange={() => toggleLight(idx)}
                          aria-label={`Toggle ${light.name}`}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Fans Section */}
                <div className="mt-4">
                  <div className="mb-2 flex items-center justify-between font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-neutral-500">
                    <span className="flex items-center gap-1.5">
                      <Fan className="h-3.5 w-3.5 text-black" />
                      Fans (Up to 5)
                    </span>
                    <span>
                      {fanStates.filter(Boolean).length}/{fanStates.length} ON
                    </span>
                  </div>
                  <div className="space-y-2">
                    {APP_SHOWCASE_CONTENT.mockupDevices.fans.map((fan, idx) => (
                      <div
                        key={fan.id}
                        className="flex items-center justify-between rounded-xl border border-neutral-200 px-3 py-2"
                      >
                        <span className="text-xs font-medium text-black">
                          {fan.name}
                        </span>
                        <Switch
                          checked={fanStates[idx]}
                          onCheckedChange={() => toggleFan(idx)}
                          aria-label={`Toggle ${fan.name}`}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Door Sensor + Wi-Fi Camera Status */}
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={toggleDoor}
                    className="rounded-xl border border-neutral-200 p-2.5 text-left transition-colors hover:border-neutral-400"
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
                      {doorOpen
                        ? APP_SHOWCASE_CONTENT.mockupDevices.door.statusOpen
                        : APP_SHOWCASE_CONTENT.mockupDevices.door.statusClosed}
                    </p>
                  </button>

                  <div className="rounded-xl border border-neutral-200 p-2.5 text-left">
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
                      Monitoring
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
