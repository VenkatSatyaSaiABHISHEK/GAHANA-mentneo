import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  Film,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { BRAND_FILM_CONTENT } from "../data/content";
import { scrollToSection } from "../hooks/useLenis";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";

const NAVBAR_CLEARANCE_PX = 84;

function ModalVideoStage({ posterSrc, videoSrc }) {
  return (
    <video
      src={videoSrc}
      poster={posterSrc}
      controls
      autoPlay
      playsInline
      preload="metadata"
      className="h-full w-full bg-black object-contain"
    />
  );
}

/**
 * Editorial cinema showcase framing the Mentneo Gahana brand story.
 * Auto-plays (muted by default for browser policy) when scrolled into view,
 * docks cleanly into the top-right corner when scrolling down past #film,
 * and seamlessly returns inline when scrolling back up to #film.
 */
export function BrandFilm({ pausedByModal = false }) {
  const slotRef = useRef(null);
  const videoRef = useRef(null);

  const hasActivatedRef = useRef(false);
  const dismissedRef = useRef(false);
  const userPausedRef = useRef(false);
  const programmaticPauseRef = useRef(false);
  const pausedByModalRef = useRef(pausedByModal);
  const isMutedRef = useRef(true);

  const [isDocked, setIsDocked] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [hasActivated, setHasActivated] = useState(false);
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [progressPct, setProgressPct] = useState(0);

  useEffect(() => {
    pausedByModalRef.current = pausedByModal;
  }, [pausedByModal]);

  // React does not consistently sync the HTML muted attribute before first play();
  // force defaultMuted/muted directly on the DOM node so scroll autoplay always works.
  useEffect(() => {
    const vid = videoRef.current;
    if (vid) {
      vid.defaultMuted = true;
      vid.muted = true;
      vid.setAttribute("muted", "");
    }
  }, []);

  const pauseProgrammatically = useCallback(() => {
    const vid = videoRef.current;
    if (!vid || vid.paused) return;
    programmaticPauseRef.current = true;
    vid.pause();
  }, []);

  const attemptAutoPlay = useCallback(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (pausedByModalRef.current || userPausedRef.current) {
      return;
    }
    if (isMutedRef.current) {
      vid.defaultMuted = true;
      vid.muted = true;
      vid.setAttribute("muted", "");
    }
    if (vid.paused) {
      const playPromise = vid.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          vid.defaultMuted = true;
          vid.muted = true;
          vid.setAttribute("muted", "");
          isMutedRef.current = true;
          setIsMuted(true);
          vid.play().catch(() => {});
        });
      }
    }
  }, []);

  // Pause inline/docked player whenever the Hero lightbox modal opens
  useEffect(() => {
    if (pausedByModal) {
      pauseProgrammatically();
    }
  }, [pausedByModal, pauseProgrammatically]);

  // Keep a single persistent <video> synced with scroll visibility & docking
  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    let rafId = 0;

    const evaluateScrollPosition = () => {
      const slotEl = slotRef.current;
      const vid = videoRef.current;
      if (!slotEl || !vid) return;

      const rect = slotEl.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      const visibleTop = Math.max(rect.top, NAVBAR_CLEARANCE_PX);
      const visibleBottom = Math.min(rect.bottom, vh);
      const visibleHeight = Math.max(0, visibleBottom - visibleTop);
      const visibleRatio = rect.height > 0 ? visibleHeight / rect.height : 0;

      // 1. Inside or returned up to the #film section -> return video inline & auto-play
      if (visibleRatio >= 0.35) {
        const wasDismissed = dismissedRef.current;
        hasActivatedRef.current = true;
        dismissedRef.current = false;
        if (wasDismissed) {
          userPausedRef.current = false;
        }
        setHasActivated(true);
        setIsDocked(false);
        attemptAutoPlay();
        return;
      }

      // 2. Scrolled above #film (Hero / Package / Features) -> undock & pause
      if (rect.top >= vh - 60) {
        setIsDocked(false);
        dismissedRef.current = false;
        userPausedRef.current = false;
        pauseProgrammatically();
        return;
      }

      // 3. Scrolled down past #film -> dock seamlessly in top-right corner
      if (rect.bottom <= NAVBAR_CLEARANCE_PX + 24) {
        if (
          hasActivatedRef.current &&
          !dismissedRef.current &&
          !pausedByModalRef.current
        ) {
          setIsDocked(true);
          attemptAutoPlay();
        }
      }
    };

    const scheduleEval = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(evaluateScrollPosition);
    };

    // Initial check + listeners for both native scroll and resize
    scheduleEval();
    window.addEventListener("scroll", scheduleEval, { passive: true });
    window.addEventListener("resize", scheduleEval, { passive: true });

    const observer =
      typeof window.IntersectionObserver !== "undefined" && slotRef.current
        ? new window.IntersectionObserver(scheduleEval, {
            threshold: [0, 0.15, 0.35, 0.6],
          })
        : null;

    if (observer && slotRef.current) {
      observer.observe(slotRef.current);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleEval);
      window.removeEventListener("resize", scheduleEval);
      if (observer) observer.disconnect();
    };
  }, [attemptAutoPlay, pauseProgrammatically]);

  const handleTogglePlayPause = (e) => {
    if (e) e.stopPropagation();
    const vid = videoRef.current;
    if (!vid) return;

    if (vid.paused) {
      userPausedRef.current = false;
      dismissedRef.current = false;
      hasActivatedRef.current = true;
      setHasActivated(true);
      vid.play().catch(() => {});
    } else {
      userPausedRef.current = true;
      vid.pause();
    }
  };

  const handleToggleMute = (e) => {
    if (e) e.stopPropagation();
    const vid = videoRef.current;
    if (!vid) return;
    const nextMuted = !vid.muted;
    vid.defaultMuted = nextMuted;
    vid.muted = nextMuted;
    if (nextMuted) {
      vid.setAttribute("muted", "");
    } else {
      vid.removeAttribute("muted");
    }
    isMutedRef.current = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && vid.paused) {
      userPausedRef.current = false;
      vid.play().catch(() => {});
    }
  };

  const handleDismissMiniPlayer = (e) => {
    if (e) e.stopPropagation();
    dismissedRef.current = true;
    userPausedRef.current = true;
    setIsDocked(false);
    pauseProgrammatically();
  };

  const handleReturnToSection = (e) => {
    if (e) e.stopPropagation();
    dismissedRef.current = false;
    scrollToSection("#film");
  };

  const handleChapterSelect = (idx, seconds) => {
    setActiveChapterIdx(idx);
    hasActivatedRef.current = true;
    dismissedRef.current = false;
    userPausedRef.current = false;
    setHasActivated(true);

    const vid = videoRef.current;
    if (!vid) return;

    // Explicit chapter tap is a user gesture -> enable audio immediately
    vid.defaultMuted = false;
    vid.muted = false;
    vid.removeAttribute("muted");
    isMutedRef.current = false;
    setIsMuted(false);

    const seekAndPlay = () => {
      vid.currentTime = seconds;
      vid.play().catch(() => {});
    };

    if (vid.readyState >= 1) {
      seekAndPlay();
    } else {
      vid.addEventListener("loadedmetadata", seekAndPlay, { once: true });
    }
  };

  const handleTimeUpdate = () => {
    const vid = videoRef.current;
    if (!vid || !vid.duration) return;
    setProgressPct((vid.currentTime / vid.duration) * 100);

    const chapters = BRAND_FILM_CONTENT.chapters;
    let foundIdx = 0;
    for (let i = 0; i < chapters.length; i += 1) {
      if (vid.currentTime >= chapters[i].seconds) {
        foundIdx = i;
      }
    }
    setActiveChapterIdx(foundIdx);
  };

  return (
    <section
      id="film"
      className="border-t border-neutral-200 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
              <span
                className="h-1.5 w-1.5 rounded-full bg-accent"
                aria-hidden="true"
              />
              <span>{BRAND_FILM_CONTENT.eyebrow}</span>
            </div>
            <h2 className="text-section-display mt-3 font-display font-semibold text-black">
              {BRAND_FILM_CONTENT.heading}
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <p className="text-sm leading-relaxed text-neutral-600 sm:text-base">
              {BRAND_FILM_CONTENT.subtitle}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-600">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-black">
                <Film className="h-3 w-3 text-accent" aria-hidden="true" />
                {BRAND_FILM_CONTENT.durationLabel}
              </span>
              <span className="rounded-full border border-neutral-200 px-3 py-1">
                {BRAND_FILM_CONTENT.audioLabel}
              </span>
            </div>
          </div>
        </div>

        {/* Matte Cinema Container */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-neutral-200 bg-white p-2 shadow-[0_24px_64px_-28px_rgba(0,0,0,0.12)] sm:mt-12 sm:p-3">
          {/* Persistent aspect-video placeholder slot prevents scroll jump when docking */}
          <div
            ref={slotRef}
            className="relative aspect-video w-full overflow-hidden rounded-xl border border-neutral-200/80 bg-neutral-950"
          >
            {/* Editorial Placeholder visible inside #film slot while video floats in corner */}
            {isDocked && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-neutral-950 px-6 text-center text-white">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-400">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
                  <span>Playing in Corner Mini-Player</span>
                </div>
                <button
                  type="button"
                  onClick={handleReturnToSection}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-black"
                >
                  <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Dock Video Back Here</span>
                </button>
              </div>
            )}

            {/* Single Persistent Video Container: switches seamlessly between inline & corner dock */}
            <div
              data-docked={isDocked ? "true" : "false"}
              className={
                isDocked
                  ? "fixed right-3 top-[74px] z-30 aspect-video w-[216px] overflow-hidden rounded-xl border border-neutral-700/80 bg-black shadow-[0_24px_56px_-12px_rgba(0,0,0,0.45)] ring-1 ring-black/20 sm:right-6 sm:top-20 sm:w-[320px] lg:w-[360px]"
                  : "relative h-full w-full bg-black"
              }
            >
              <video
                ref={videoRef}
                src={BRAND_FILM_CONTENT.videoSrc}
                poster={BRAND_FILM_CONTENT.posterSrc}
                controls={!isDocked}
                muted={isMuted}
                playsInline
                preload="metadata"
                onClick={isDocked ? handleTogglePlayPause : undefined}
                onPlay={() => setIsPlaying(true)}
                onPause={() => {
                  setIsPlaying(false);
                  if (programmaticPauseRef.current) {
                    programmaticPauseRef.current = false;
                  } else {
                    userPausedRef.current = true;
                  }
                }}
                onTimeUpdate={handleTimeUpdate}
                className={`h-full w-full bg-black object-contain ${
                  isDocked ? "cursor-pointer" : ""
                }`}
              />

              {/* Inline Audio & Play Overlay Helpers */}
              {!isDocked && !hasActivated && !isPlaying && (
                <button
                  type="button"
                  onClick={() => handleChapterSelect(0, 0)}
                  aria-label={BRAND_FILM_CONTENT.playLabel}
                  className="group absolute inset-0 flex items-center justify-center bg-black/25 px-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-black/75 px-4 py-2 text-white shadow-xl backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:bg-black sm:gap-3.5 sm:px-7 sm:py-3.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-black transition-transform duration-300 group-hover:scale-105 sm:h-9 sm:w-9">
                      <Play
                        className="ml-0.5 h-3.5 w-3.5 fill-current sm:h-4 sm:w-4"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="min-w-0 text-left">
                      <span className="block font-display text-xs font-semibold tracking-tight sm:text-base">
                        {BRAND_FILM_CONTENT.playLabel}
                      </span>
                      <span className="block font-mono text-[9px] uppercase tracking-[0.14em] text-neutral-300 sm:text-[10px] sm:tracking-[0.16em]">
                        {BRAND_FILM_CONTENT.durationLabel} · Play with audio
                      </span>
                    </span>
                  </span>
                </button>
              )}

              {/* Prominent Tap-for-Audio Pill when auto-playing muted inline */}
              {!isDocked && isPlaying && isMuted && (
                <button
                  type="button"
                  onClick={handleToggleMute}
                  aria-label="Unmute brand film audio"
                  className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/75 px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-white shadow-md backdrop-blur-md transition-colors hover:bg-black sm:right-4 sm:top-4"
                >
                  <VolumeX className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  <span>Tap for Audio</span>
                </button>
              )}

              {/* Docked Corner Mini-Player Controls HUD */}
              {isDocked && (
                <>
                  <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-black/80 via-black/35 to-transparent p-2">
                    <button
                      type="button"
                      onClick={handleReturnToSection}
                      title="Back to Brand Film section"
                      className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-black/65 px-2.5 py-1 font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-white backdrop-blur-sm transition-colors hover:bg-black"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      <span>Back to Film</span>
                    </button>

                    <div className="pointer-events-auto flex items-center gap-1">
                      <button
                        type="button"
                        onClick={handleToggleMute}
                        aria-label={isMuted ? "Unmute video" : "Mute video"}
                        className="flex h-6 w-6 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-sm transition-colors hover:bg-black"
                      >
                        {isMuted ? (
                          <VolumeX className="h-3 w-3" aria-hidden="true" />
                        ) : (
                          <Volume2 className="h-3 w-3 text-accent" aria-hidden="true" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={handleTogglePlayPause}
                        aria-label={isPlaying ? "Pause mini-player" : "Play mini-player"}
                        className="flex h-6 w-6 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-sm transition-colors hover:bg-black"
                      >
                        {isPlaying ? (
                          <Pause className="h-3 w-3" aria-hidden="true" />
                        ) : (
                          <Play className="ml-0.5 h-3 w-3 fill-current" aria-hidden="true" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={handleDismissMiniPlayer}
                        aria-label="Close corner video"
                        className="flex h-6 w-6 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-sm transition-colors hover:bg-black"
                      >
                        <X className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Slim Playback Progress Hairline */}
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-white/20"
                    aria-hidden="true"
                  >
                    <div
                      className="h-full bg-accent transition-[width] duration-150"
                      style={{ width: `${Math.min(100, Math.max(0, progressPct))}%` }}
                    />
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Chapter Quick-Seek Bar */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 pt-1">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {BRAND_FILM_CONTENT.chapters.map((chapter, idx) => {
                const isSelected = (hasActivated || isPlaying) && activeChapterIdx === idx;
                return (
                  <button
                    key={chapter.label}
                    type="button"
                    onClick={() => handleChapterSelect(idx, chapter.seconds)}
                    className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                      isSelected
                        ? "border-black bg-black text-white"
                        : "border-neutral-200 bg-neutral-50 text-neutral-600 hover:border-neutral-400 hover:text-black"
                    }`}
                  >
                    {chapter.label}
                  </button>
                );
              })}
            </div>

            {hasActivated && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleToggleMute}
                  className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-600 transition-colors hover:border-black hover:text-black"
                >
                  {isMuted ? (
                    <>
                      <VolumeX className="h-3 w-3 text-accent" aria-hidden="true" />
                      <span>Unmute</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-3 w-3 text-accent" aria-hidden="true" />
                      <span>Sound On</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => handleChapterSelect(0, 0)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-600 transition-colors hover:border-black hover:text-black"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>Restart</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Lightbox modal player triggered from Hero "Watch Brand Film" CTA.
 */
export function BrandFilmModal({ open, onOpenChange }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl p-4 sm:p-6">
        <DialogHeader className="pr-8">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
            {BRAND_FILM_CONTENT.eyebrow}
          </span>
          <DialogTitle>{BRAND_FILM_CONTENT.modalTitle}</DialogTitle>
          <DialogDescription>
            {BRAND_FILM_CONTENT.modalDescription}
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4 aspect-video w-full overflow-hidden rounded-xl border border-neutral-200 bg-black">
          {open && (
            <ModalVideoStage
              posterSrc={BRAND_FILM_CONTENT.posterSrc}
              videoSrc={BRAND_FILM_CONTENT.videoSrc}
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
