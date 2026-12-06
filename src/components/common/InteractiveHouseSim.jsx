import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Maximize2, Minimize2, Video } from "lucide-react";
import { useReducedMotion } from "../../hooks/useReducedMotion";

const CAMERA_FEED_VIEWS = {
  living: {
    label: "Living Room Camera",
    image: "/images/hero-family-lights.webp",
    alt: "Live camera view of Living Room with smart lighting",
  },
  bedroom: {
    label: "Bedroom Fan & Light View",
    image: "/images/fan-control.webp",
    alt: "Live camera view of Bedroom ceiling fan control",
  },
  entry: {
    label: "Front Entry Door Camera",
    image: "/images/door-sensor.webp",
    alt: "Live camera view of Front Door and smart sensor",
  },
  exterior: {
    label: "Exterior Wi-Fi Camera",
    image: "/images/security-camera.webp",
    alt: "Live exterior Wi-Fi security camera monitoring the home",
  },
};

/**
 * Interactive Soft-3D Smart House simulation driven live by the Gahana Mobile App.
 * Uses generated matte-clay transparent layers (no 2D wireframe boxes) plus circular
 * camera lens zoom per room.
 */
export function InteractiveHouseSim({
  livingLight,
  bedroomLight,
  fanOn,
  doorOpen,
  zoomedCamera,
  onZoomCamera,
}) {
  const containerRef = useRef(null);
  const fanRef = useRef(null);
  const doorRef = useRef(null);
  const camRef = useRef(null);
  const reducedMotion = useReducedMotion();

  // Spin soft-3D bedroom fan blades smoothly when fanOn is true
  useEffect(() => {
    if (!fanRef.current) return undefined;
    if (reducedMotion || !fanOn) {
      gsap.killTweensOf(fanRef.current);
      gsap.set(fanRef.current, { scaleX: 1 });
      return undefined;
    }
    const tween = gsap.to(fanRef.current, {
      scaleX: 0.16,
      duration: 0.34,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
    return () => tween.kill();
  }, [fanOn, reducedMotion]);

  // Animate soft-3D front door open/close
  useEffect(() => {
    if (!doorRef.current) return;
    gsap.to(doorRef.current, {
      scaleX: doorOpen ? 0.3 : 1,
      skewY: doorOpen ? -7 : 0,
      duration: reducedMotion ? 0.15 : 0.55,
      ease: "power3.inOut",
    });
  }, [doorOpen, reducedMotion]);

  // Subtle exterior camera pan
  useEffect(() => {
    if (reducedMotion || !camRef.current) return undefined;
    const tween = gsap.fromTo(
      camRef.current,
      { rotation: -7 },
      { rotation: 7, duration: 2.8, repeat: -1, yoyo: true, ease: "sine.inOut" }
    );
    return () => tween.kill();
  }, [reducedMotion]);

  const activeFeed = zoomedCamera ? CAMERA_FEED_VIEWS[zoomedCamera] : null;

  return (
    <div ref={containerRef} className="relative mx-auto w-full max-w-[540px] select-none">
      <div className="relative aspect-square w-full overflow-hidden rounded-3xl bg-white">
        {/* Base Soft-3D Cutaway House */}
        <img
          src="/images/house-base.webp"
          alt="Interactive soft 3D smart home simulation"
          decoding="async"
          className={`h-full w-full object-contain transition-all duration-700 ${
            activeFeed ? "scale-110 opacity-15 blur-sm" : "scale-100 opacity-100"
          }`}
        />

        {/* Living Room Pendant Glows */}
        <img
          src="/images/house-light-glow.webp"
          alt=""
          aria-hidden="true"
          style={{ left: "19.5%", top: "67.8%", width: "23.4%" }}
          className={`pointer-events-none absolute transition-opacity duration-500 ${
            livingLight ? "opacity-95" : "opacity-0"
          }`}
        />
        <img
          src="/images/house-light-glow.webp"
          alt=""
          aria-hidden="true"
          style={{ left: "25.5%", top: "65.6%", width: "23.4%" }}
          className={`pointer-events-none absolute transition-opacity duration-500 ${
            livingLight ? "opacity-90" : "opacity-0"
          }`}
        />

        {/* Bedroom Ambient Light Halo */}
        <div
          aria-hidden="true"
          style={{ left: "18%", top: "36%", width: "36%", height: "22%" }}
          className={`pointer-events-none absolute rounded-full bg-blue-400/20 blur-2xl transition-opacity duration-500 ${
            bedroomLight ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Bedroom Ceiling Fan Blades */}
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
          className="pointer-events-none absolute"
        />

        {/* Entry Front Door Panel */}
        <div
          style={{
            left: "65.8%",
            top: "65.8%",
            width: "11.8%",
            height: "22.2%",
            perspective: "420px",
          }}
          className="pointer-events-none absolute"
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

        {/* Door Sensor LED & Notification Pill */}
        <span
          aria-hidden="true"
          style={{ left: "79.1%", top: "66.3%" }}
          className={`pointer-events-none absolute h-2.5 w-2.5 rounded-full transition-all duration-300 ${
            doorOpen ? "bg-accent ring-4 ring-accent/30 scale-110" : "bg-neutral-400"
          }`}
        />
        <div
          aria-hidden="true"
          style={{ left: "62%", top: "57%" }}
          className={`pointer-events-none absolute z-10 flex items-center gap-1.5 rounded-full bg-black px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-white shadow-lg transition-all duration-300 ${
            doorOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          <span>Door Open</span>
        </div>

        {/* Exterior Swinging Camera */}
        <div
          style={{ left: "90.4%", top: "37.2%", width: "4.9%" }}
          className="pointer-events-none absolute"
        >
          <img
            ref={camRef}
            src="/images/house-camera.webp"
            alt=""
            aria-hidden="true"
            style={{ transformOrigin: "25% 85%" }}
            className="w-full h-auto"
          />
        </div>

        {/* Circular Camera Lens Zoom Overlay */}
        {activeFeed && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-4">
            <div className="relative h-64 w-64 overflow-hidden rounded-full border-2 border-black bg-white shadow-[0_30px_70px_-15px_rgba(0,0,0,0.22)] sm:h-80 sm:w-80">
              <img
                src={activeFeed.image}
                alt={activeFeed.alt}
                className="h-full w-full scale-105 object-contain p-6"
              />
              <div className="absolute left-1/2 top-5 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-black px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
                <span>LIVE CAM</span>
              </div>
              <button
                type="button"
                onClick={() => onZoomCamera(null)}
                className="absolute bottom-5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-wider text-black shadow-sm transition-colors hover:border-black"
              >
                <Minimize2 className="h-3 w-3" />
                <span>Zoom Out</span>
              </button>
            </div>
            <p className="mt-4 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-black">
              {activeFeed.label}
            </p>
          </div>
        )}
      </div>

      {/* Minimal Camera View Selector Row (Unboxed, thin hairline) */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-neutral-200 pt-4">
        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-neutral-500">
          Camera room zoom
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          {Object.entries(CAMERA_FEED_VIEWS).map(([key, item]) => {
            const active = zoomedCamera === key;
            return (
              <button
                key={key}
                type="button"
                aria-label={`Zoom ${item.label}`}
                onClick={() => onZoomCamera(active ? null : key)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider transition-colors ${
                  active
                    ? "border-black bg-black text-white"
                    : "border-neutral-200 bg-white text-neutral-700 hover:border-black hover:text-black"
                }`}
              >
                <Video className="h-3 w-3" />
                <span>{key}</span>
              </button>
            );
          })}
          {zoomedCamera && (
            <button
              type="button"
              onClick={() => onZoomCamera(null)}
              aria-label="Reset camera zoom"
              className="inline-flex items-center gap-1 rounded-full border border-neutral-300 bg-white px-2.5 py-1 font-mono text-[10px] uppercase text-black hover:bg-neutral-100"
            >
              <Maximize2 className="h-3 w-3" />
              <span>Full</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
