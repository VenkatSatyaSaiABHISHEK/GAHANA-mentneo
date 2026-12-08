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
  if (
    sectionId === "app" ||
    sectionId === "pricing" ||
    sectionId === "final-cta" ||
    sectionId === "contact"
  ) {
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
  const [gazeOffset, setGazeOffset] = useState({ rx: 0, ry: 0, tx: 0, ty: 0 });
  const [dismissed, setDismissed] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      return window.sessionStorage.getItem(GUIDE_CONTENT.storageKey) === "true";
    } catch {
      return false;
    }
  });

  const activeMessage =
    GUIDE_CONTENT.sectionMessages[activeSection] ??
    GUIDE_CONTENT.sectionMessages.top;

  useEffect(() => {
    const img = new window.Image();
    img.src = MASCOT_SRC;
  }, []);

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

  const pose = isNear ? "wave" : getPoseForSection(activeSection, bookletOpen);
  const poseTilt =
    pose === "point"
      ? -3
      : pose === "thumbs"
        ? 2
        : pose === "tablet"
          ? -1
          : 0;

  const showBubble = !dismissed && (isHovered || activeSection === "top");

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
        {/* Unobtrusive Guide Note (visible on Hero or Mascot Hover, never spamming scroll) */}
        <AnimatePresence>
          {showBubble && (
            <motion.div
              initial={
                reducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 6, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                reducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 4, scale: 0.98 }
              }
              transition={{ duration: 0.18 }}
              role="note"
              className="relative mb-4 max-w-[190px] rounded-lg border border-neutral-200 bg-white/95 px-3 py-2 pr-7 text-[11px] leading-snug text-black shadow-lg backdrop-blur-sm sm:mb-5 sm:max-w-[215px] sm:px-3.5 sm:py-2.5 sm:pr-7 sm:text-xs"
            >
              <button
                type="button"
                onClick={handleDismissBubble}
                aria-label="Dismiss guide message"
                className="absolute right-1.5 top-1.5 inline-flex h-5 w-5 items-center justify-center rounded-[4px] text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
              >
                <X className="h-3 w-3" />
              </button>
              <p className="font-medium text-neutral-900">{activeMessage}</p>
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
          onFocus={() => setIsHovered(true)}
          onBlur={() => setIsHovered(false)}
          aria-label="Open Gahana Guide quick menu"
          aria-expanded={bookletOpen}
          className="group relative flex h-20 w-14 shrink-0 flex-col items-center justify-end rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 sm:h-28 sm:w-20"
        >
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
                  }deg) scale(${isHovered || isNear ? 1.03 : 1})`,
            }}
          >
            <img
              src={MASCOT_SRC}
              alt="Gahana Guide soft 3D technician"
              decoding="async"
              className="h-full w-full object-contain select-none"
            />
          </div>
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
