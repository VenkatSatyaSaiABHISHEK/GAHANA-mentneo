import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useReducedMotion } from "../../hooks/useReducedMotion";

/**
 * Matte-3D cutaway Smart House model with warm illumination, articulated fan blades,
 * hinged front door swing, and zone focus highlighting.
 */
export function SmartHouseScene({
  activeZone = "all",
  compact = false,
  className = "",
}) {
  const containerRef = useRef(null);
  const fanRotorRef = useRef(null);
  const cameraRef = useRef(null);
  const doorRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const [lightsLit, setLightsLit] = useState(true);
  const [doorOpen, setDoorOpen] = useState(false);

  useEffect(() => {
    if (reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      if (fanRotorRef.current) {
        gsap.to(fanRotorRef.current, {
          rotation: "+=360",
          duration: 1.1,
          repeat: -1,
          ease: "none",
        });
      }

      if (cameraRef.current) {
        gsap.fromTo(
          cameraRef.current,
          { rotation: -7 },
          {
            rotation: 7,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          }
        );
      }

      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.2 });
      tl.call(() => {
        setLightsLit(true);
        setDoorOpen(false);
      })
        .to({}, { duration: 1.8 })
        .to(doorRef.current, {
          rotateY: -54,
          scaleX: 0.72,
          skewY: -5,
          duration: 0.75,
          ease: "power2.inOut",
          onStart: () => setDoorOpen(true),
        })
        .to({}, { duration: 1.6 })
        .to(doorRef.current, {
          rotateY: 0,
          scaleX: 1,
          skewY: 0,
          duration: 0.75,
          ease: "power2.inOut",
          onComplete: () => setDoorOpen(false),
        });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const isAll = activeZone === "all";
  const layerOpacity = (zone) => {
    if (isAll) return "opacity-100";
    return activeZone === zone ? "opacity-100" : "opacity-25";
  };

  return (
    <div
      ref={containerRef}
      className={`relative mx-auto w-full select-none overflow-hidden rounded-lg border border-neutral-200/80 bg-stone/60 ${
        compact ? "max-w-xs" : "max-w-[600px]"
      } ${className}`}
    >
      <div className="relative h-full w-full">
        {/* Base Matte-3D Cutaway House */}
        <img
          src="/images/house-base.webp"
          alt="Cutaway architectural view of a two-story Mentneo Gahana smart home"
          decoding="async"
          className={`h-full w-full object-contain transition-opacity duration-300 ${
            isAll ? "opacity-100" : "opacity-75"
          }`}
        />

        {/* Warm 2700K Living Room Pendant Light Cast */}
        <div
          aria-hidden="true"
          style={{
            left: "16%",
            top: "64%",
            width: "34%",
            height: "24%",
            background:
              "radial-gradient(ellipse at 50% 25%, rgba(254, 240, 138, 0.52) 0%, rgba(251, 191, 36, 0.2) 48%, rgba(251, 191, 36, 0) 78%)",
          }}
          className={`pointer-events-none absolute mix-blend-multiply transition-opacity duration-500 ${
            lightsLit || activeZone === "lights" ? "opacity-100" : "opacity-20"
          } ${layerOpacity("lights")}`}
        />

        {/* Clean Translucent Rotating Ceiling Fan Rotor (centered under ceiling downrod) */}
        <div
          aria-hidden="true"
          style={{
            left: "41.5%",
            top: "33.5%",
            width: "17%",
            aspectRatio: "1 / 0.44",
          }}
          className={`pointer-events-none absolute flex items-center justify-center transition-opacity duration-300 ${layerOpacity(
            "fans"
          )}`}
        >
          <svg
            viewBox="0 0 100 44"
            className="h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <g style={{ transform: "scaleY(0.42)", transformOrigin: "50px 22px" }}>
              <g ref={fanRotorRef} style={{ transformOrigin: "50px 22px" }}>
                <ellipse
                  cx="50"
                  cy="22"
                  rx="44"
                  ry="44"
                  fill="none"
                  stroke="rgba(17, 17, 17, 0.14)"
                  strokeDasharray="4 5"
                  strokeWidth="1.2"
                />
                <path d="M50 22 L44 -18 Q50 -22 56 -18 Z" fill="rgba(38, 38, 38, 0.72)" />
                <path d="M50 22 L85 41 Q82 47 75 45 Z" fill="rgba(38, 38, 38, 0.72)" />
                <path d="M50 22 L15 41 Q18 47 25 45 Z" fill="rgba(38, 38, 38, 0.72)" />
              </g>
            </g>
            <circle cx="50" cy="22" r="4.5" fill="#171717" />
          </svg>
        </div>

        {/* Hinged Front Entry Door Panel */}
        <div
          style={{
            left: "65.8%",
            top: "65.8%",
            width: "11.8%",
            height: "22.2%",
            perspective: "420px",
          }}
          className={`pointer-events-none absolute transition-opacity duration-300 ${layerOpacity(
            "door"
          )}`}
        >
          <img
            ref={doorRef}
            src="/images/house-door.webp"
            alt=""
            aria-hidden="true"
            style={{ transformOrigin: "left center", transformStyle: "preserve-3d" }}
            className="h-full w-full rounded-[3px] object-cover shadow-inner"
          />
        </div>

        {/* Door Frame Sensor Indicator */}
        <span
          aria-hidden="true"
          style={{ left: "78.8%", top: "66.0%" }}
          className={`pointer-events-none absolute h-2 w-2 rounded-full transition-all duration-300 ${
            doorOpen || activeZone === "door"
              ? "bg-accent ring-4 ring-accent/25"
              : "bg-neutral-400/70"
          } ${layerOpacity("door")}`}
        />

        {/* Wall Controller / Gateway Panel Highlight */}
        <span
          aria-hidden="true"
          style={{ left: "51.5%", top: "73.5%" }}
          className={`pointer-events-none absolute h-2.5 w-2.5 rounded-[2px] border border-white transition-all duration-300 ${
            activeZone === "controller" || activeZone === "phone"
              ? "bg-accent ring-4 ring-accent/30 scale-125"
              : "bg-neutral-800/75"
          } ${layerOpacity("controller")}`}
        />

        {/* Exterior Camera Articulated Head */}
        <div
          style={{
            left: "90.4%",
            top: "37.2%",
            width: "4.9%",
          }}
          className={`pointer-events-none absolute transition-opacity duration-300 ${layerOpacity(
            "camera"
          )}`}
        >
          <img
            ref={cameraRef}
            src="/images/house-camera.webp"
            alt=""
            aria-hidden="true"
            style={{ transformOrigin: "25% 85%" }}
            className="h-auto w-full"
          />
        </div>
      </div>
    </div>
  );
}
