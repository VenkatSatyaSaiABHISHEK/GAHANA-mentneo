import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { GUIDE_CONTENT } from "../../data/content";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { GuideBooklet } from "./GuideBooklet";

const SECTION_IDS = [
  "top",
  "package",
  "features",
  "film",
  "how-it-works",
  "app",
  "new-products",
  "pricing",
  "final-cta",
  "contact",
];

// Soft-3D generated mascot image registry (preloaded on mount)
const MASCOT_SRC = "/images/guide-wave.webp";

function getPoseForSection(sectionId, bookletOpen) {
  if (bookletOpen) return "tablet";
  if (
    sectionId === "package" ||
    sectionId === "features" ||
    sectionId === "film" ||
    sectionId === "how-it-works"
  ) {
    return "point";
  }
  if (sectionId === "app" || sectionId === "pricing" || sectionId === "final-cta" || sectionId === "contact") {
    return "thumbs";
  }
  return "wave";
}

export function GahanaGuide({ onOpenQuote }) {
  const reducedMotion = useReducedMotion();
  const buttonRef = useRef(null);
  const [activeSection, setActiveSection] = useState("top");
  const [bookletOpen, setBookletOpen] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isNear, setIsNear] = useState(false);
  const [isIdle, setIsIdle] = useState(false);
  const [blinkDim, setBlinkDim] = useState(false);
  const [gazeOffset, setGazeOffset] = useState({ rx: 0, ry: 0, tx: 0, ty: 0 });
  const [dismissed, setDismissed] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      return window.sessionStorage.getItem(GUIDE_CONTENT.storageKey) === "true";
    } catch {
      return false;
    }
  });

  const fullMessage =
    GUIDE_CONTENT.sectionMessages[activeSection] ??
    GUIDE_CONTENT.sectionMessages.top;
  const [typedText, setTypedText] = useState(fullMessage);

  // Preload soft-3D mascot image on mount
  useEffect(() => {
    const img = new window.Image();
    img.src = MASCOT_SRC;
  }, []);

  // Detect coarse/touch pointer so gaze tracking is disabled on touch devices
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const mq = window.matchMedia("(pointer: coarse)");
    const syncTouch = () => setIsTouchDevice(mq.matches);
    const rafId = window.requestAnimationFrame(syncTouch);
    mq.addEventListener("change", syncTouch);
    return () => {
      window.cancelAnimationFrame(rafId);
      mq.removeEventListener("change", syncTouch);
    };
  }, []);

  // Track which section is currently viewed based on viewport position
  useEffect(() => {
    let rafId = 0;

    const updateActiveSection = () => {
      const triggerY = window.innerHeight * 0.45;
      let current = "top";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateActiveSection();
      });
    };

    updateActiveSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Desktop cursor angle tracking, proximity detection, and 4s idle breathing/blink
  useEffect(() => {
    if (reducedMotion || isTouchDevice) return undefined;

    let idleTimer = window.setTimeout(() => setIsIdle(true), 4000);
    let rafId = 0;

    const onMouseMove = (event) => {
      setIsIdle(false);
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => setIsIdle(true), 4000);

      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        if (!buttonRef.current) return;
        const rect = buttonRef.current.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = event.clientX - cx;
        const dy = event.clientY - cy;
        const dist = Math.hypot(dx, dy);

        setIsNear(dist < 190);

        const maxDist = Math.max(window.innerWidth, window.innerHeight) * 0.5;
        const nx = Math.max(-1, Math.min(1, dx / maxDist));
        const ny = Math.max(-1, Math.min(1, dy / maxDist));

        setGazeOffset({
          ry: nx * 9,
          rx: -ny * 7,
          tx: nx * 3,
          ty: ny * 2.5,
        });
      });
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.clearTimeout(idleTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, isTouchDevice]);

  // Periodic subtle blink-style crossfade when idle
  useEffect(() => {
    if (reducedMotion || !isIdle) return undefined;

    let resetTimer = 0;
    const blinkLoop = window.setInterval(() => {
      setBlinkDim(true);
      resetTimer = window.setTimeout(() => setBlinkDim(false), 140);
    }, 3600);

    return () => {
      window.clearInterval(blinkLoop);
      window.clearTimeout(resetTimer);
    };
  }, [reducedMotion, isIdle]);

  // Typing animation for bubble message transitions
  useEffect(() => {
    if (dismissed || reducedMotion) return undefined;

    let index = 0;
    const startTimer = window.setTimeout(() => {
      setTypedText("");
    }, 0);

    const timer = window.setInterval(() => {
      index += 1;
      setTypedText(fullMessage.slice(0, index));
      if (index >= fullMessage.length) {
        window.clearInterval(timer);
      }
    }, 16);

    return () => {
      window.clearTimeout(startTimer);
      window.clearInterval(timer);
    };
  }, [fullMessage, dismissed, reducedMotion]);

  const displayedText = reducedMotion ? fullMessage : typedText;
  const pose = isNear ? "wave" : getPoseForSection(activeSection, bookletOpen);

  // Subtle pose micro-transforms synced per section without SVG artwork
  const poseTilt =
    pose === "point"
      ? -3
      : pose === "thumbs"
        ? 2
        : pose === "tablet"
          ? -1
          : 0;

  const handleDismissBubble = (event) => {
    event.stopPropagation();
    setDismissed(true);
    try {
      window.sessionStorage.setItem(GUIDE_CONTENT.storageKey, "true");
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <>
      <aside
        aria-label={GUIDE_CONTENT.name}
        className="fixed bottom-3 right-3 z-40 flex items-end gap-2.5 sm:bottom-6 sm:right-6 sm:gap-3"
      >
        {/* Contextual Speech Bubble */}
        <AnimatePresence>
          {!dismissed && (
            <motion.div
              initial={
                reducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 8, scale: 0.96 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                reducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 6, scale: 0.96 }
              }
              transition={{ duration: 0.2 }}
              role="status"
              aria-live="polite"
              className="relative mb-4 max-w-[185px] rounded-2xl border border-neutral-200 bg-white/95 px-3 py-2 pr-7 text-[11px] leading-snug text-black shadow-lg backdrop-blur-sm sm:mb-5 sm:max-w-[210px] sm:px-3.5 sm:py-2.5 sm:pr-7 sm:text-xs"
            >
              <button
                type="button"
                onClick={handleDismissBubble}
                aria-label="Dismiss guide message"
                className="absolute right-1.5 top-1.5 rounded-full p-1 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-black focus:outline-none focus:ring-2 focus:ring-black"
              >
                <X className="h-3 w-3" />
              </button>
              <p className="font-medium text-neutral-900">{displayedText}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Soft-3D Generated Mascot Trigger */}
        <button
          ref={buttonRef}
          type="button"
          data-pose={pose}
          onClick={() => setBookletOpen(true)}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          aria-label="Open Gahana Tech Guide quick booklet"
          aria-expanded={bookletOpen}
          className="group relative flex h-20 w-14 shrink-0 flex-col items-center justify-end rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 sm:h-28 sm:w-20"
        >
          {/* Soft elliptical ground contact shadow */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0.5 h-2 w-10 rounded-full bg-black/20 blur-[4px] transition-transform duration-200 group-hover:scale-90 sm:w-14"
          />

          <div
            className={`relative h-full w-full transition-transform duration-150 ease-out ${
              isIdle && !reducedMotion ? "animate-mascot-breathe" : ""
            }`}
            style={{
              transform: reducedMotion
                ? "none"
                : `perspective(600px) translate3d(${gazeOffset.tx}px, ${
                    isHovered ? -4 : gazeOffset.ty
                  }px, 0) rotateX(${gazeOffset.rx}deg) rotateY(${
                    gazeOffset.ry + poseTilt
                  }deg) scale(${isHovered || isNear ? 1.04 : 1})`,
            }}
          >
            <img
              src={MASCOT_SRC}
              alt="Gahana Tech Guide — soft 3D technician mascot in a white cap and tool belt holding a tablet"
              decoding="async"
              className={`h-full w-full object-contain transition-opacity duration-100 select-none ${
                blinkDim ? "opacity-85" : "opacity-100"
              }`}
            />
          </div>

          <span
            className="absolute right-0.5 top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-accent"
            aria-hidden="true"
          />
        </button>
      </aside>

      <GuideBooklet
        open={bookletOpen}
        onOpenChange={setBookletOpen}
        onOpenQuote={onOpenQuote}
      />
    </>
  );
}
