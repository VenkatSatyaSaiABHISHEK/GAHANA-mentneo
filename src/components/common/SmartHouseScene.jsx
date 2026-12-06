import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { RotateCcw } from "lucide-react";
import { useReducedMotion } from "../../hooks/useReducedMotion";

/**
 * Soft-3D Cutaway Smart House composed from generated transparent WebP layers
 * and animated via GSAP timeline:
 * - Intro video-style camera angle starting zoomed into the glowing smart light and zooming out
 * - Living room pendant lights fade on sequentially with volumetric glow
 * - Bedroom ceiling fan blades spin continuously around ceiling hub
 * - Front door swings open, sensor pulses, notification badge pops, then closes
 * - Exterior security camera pans slowly with pulsing LIVE status dot
 * - Scroll-linked highlighting dims non-matching parts when activeZone is specified
 */
export function SmartHouseScene({
  activeZone = "all",
  compact = false,
  className = "",
}) {
  const containerRef = useRef(null);
  const cameraZoomRef = useRef(null);
  const fanRef = useRef(null);
  const cameraRef = useRef(null);
  const lightLeftRef = useRef(null);
  const lightRightRef = useRef(null);
  const doorRef = useRef(null);
  const notifRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [replaySeed, setReplaySeed] = useState(0);

  const [phoneState, setPhoneState] = useState({
    lights: true,
    fan: true,
    doorOpen: false,
    live: true,
  });

  useEffect(() => {
    if (reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      // 0. Intro video-style camera zoom-out from the living room pendant light
      if (!compact && cameraZoomRef.current) {
        gsap.fromTo(
          cameraZoomRef.current,
          {
            scale: 1.75,
            transformOrigin: "30% 68%",
          },
          {
            scale: 1,
            duration: 1.7,
            ease: "power3.inOut",
          }
        );
      }

      // 1. Continuous smooth 3D-perspective fan blade spin
      if (fanRef.current) {
        gsap.to(fanRef.current, {
          scaleX: 0.16,
          duration: 0.36,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      // 2. Slow smooth security camera panning
      if (cameraRef.current) {
        gsap.fromTo(
          cameraRef.current,
          { rotation: -8 },
          {
            rotation: 8,
            duration: 2.8,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          }
        );
      }

      // 3. Coordinated explainer timeline (lights -> door open + alert -> door close)
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.8 });

      tl.set([lightLeftRef.current, lightRightRef.current], { opacity: 0 })
        .set(notifRef.current, { opacity: 0, y: 8, scale: 0.9 })
        .call(() =>
          setPhoneState({ lights: false, fan: true, doorOpen: false, live: true })
        )
        // Lights turn on right at start of zoom-out
        .to(lightLeftRef.current, {
          opacity: 0.95,
          duration: 0.55,
          ease: "power2.out",
        })
        .call(() => setPhoneState((s) => ({ ...s, lights: true })))
        .to(
          lightRightRef.current,
          { opacity: 0.9, duration: 0.55, ease: "power2.out" },
          "+=0.25"
        )
        // Door swings open + notification pops up
        .to(
          doorRef.current,
          {
            scaleX: 0.28,
            skewY: -7,
            duration: 0.65,
            ease: "power3.inOut",
          },
          "+=0.6"
        )
        .call(() => setPhoneState((s) => ({ ...s, doorOpen: true })))
        .to(
          notifRef.current,
          { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: "back.out(1.4)" },
          "-=0.25"
        )
        // Hold briefly then close door
        .to(
          notifRef.current,
          { opacity: 0, y: -4, duration: 0.35, ease: "power2.in" },
          "+=1.6"
        )
        .to(
          doorRef.current,
          {
            scaleX: 1,
            skewY: 0,
            duration: 0.65,
            ease: "power3.inOut",
          },
          "-=0.15"
        )
        .call(() => setPhoneState((s) => ({ ...s, doorOpen: false })))
        .to({}, { duration: 1.4 });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion, compact, replaySeed]);

  const isAll = activeZone === "all";
  const layerOpacity = (zones) => {
    if (isAll) return "opacity-100";
    if (Array.isArray(zones)) {
      return zones.includes(activeZone) ? "opacity-100" : "opacity-25";
    }
    return activeZone === zones ? "opacity-100" : "opacity-25";
  };

  return (
    <div
      ref={containerRef}
      className={`relative mx-auto aspect-square w-full overflow-hidden rounded-3xl select-none ${className}`}
    >
      {/* Video-angle zoom stage */}
      <div ref={cameraZoomRef} className="relative h-full w-full will-change-transform">
        {/* Base Soft-3D Cutaway House */}
        <img
          src="/images/house-base.webp"
          alt="Soft 3D architectural cutaway view of a modern two-story Mentneo Gahana smart home"
          decoding="async"
          className={`h-full w-full object-contain transition-opacity duration-500 ${
            isAll ? "opacity-100" : "opacity-65"
          }`}
        />

        {/* Animated Light Glows (Living Room Pendants) */}
        <img
          ref={lightLeftRef}
          src="/images/house-light-glow.webp"
          alt=""
          aria-hidden="true"
          style={{ left: "19.5%", top: "67.8%", width: "23.4%" }}
          className={`pointer-events-none absolute transition-opacity duration-500 ${
            reducedMotion ? "opacity-90" : ""
          } ${layerOpacity("lights")}`}
        />
        <img
          ref={lightRightRef}
          src="/images/house-light-glow.webp"
          alt=""
          aria-hidden="true"
          style={{ left: "25.5%", top: "65.6%", width: "23.4%" }}
          className={`pointer-events-none absolute transition-opacity duration-500 ${
            reducedMotion ? "opacity-85" : ""
          } ${layerOpacity("lights")}`}
        />

        {/* Animated Bedroom Ceiling Fan Blades */}
        <img
          ref={fanRef}
          src="/images/house-fan-blades.webp"
          alt=""
          aria-hidden="true"
          style={{
            left: "40.2%",
            top: "35.6%",
            width: "19.6%",
            transformOrigin: "50% 50%",
          }}
          className={`pointer-events-none absolute transition-opacity duration-500 ${layerOpacity(
            "fans"
          )}`}
        />

        {/* Animated Front Door Panel (hinged inside doorway cutout) */}
        <div
          style={{
            left: "65.8%",
            top: "65.8%",
            width: "11.8%",
            height: "22.2%",
            perspective: "420px",
          }}
          className={`pointer-events-none absolute transition-opacity duration-500 ${layerOpacity(
            "door"
          )}`}
        >
          <img
            ref={doorRef}
            src="/images/house-door.webp"
            alt=""
            aria-hidden="true"
            style={{ transformOrigin: "left center" }}
            className="h-full w-full rounded-[4px] object-cover shadow-inner"
          />
        </div>

        {/* Door Sensor Pulse Dot */}
        <span
          aria-hidden="true"
          style={{ left: "79.1%", top: "66.3%" }}
          className={`pointer-events-none absolute h-2 w-2 rounded-full transition-all duration-300 ${
            phoneState.doorOpen || activeZone === "door"
              ? "bg-accent ring-4 ring-accent/25 scale-110"
              : "bg-accent/50"
          }`}
        />

        {/* Controller Hub LED & Zone Highlight Ring */}
        <span
          aria-hidden="true"
          style={{ left: "52.2%", top: "74.0%" }}
          className={`pointer-events-none absolute h-2 w-2 rounded-full bg-accent transition-all duration-300 ${
            activeZone === "controller" ? "ring-4 ring-accent/30 scale-125" : ""
          }`}
        />

        {/* Door Open Notification Pill */}
        {!compact && (
          <div
            ref={notifRef}
            aria-hidden="true"
            style={{ left: "63%", top: "58%" }}
            className="pointer-events-none absolute z-10 flex items-center gap-1.5 rounded-full bg-black px-2.5 py-1 text-[10px] font-mono font-medium uppercase tracking-wider text-white shadow-lg opacity-0"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span>Door Open</span>
          </div>
        )}

        {/* Animated Exterior Security Camera */}
        <div
          style={{
            left: "90.4%",
            top: "37.2%",
            width: "4.9%",
          }}
          className={`pointer-events-none absolute transition-opacity duration-500 ${layerOpacity(
            "camera"
          )}`}
        >
          <img
            ref={cameraRef}
            src="/images/house-camera.webp"
            alt=""
            aria-hidden="true"
            style={{ transformOrigin: "25% 85%" }}
            className="w-full h-auto"
          />
        </div>

        {/* Camera LIVE Indicator */}
        {!compact && (
          <div
            aria-hidden="true"
            style={{ left: "84.5%", top: "31.5%" }}
            className={`pointer-events-none absolute flex items-center gap-1 rounded-full border border-neutral-200 bg-white/95 px-2 py-0.5 text-[9px] font-mono font-semibold tracking-widest text-black shadow-sm transition-opacity duration-500 ${layerOpacity(
              "camera"
            )}`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
            <span>LIVE</span>
          </div>
        )}
      </div>

      {/* Outside Mini Phone Status Mirror */}
      {!compact && (
        <div
          aria-hidden="true"
          style={{ right: "2%", bottom: "11%" }}
          className={`pointer-events-none absolute z-10 hidden w-28 rounded-2xl border border-neutral-200 bg-white/95 p-2.5 shadow-[0_14px_30px_-8px_rgba(0,0,0,0.12)] backdrop-blur-sm sm:block transition-opacity duration-500 ${layerOpacity(
            "phone"
          )}`}
        >
          <div className="mb-1.5 flex items-center justify-between border-b border-neutral-100 pb-1">
            <span className="font-mono text-[8px] font-semibold uppercase tracking-widest text-neutral-500">
              Gahana
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          </div>
          <div className="space-y-1 font-mono text-[9px]">
            <div className="flex items-center justify-between">
              <span className="text-neutral-600">LIGHTS</span>
              <span
                className={`h-2 w-3.5 rounded-full transition-colors ${
                  phoneState.lights ? "bg-black" : "bg-neutral-300"
                }`}
              />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-neutral-600">FAN</span>
              <span
                className={`h-2 w-3.5 rounded-full transition-colors ${
                  phoneState.fan ? "bg-black" : "bg-neutral-300"
                }`}
              />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-neutral-600">DOOR</span>
              <span
                className={`text-[8px] font-semibold ${
                  phoneState.doorOpen ? "text-accent" : "text-neutral-500"
                }`}
              >
                {phoneState.doorOpen ? "OPEN" : "SHUT"}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Replay Intro Video Animation Button */}
      {!compact && !reducedMotion && (
        <button
          type="button"
          onClick={() => setReplaySeed((s) => s + 1)}
          aria-label="Replay smart house light zoom-out intro"
          className="absolute bottom-3 left-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white/95 px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-wider text-neutral-700 shadow-sm backdrop-blur-sm transition-colors hover:border-black hover:text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-black"
        >
          <RotateCcw className="h-3 w-3" />
          <span>Replay Intro</span>
        </button>
      )}
    </div>
  );
}
