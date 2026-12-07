import { useState } from "react";
import {
  Blinds,
  DoorOpen,
  Fan,
  Lightbulb,
  PhoneCall,
  Radar,
  Wifi,
} from "lucide-react";
import { APP_SHOWCASE_CONTENT, PACKAGES_CATALOG } from "../data/content";
import { ScrollTextReveal } from "./common/ScrollTextReveal";
import { HomeFloorSimulator } from "./common/HomeFloorSimulator";
import { Slider } from "./ui/slider";
import { Switch } from "./ui/switch";
import { Button } from "./ui/button";

const DEFAULT_LIGHTS = {
  living: true,
  "bed-1": true,
  "bed-2": false,
  "bed-3": true,
  "bed-4": false,
  entry: true,
};

export function AppShowcase({ onOpenQuote }) {
  const [homeType, setHomeType] = useState("2BHK");
  const [roomLights, setRoomLights] = useState(DEFAULT_LIGHTS);
  const [dimmingLevel, setDimmingLevel] = useState(90);
  const [fanOn, setFanOn] = useState(true);
  const [curtainOpenPct, setCurtainOpenPct] = useState(65);
  const [presenceActive, setPresenceActive] = useState(true);
  const [doorOpen, setDoorOpen] = useState(false);
  const [showWifiMesh, setShowWifiMesh] = useState(true);
  const [vdpRinging, setVdpRinging] = useState(false);

  const activePkg =
    PACKAGES_CATALOG.find((p) => p.homeType === homeType) ||
    PACKAGES_CATALOG[0];

  const isMediumOrAbove = homeType === "3BHK" || homeType === "4BHK";
  const isHighEnd = homeType === "4BHK";

  const toggleRoomLight = (roomId) => {
    setRoomLights((prev) => ({
      ...prev,
      [roomId]: !(prev[roomId] ?? true),
    }));
  };

  const handlePresenceToggle = (val) => {
    setPresenceActive(val);
    if (val) {
      setRoomLights((prev) => ({
        ...prev,
        living: true,
        "bed-1": true,
      }));
    }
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
          <div className="mt-5">
            <ScrollTextReveal
              text={APP_SHOWCASE_CONTENT.revealParagraph}
              className="font-display text-2xl font-medium leading-[1.28] tracking-[-0.025em] sm:text-4xl md:text-5xl md:leading-[1.18]"
            />
          </div>
        </div>

        {/* 2BHK / 3BHK / 4BHK Tier Switcher Header */}
        <div className="mt-20 border-t border-neutral-200 pt-14 lg:mt-24 lg:pt-16">
          <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="text-section-display font-display font-semibold text-black">
                {APP_SHOWCASE_CONTENT.heading}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-neutral-600 sm:text-base">
                {activePkg.summary}
              </p>
            </div>

            {/* 2BHK / 3BHK / 4BHK Mode Buttons */}
            <div
              role="tablist"
              aria-label="Select property floorplan simulation"
              className="grid grid-cols-3 gap-2 sm:inline-flex"
            >
              {PACKAGES_CATALOG.map((pkg) => {
                const active = pkg.homeType === homeType;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setHomeType(pkg.homeType);
                      if (pkg.homeType === "2BHK") setVdpRinging(false);
                    }}
                    className={`rounded-xl border px-4 py-2.5 text-left transition-all ${
                      active
                        ? "border-black bg-black text-white shadow-sm"
                        : "border-neutral-200 bg-white text-black hover:border-neutral-400"
                    }`}
                  >
                    <p className="font-display text-sm font-semibold">
                      {pkg.homeType}
                    </p>
                    <p
                      className={`font-mono text-[10px] uppercase tracking-wider ${
                        active ? "text-neutral-300" : "text-neutral-500"
                      }`}
                    >
                      {pkg.id === "high-end" ? "High-End" : pkg.id} · {pkg.priceFormatted}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2-Column Simulator + Tactile Hardware Control Deck */}
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* LEFT: Tactile Hardware Controller */}
            <div className="space-y-4 rounded-3xl border border-neutral-200 bg-white p-5 sm:p-6 lg:col-span-5">
              <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
                <div>
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-neutral-500">
                    {activePkg.name}
                  </p>
                  <p className="font-display text-lg font-semibold text-black">
                    {activePkg.priceFormatted}
                  </p>
                </div>
                <span className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-black">
                  {homeType}
                </span>
              </div>

              {/* Lighting & Ceiling Fan */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between rounded-xl border border-neutral-200 px-3.5 py-2.5">
                  <span className="flex items-center gap-2 text-xs font-medium text-black">
                    <Lightbulb className="h-3.5 w-3.5" />
                    All Living &amp; Suite Lights
                  </span>
                  <Switch
                    checked={Boolean(roomLights.living && roomLights["bed-1"])}
                    onCheckedChange={(checked) =>
                      setRoomLights({
                        living: checked,
                        "bed-1": checked,
                        "bed-2": checked,
                        "bed-3": checked,
                        "bed-4": checked,
                        entry: checked,
                      })
                    }
                    aria-label="Toggle all lights"
                  />
                </div>

                <div className="flex items-center justify-between rounded-xl border border-neutral-200 px-3.5 py-2.5">
                  <span className="flex items-center gap-2 text-xs font-medium text-black">
                    <Fan className="h-3.5 w-3.5" />
                    Room Ceiling Fans
                  </span>
                  <Switch
                    checked={fanOn}
                    onCheckedChange={setFanOn}
                    aria-label="Toggle ceiling fans"
                  />
                </div>
              </div>

              {/* DALI Lighting Dimming (High-End 4BHK) */}
              <div
                className={`rounded-xl border border-neutral-200 p-3.5 transition-opacity ${
                  isHighEnd ? "opacity-100" : "opacity-55"
                }`}
              >
                <div className="mb-1 flex items-center justify-between">
                  <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-black">
                    DALI Lighting Gateway
                  </span>
                  <span className="font-mono text-[10px] text-neutral-500">
                    {isHighEnd ? `${dimmingLevel}%` : "4BHK High-End"}
                  </span>
                </div>
                <Slider
                  min={15}
                  max={100}
                  step={5}
                  disabled={!isHighEnd}
                  value={[dimmingLevel]}
                  aria-label="DALI lighting dimming level"
                  onValueChange={([v]) => setDimmingLevel(v)}
                />
              </div>

              {/* Motorized Curtains (Medium 3BHK & High-End 4BHK) */}
              <div
                className={`rounded-xl border border-neutral-200 p-3.5 transition-opacity ${
                  isMediumOrAbove ? "opacity-100" : "opacity-55"
                }`}
              >
                <div className="mb-1 flex items-center justify-between">
                  <span className="flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-wider text-black">
                    <Blinds className="h-3.5 w-3.5" />
                    Motorized Curtains ({homeType === "4BHK" ? "2" : homeType === "3BHK" ? "1" : "0"})
                  </span>
                  <span className="font-mono text-[10px] text-neutral-500">
                    {isMediumOrAbove ? `${curtainOpenPct}% Open` : "3BHK+"}
                  </span>
                </div>
                <Slider
                  min={0}
                  max={100}
                  step={5}
                  disabled={!isMediumOrAbove}
                  value={[curtainOpenPct]}
                  aria-label="Motorized curtain open percentage"
                  onValueChange={([v]) => setCurtainOpenPct(v)}
                />
              </div>

              {/* Sensors, VDP & WiFi Mesh Toggles */}
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setDoorOpen((d) => !d)}
                  className={`rounded-xl border p-3 text-left transition-colors ${
                    doorOpen
                      ? "border-black bg-black text-white"
                      : "border-neutral-200 bg-white text-black hover:border-black"
                  }`}
                >
                  <DoorOpen className="h-4 w-4" />
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-wider opacity-75">
                    Door Sensor
                  </p>
                  <p className="text-xs font-semibold">
                    {doorOpen ? "Open Alert" : "Closed"}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setShowWifiMesh((w) => !w)}
                  className={`rounded-xl border p-3 text-left transition-colors ${
                    showWifiMesh
                      ? "border-black bg-black text-white"
                      : "border-neutral-200 bg-white text-black hover:border-black"
                  }`}
                >
                  <Wifi className="h-4 w-4" />
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-wider opacity-75">
                    WiFi Mesh
                  </p>
                  <p className="text-xs font-semibold">
                    {homeType === "4BHK" ? "3 APs" : homeType === "3BHK" ? "2 APs" : "1 AP"}
                  </p>
                </button>

                <button
                  type="button"
                  disabled={!isMediumOrAbove}
                  onClick={() => handlePresenceToggle(!presenceActive)}
                  className={`rounded-xl border p-3 text-left transition-colors disabled:opacity-45 ${
                    isMediumOrAbove && presenceActive
                      ? "border-black bg-neutral-900 text-white"
                      : "border-neutral-200 bg-white text-black hover:border-black"
                  }`}
                >
                  <Radar className="h-4 w-4" />
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-wider opacity-75">
                    Presence
                  </p>
                  <p className="text-xs font-semibold">
                    {isMediumOrAbove ? (presenceActive ? "Active" : "Idle") : "3BHK+"}
                  </p>
                </button>

                <button
                  type="button"
                  disabled={!isMediumOrAbove}
                  onClick={() => setVdpRinging((v) => !v)}
                  className={`rounded-xl border p-3 text-left transition-colors disabled:opacity-45 ${
                    isMediumOrAbove && vdpRinging
                      ? "border-accent bg-accent text-white"
                      : "border-neutral-200 bg-white text-black hover:border-black"
                  }`}
                >
                  <PhoneCall className="h-4 w-4" />
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-wider opacity-75">
                    Video Door
                  </p>
                  <p className="text-xs font-semibold">
                    {isMediumOrAbove ? (vdpRinging ? "Ringing" : "Test Bell") : "3BHK+"}
                  </p>
                </button>
              </div>

              <div className="pt-2">
                <Button
                  className="w-full"
                  onClick={() =>
                    onOpenQuote(
                      homeType,
                      `Simulated ${homeType} ${activePkg.name} (${activePkg.priceFormatted})`
                    )
                  }
                >
                  Request Quote for {homeType}
                </Button>
              </div>
            </div>

            {/* RIGHT: Architectural 2BHK / 3BHK / 4BHK Blueprint */}
            <div className="lg:col-span-7">
              <HomeFloorSimulator
                homeType={homeType}
                roomLights={roomLights}
                dimmingLevel={dimmingLevel}
                fanOn={fanOn}
                curtainOpenPct={curtainOpenPct}
                presenceActive={isMediumOrAbove && presenceActive}
                doorOpen={doorOpen}
                showWifiMesh={showWifiMesh}
                vdpRinging={isMediumOrAbove && vdpRinging}
                onToggleRoomLight={toggleRoomLight}
              />

              <ul className="mt-6 grid grid-cols-1 gap-x-8 gap-y-2.5 border-t border-neutral-200 pt-5 sm:grid-cols-2">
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
      </div>
    </section>
  );
}
