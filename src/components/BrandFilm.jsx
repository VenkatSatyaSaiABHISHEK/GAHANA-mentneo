import { useEffect, useRef, useState } from "react";
import { Film, Play, RotateCcw } from "lucide-react";
import { BRAND_FILM_CONTENT } from "../data/content";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";

function VideoStage({ posterSrc, videoSrc, autoPlay = false, seekTarget = null, onSeekHandled }) {
  const videoRef = useRef(null);

  useEffect(() => {
    if (seekTarget === null || !videoRef.current) return;
    const vid = videoRef.current;
    const applySeek = () => {
      vid.currentTime = seekTarget;
      vid.play().catch(() => {});
      if (onSeekHandled) onSeekHandled();
    };
    if (vid.readyState >= 1) {
      applySeek();
    } else {
      vid.addEventListener("loadedmetadata", applySeek, { once: true });
    }
  }, [seekTarget, onSeekHandled]);

  return (
    <video
      ref={videoRef}
      src={videoSrc}
      poster={posterSrc}
      controls
      autoPlay={autoPlay}
      playsInline
      preload="metadata"
      className="h-full w-full bg-black object-contain"
    />
  );
}

/**
 * Editorial cinema showcase framing the Mentneo Gahana brand story before How It Works.
 */
export function BrandFilm({ pausedByModal = false }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [seekTarget, setSeekTarget] = useState(null);
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!pausedByModal || !containerRef.current) return;
    const videoEl = containerRef.current.querySelector("video");
    if (videoEl && !videoEl.paused) {
      videoEl.pause();
    }
  }, [pausedByModal]);

  const handleChapterSelect = (idx, seconds) => {
    setActiveChapterIdx(idx);
    setSeekTarget(seconds);
    setIsPlaying(true);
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

        {/* Crisp Matte Cinema Container */}
        <div
          ref={containerRef}
          className="mt-10 overflow-hidden rounded-2xl border border-neutral-200 bg-white p-2 shadow-[0_24px_64px_-28px_rgba(0,0,0,0.12)] sm:mt-12 sm:p-3"
        >
          <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-neutral-200/80 bg-black">
            {isPlaying ? (
              <VideoStage
                posterSrc={BRAND_FILM_CONTENT.posterSrc}
                videoSrc={BRAND_FILM_CONTENT.videoSrc}
                autoPlay
                seekTarget={seekTarget}
                onSeekHandled={() => setSeekTarget(null)}
              />
            ) : (
              <button
                type="button"
                onClick={() => setIsPlaying(true)}
                aria-label={BRAND_FILM_CONTENT.playLabel}
                className="group relative block h-full w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <img
                  src={BRAND_FILM_CONTENT.posterSrc}
                  alt="Mentneo Gahana smart touch hardware brand film preview"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-black/10 transition-opacity duration-300 group-hover:from-black/55"
                  aria-hidden="true"
                />

                {/* Center Play Trigger */}
                <div className="absolute inset-0 flex items-center justify-center px-3">
                  <span className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-black/75 px-4 py-2 text-white shadow-xl backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:bg-black sm:gap-3.5 sm:px-7 sm:py-3.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-black transition-transform duration-300 group-hover:scale-105 sm:h-9 sm:w-9">
                      <Play className="ml-0.5 h-3.5 w-3.5 fill-current sm:h-4 sm:w-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-display text-xs font-semibold tracking-tight sm:text-base">
                        {BRAND_FILM_CONTENT.playLabel}
                      </span>
                      <span className="block font-mono text-[9px] uppercase tracking-[0.14em] text-neutral-300 sm:text-[10px] sm:tracking-[0.16em]">
                        {BRAND_FILM_CONTENT.durationLabel} · Play with audio
                      </span>
                    </span>
                  </span>
                </div>
              </button>
            )}
          </div>

          {/* Chapter Quick-Seek Bar */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 pt-1">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {BRAND_FILM_CONTENT.chapters.map((chapter, idx) => {
                const isSelected = isPlaying && activeChapterIdx === idx;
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

            {isPlaying && (
              <button
                type="button"
                onClick={() => handleChapterSelect(0, 0)}
                className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-600 transition-colors hover:border-black hover:text-black"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>Restart</span>
              </button>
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
            <VideoStage
              posterSrc={BRAND_FILM_CONTENT.posterSrc}
              videoSrc={BRAND_FILM_CONTENT.videoSrc}
              autoPlay
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
