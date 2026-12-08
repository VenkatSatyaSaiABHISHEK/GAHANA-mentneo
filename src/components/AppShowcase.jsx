import { useState } from "react";
import {
  Blinds,
  DoorOpen,
  Fan,
  Lightbulb,
  PhoneCall,
  Radar,
  Sun,
} from "lucide-react";
import { APP_SHOWCASE_CONTENT, PACKAGES_CATALOG } from "../data/content";
import { Switch } from "./ui/switch";
import { Slider } from "./ui/slider";
import { Button } from "./ui/button";
import { HomeFloorSimulator } from "./common/HomeFloorSimulator";
import { TierSelector } from "./common/TierSelector";

const HARDWARE_ALLOCATION = {
  "2BHK": "2 Controllers · 1 Relay Module · 1 Gateway · 1 PoE · 1 WiFi AP · 1 Door Sensor",
  "3BHK": "4 Controllers · 2 Relay Modules · Touch Panel · 2 Presence · 1 Curtain · VDP · 2 APs",
  "4BHK": "6 Controllers · 4 Relays · DALI Gateway · Touch Panel · 4 Presence · 2 Curtains · 3 APs",
};

const FAN_STEPS = [0, 1, 2, 3, 4, 5];

export function AppShowcase({ onOpenQuote }) {
  const [homeType, setHomeType] = useState("2BHK");
  const [roomLights, setRoomLights] = useState({
    living: true,
    "bed-1": true,
    "bed-2": false,
    "bed-3": false,
    "bed-4": false,
    entry: true,
  });
  const [dimmingLevel, setDimmingLevel] = useState(90);
  const [fanSpeed, setFanSpeed] = useState(3);
  const [curtainOpenPct, setCurtainOpenPct] = useState(65);
  const [presenceActive, setPresenceActive] = useState(false);
  const [doorOpen, setDoorOpen] = useState(false);
  const [showWifiMesh, setShowWifiMesh] = useState(false);
  const [vdpRinging, setVdpRinging] = useState(false);

  const activePkg =
    PACKAGES_CATALOG.find((p) => p.homeType === homeType) || PACKAGES_CATALOG[0];

  const isMediumOrAbove = homeType === "3BHK" || homeType === "4BHK";
  const isHighEnd = homeType === "4BHK";

  const activeRoomKeys =
    homeType === "2BHK"
      ? ["living", "bed-1", "bed-2", "entry"]
      : homeType === "3BHK"
      ? ["living", "bed-1", "bed-2", "bed-3", "entry"]
      : ["living", "bed-1", "bed-2", "bed-3", "bed-4", "entry"];

  const activeLitCount = activeRoomKeys.filter((k) => Boolean(roomLights[k])).length;
  const allRoomsLit = activeLitCount === activeRoomKeys.length;

  const toggleRoomLight = (roomId) => {
    setRoomLights((prev) => ({ ...prev, [roomId]: !prev[roomId] }));
  };

  const handlePresenceToggle = (next) => {
    setPresenceActive(next);
    if (next) {
      setRoomLights((prev) => ({
        ...prev,
        living: true,
        "bed-1": true,
      }));
    }
  };

  const handleSelectHomeType = (nextType) => {
    setHomeType(nextType);
    if (nextType === "2BHK") {
      setVdpRinging(false);
      setPresenceActive(false);
    }
  };

  return (
    <section
      id="app"
      className="border-t border-neutral-200 bg-white py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        {/* Section Intro & Unified Tier Tabs */}
        <div className="flex flex-col justify-between gap-8 border-b border-neutral-200 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-sans text-xs font-medium uppercase tracking-[0.08em] text-neutral-500">
              {APP_SHOWCASE_CONTENT.eyebrow}
            </p>
            <h2 className="text-section-display mt-2 font-display font-medium text-black">
              {APP_SHOWCASE_CONTENT.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
              {APP_SHOWCASE_CONTENT.subheading}
            </p>
          </div>

          <TierSelector
            value={homeType}
            onChange={handleSelectHomeType}
            ariaLabel="Select home layout simulation"
            className="w-full lg:w-auto lg:min-w-[440px]"
          />
        </div>

        {/* 2-Column Tactile Hardware Console + Architectural Floorplan */}
        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* LEFT: Tactile Hardware Controller */}
          <div className="space-y-4 rounded-lg border border-neutral-200 bg-stone/60 p-5 sm:p-6 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
              <div>
                <p className="font-mono text-[11px] font-medium text-neutral-500">
                  {homeType} CONTROL CONSOLE
                </p>
                <p className="font-display text-base font-medium text-black">
                  {activeLitCount}/{activeRoomKeys.length} Rooms Illuminated
                </p>
              </div>
              <span className="font-mono text-xs tabular-nums text-neutral-700">
                {activePkg.priceFormatted}
              </span>
            </div>

            {/* All Room Lights Rocker */}
            <div className="flex items-center justify-between rounded-[6px] border border-neutral-200 bg-white px-3.5 py-2.5">
              <span className="flex items-center gap-2 text-xs font-medium text-black">
                <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                All Room Lights
              </span>
              <Switch
                checked={allRoomsLit}
                aria-label="Toggle all room lights"
                onCheckedChange={(checked) => {
                  const nextState = {};
                  activeRoomKeys.forEach((k) => {
                    nextState[k] = checked;
                  });
                  setRoomLights((prev) => ({ ...prev, ...nextState }));
                }}
              />
            </div>

            {/* Stepped Ceiling Fan Speed Regulator (0 - 5) */}
            <div className="rounded-[6px] border border-neutral-200 bg-white px-3.5 py-3">
              <div className="flex items-center justify-between text-xs font-medium text-black">
                <span className="flex items-center gap-2">
                  <Fan className="h-3.5 w-3.5" aria-hidden="true" />
                  Ceiling Fan Speed
                </span>
                <span className="font-mono text-[11px] tabular-nums text-neutral-600">
                  {fanSpeed === 0 ? "Off" : `Step ${fanSpeed} / 5`}
                </span>
              </div>
              <div
                role="radiogroup"
                aria-label="Ceiling fan speed step"
                className="mt-2.5 grid grid-cols-6 gap-1.5"
              >
                {FAN_STEPS.map((step) => {
                  const active = fanSpeed === step;
                  return (
                    <button
                      key={step}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setFanSpeed(step)}
                      className={`h-8 rounded-[4px] border font-mono text-xs tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black ${
                        active
                          ? "border-neutral-950 bg-neutral-950 font-medium text-white"
                          : "border-neutral-200 bg-stone/50 text-neutral-700 hover:border-neutral-400"
                      }`}
                    >
                      {step === 0 ? "Off" : step}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* DALI Architectural Lighting Dimmer (4BHK High-End) */}
            <div
              className={`rounded-[6px] border border-neutral-200 bg-white px-3.5 py-2.5 transition-opacity ${
                isHighEnd ? "opacity-100" : "opacity-55"
              }`}
            >
              <div className="flex items-center justify-between text-xs font-medium text-black">
                <span className="flex items-center gap-2">
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                  DALI Ceiling Dimming
                </span>
                <span className="font-mono text-[11px] tabular-nums text-neutral-500">
                  {isHighEnd ? `${dimmingLevel}%` : "4BHK package"}
                </span>
              </div>
              <Slider
                min={10}
                max={100}
                step={5}
                disabled={!isHighEnd}
                aria-label="DALI lighting dimming percentage"
                value={[dimmingLevel]}
                onValueChange={([v]) => setDimmingLevel(v)}
              />
            </div>

            {/* Motorized Curtain Slider (3BHK & 4BHK) */}
            <div
              className={`rounded-[6px] border border-neutral-200 bg-white px-3.5 py-2.5 transition-opacity ${
                isMediumOrAbove ? "opacity-100" : "opacity-55"
              }`}
            >
              <div className="flex items-center justify-between text-xs font-medium text-black">
                <span className="flex items-center gap-2">
                  <Blinds className="h-3.5 w-3.5" aria-hidden="true" />
                  Motorized Curtains
                </span>
                <span className="font-mono text-[11px] tabular-nums text-neutral-500">
                  {isMediumOrAbove ? `${curtainOpenPct}% Open` : "3BHK / 4BHK"}
                </span>
              </div>
              <Slider
                min={0}
                max={100}
                step={5}
                disabled={!isMediumOrAbove}
                aria-label="Motorized curtain position"
                value={[curtainOpenPct]}
                onValueChange={([v]) => setCurtainOpenPct(v)}
              />
            </div>

            {/* Entry Door, Presence & Video Door Controls */}
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                aria-pressed={doorOpen}
                onClick={() => setDoorOpen((d) => !d)}
                className={`rounded-[6px] border p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black ${
                  doorOpen
                    ? "border-neutral-950 bg-neutral-950 text-white"
                    : "border-neutral-200 bg-white text-black hover:border-neutral-950"
                }`}
              >
                <DoorOpen className="h-4 w-4" aria-hidden="true" />
                <p className="mt-2 font-mono text-[10px] text-neutral-500">
                  Door Contact
                </p>
                <p className="text-xs font-medium">
                  {doorOpen ? "Open Alert" : "Closed"}
                </p>
              </button>

              <button
                type="button"
                disabled={!isMediumOrAbove}
                aria-pressed={isMediumOrAbove && presenceActive}
                onClick={() => handlePresenceToggle(!presenceActive)}
                className={`rounded-[6px] border p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black disabled:cursor-not-allowed disabled:opacity-45 ${
                  isMediumOrAbove && presenceActive
                    ? "border-neutral-950 bg-neutral-950 text-white"
                    : "border-neutral-200 bg-white text-black hover:enabled:border-neutral-950"
                }`}
              >
                <Radar className="h-4 w-4" aria-hidden="true" />
                <p className="mt-2 font-mono text-[10px] text-neutral-500">
                  Presence
                </p>
                <p className="text-xs font-medium">
                  {isMediumOrAbove ? (presenceActive ? "Active" : "Idle") : "3BHK+"}
                </p>
              </button>

              <button
                type="button"
                disabled={!isMediumOrAbove}
                aria-pressed={isMediumOrAbove && vdpRinging}
                onClick={() => setVdpRinging((v) => !v)}
                className={`rounded-[6px] border p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black disabled:cursor-not-allowed disabled:opacity-45 ${
                  isMediumOrAbove && vdpRinging
                    ? "border-neutral-950 bg-neutral-950 text-white"
                    : "border-neutral-200 bg-white text-black hover:enabled:border-neutral-950"
                }`}
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                <p className="mt-2 font-mono text-[10px] text-neutral-500">
                  Video Door
                </p>
                <p className="text-xs font-medium">
                  {isMediumOrAbove ? (vdpRinging ? "Ringing" : "Test Bell") : "3BHK+"}
                </p>
              </button>
            </div>

            <div className="pt-1">
              <Button
                className="w-full"
                onClick={() =>
                  onOpenQuote(
                    homeType,
                    `${activePkg.name} (${homeType} · ${activePkg.priceFormatted})`
                  )
                }
              >
                Get {homeType} Quote
              </Button>
            </div>
          </div>

          {/* RIGHT: Architectural 2BHK / 3BHK / 4BHK Blueprint */}
          <div className="lg:col-span-7">
            <HomeFloorSimulator
              homeType={homeType}
              roomLights={roomLights}
              dimmingLevel={dimmingLevel}
              fanSpeed={fanSpeed}
              curtainOpenPct={curtainOpenPct}
              presenceActive={presenceActive}
              doorOpen={doorOpen}
              showWifiMesh={showWifiMesh}
              onToggleWifiMesh={() => setShowWifiMesh((w) => !w)}
              vdpRinging={vdpRinging}
              onToggleRoomLight={toggleRoomLight}
            />

            {/* Dynamic Hardware Allocation Bar */}
            <div className="mt-4 rounded-lg border border-neutral-200 bg-stone/60 px-4 py-3.5">
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.06em] text-neutral-500">
                Included in {homeType} {activePkg.name}
              </p>
              <p className="mt-1 font-mono text-xs tabular-nums text-black">
                {HARDWARE_ALLOCATION[homeType]}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
