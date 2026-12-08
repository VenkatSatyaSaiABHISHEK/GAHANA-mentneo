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
import { Button } from "./ui/button";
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
 * Dark obsidian cinema band housing the walkthrough video.
 * Auto-plays (muted first so browsers allow automatic playback) when scrolled into view,
 * docks cleanly into the top-right corner when scrolling down past #film,
 * and returns inline when scrolling back up.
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

  useEffect(() => {
    if (pausedByModal) {
      pauseProgrammatically();
    }
  }, [pausedByModal, pauseProgrammatically]);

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

      if (rect.top >= vh - 60) {
        setIsDocked(false);
        dismissedRef.current = false;
        userPausedRef.current = false;
        pauseProgrammatically();
        return;
      }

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
      className="border-t border-neutral-800 bg-obsidian py-20 text-white sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-sans text-xs font-medium uppercase tracking-[0.08em] text-neutral-400">
              {BRAND_FILM_CONTENT.eyebrow}
            </p>
            <h2 className="text-section-display mt-2 font-display font-medium text-white">
              {BRAND_FILM_CONTENT.heading}
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <p className="text-sm leading-relaxed text-neutral-300 sm:text-base">
              {BRAND_FILM_CONTENT.subtitle}
            </p>
            <div className="mt-4 flex items-center gap-3 font-mono text-xs tabular-nums text-neutral-400">
              <span className="inline-flex items-center gap-1.5 text-white">
                <Film className="h-3.5 w-3.5 text-neutral-400" aria-hidden="true" />
                {BRAND_FILM_CONTENT.durationLabel}
              </span>
              <span aria-hidden="true" className="text-neutral-700">
                /
              </span>
              <span>{BRAND_FILM_CONTENT.audioLabel}</span>
            </div>
          </div>
        </div>

        {/* Crisp Cinema Bezel */}
        <div className="mt-10 sm:mt-12">
          <div
            ref={slotRef}
            className="relative aspect-video w-full overflow-hidden rounded-lg border border-white/15 bg-black"
          >
            {isDocked && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-neutral-950 px-6 text-center text-white">
                <p className="font-mono text-xs text-neutral-400">
                  Playing in corner mini-player
                </p>
                <Button
                  type="button"
                  variant="glass"
                  size="sm"
                  onClick={handleReturnToSection}
                >
                  <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Return to Full Player</span>
                </Button>
              </div>
            )}

            {/* Single Persistent Video Container */}
            <div
              data-docked={isDocked ? "true" : "false"}
              className={
                isDocked
                  ? "fixed right-3 top-[74px] z-30 aspect-video w-[216px] overflow-hidden rounded-lg border border-neutral-700 bg-black shadow-[0_20px_50px_-12px_rgba(0,0,0,0.55)] sm:right-6 sm:top-20 sm:w-[320px] lg:w-[360px]"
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

              {/* Crisp Inline Play Trigger */}
              {!isDocked && !hasActivated && !isPlaying && (
                <button
                  type="button"
                  onClick={() => handleChapterSelect(0, 0)}
                  aria-label={BRAND_FILM_CONTENT.playLabel}
                  className="group absolute inset-0 flex items-center justify-center bg-black/25 px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span className="inline-flex items-center gap-3 rounded-[6px] border border-white/25 bg-black/80 px-4 py-2.5 text-white backdrop-blur-md transition-colors duration-150 group-hover:border-white/60 group-hover:bg-black sm:px-6 sm:py-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] bg-white text-black">
                      <Play className="ml-0.5 h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    </span>
                    <span className="text-left">
                      <span className="block font-display text-sm font-medium tracking-tight sm:text-base">
                        {BRAND_FILM_CONTENT.playLabel}
                      </span>
                      <span className="block font-mono text-[11px] tabular-nums text-neutral-300">
                        {BRAND_FILM_CONTENT.durationLabel} · Play with audio
                      </span>
                    </span>
                  </span>
                </button>
              )}

              {/* Prominent Unmute Control on Muted Auto-Play */}
              {!isDocked && isPlaying && isMuted && (
                <Button
                  type="button"
                  variant="glass"
                  size="xs"
                  onClick={handleToggleMute}
                  aria-label="Unmute brand film audio"
                  className="absolute right-3 top-3 sm:right-4 sm:top-4"
                >
                  <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Tap for Audio</span>
                </Button>
              )}

              {/* Docked Corner Mini-Player Controls HUD */}
              {isDocked && (
                <>
                  <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-black/85 via-black/40 to-transparent p-2">
                    <button
                      type="button"
                      onClick={handleReturnToSection}
                      title="Back to video section"
                      className="pointer-events-auto inline-flex h-8 items-center gap-1.5 rounded-[4px] border border-white/20 bg-black/75 px-2.5 text-[11px] font-medium text-white backdrop-blur-sm transition-colors hover:border-white/50 hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      {isPlaying && (
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                          aria-hidden="true"
                        />
                      )}
                      <span>Back to Video</span>
                    </button>

                    <div className="pointer-events-auto flex items-center gap-1">
                      <Button
                        type="button"
                        variant="glass"
                        size="icon"
                        onClick={handleToggleMute}
                        aria-label={isMuted ? "Unmute video" : "Mute video"}
                      >
                        {isMuted ? (
                          <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </Button>

                      <Button
                        type="button"
                        variant="glass"
                        size="icon"
                        onClick={handleTogglePlayPause}
                        aria-label={isPlaying ? "Pause mini-player" : "Play mini-player"}
                      >
                        {isPlaying ? (
                          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Play className="ml-0.5 h-3.5 w-3.5 fill-current" aria-hidden="true" />
                        )}
                      </Button>

                      <Button
                        type="button"
                        variant="glass"
                        size="icon"
                        onClick={handleDismissMiniPlayer}
                        aria-label="Close corner video"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                      </Button>
                    </div>
                  </div>

                  {/* Slim Playback Progress Hairline */}
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-white/20"
                    aria-hidden="true"
                  >
                    <div
                      className="h-full bg-white transition-[width] duration-150"
                      style={{ width: `${Math.min(100, Math.max(0, progressPct))}%` }}
                    />
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Segmented Chapter Strip + Compact Audio/Restart Utilities */}
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="tablist"
              aria-label="Video chapters"
              className="grid grid-cols-2 divide-x divide-y divide-white/15 overflow-hidden rounded-[6px] border border-white/15 sm:inline-grid sm:grid-cols-4 sm:divide-y-0"
            >
              {BRAND_FILM_CONTENT.chapters.map((chapter, idx) => {
                const isSelected = (hasActivated || isPlaying) && activeChapterIdx === idx;
                return (
                  <button
                    key={chapter.label}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleChapterSelect(idx, chapter.seconds)}
                    className={`px-3.5 py-2 text-left font-mono text-[11px] tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                      isSelected
                        ? "bg-white font-medium text-black"
                        : "bg-transparent text-neutral-300 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {chapter.label}
                  </button>
                );
              })}
            </div>

            {hasActivated && (
              <div className="flex items-center gap-4 text-xs text-neutral-300">
                <button
                  type="button"
                  onClick={handleToggleMute}
                  className="inline-flex items-center gap-1.5 rounded-[4px] py-1 font-medium transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {isMuted ? (
                    <>
                      <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Unmute</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Sound On</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => handleChapterSelect(0, 0)}
                  className="inline-flex items-center gap-1.5 rounded-[4px] py-1 font-medium transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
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
 * Lightbox modal player triggered from Hero Walkthrough link.
 */
export function BrandFilmModal({ open, onOpenChange }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl p-4 sm:p-6">
        <DialogHeader>
          <span className="font-sans text-xs font-medium uppercase tracking-[0.08em] text-neutral-500">
            {BRAND_FILM_CONTENT.eyebrow}
          </span>
          <DialogTitle>{BRAND_FILM_CONTENT.modalTitle}</DialogTitle>
          <DialogDescription>
            {BRAND_FILM_CONTENT.modalDescription}
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4 aspect-video w-full overflow-hidden rounded-[6px] border border-neutral-200 bg-black">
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
