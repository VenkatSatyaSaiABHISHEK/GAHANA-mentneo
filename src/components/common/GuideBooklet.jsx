import { useCallback, useEffect, useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import useEmblaCarousel from "embla-carousel-react";
import {
  ArrowLeft,
  ArrowRight,
  MessageSquareQuote,
  Package,
  Smartphone,
  Tag,
  UserSquare2,
  Wrench,
  X,
} from "lucide-react";
import { GUIDE_CONTENT } from "../../data/content";
import { scrollToSection } from "../../hooks/useLenis";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { Button } from "../ui/button";

const CARD_ICONS = {
  package: Package,
  wrench: Wrench,
  smartphone: Smartphone,
  tag: Tag,
  contact: UserSquare2,
  quote: MessageSquareQuote,
};

export function GuideBooklet({ open, onOpenChange, onOpenQuote }) {
  const reducedMotion = useReducedMotion();
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    dragFree: false,
    duration: reducedMotion ? 0 : 24,
  });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return undefined;
    const rafId = window.requestAnimationFrame(onSelect);
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      window.cancelAnimationFrame(rafId);
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  useEffect(() => {
    if (open && emblaApi) {
      emblaApi.reInit();
    }
  }, [open, emblaApi]);

  const handleCardAction = (target) => {
    onOpenChange(false);
    window.setTimeout(() => {
      if (target === "quote-modal") {
        onOpenQuote();
      } else {
        scrollToSection(target);
      }
    }, 140);
  };

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] transition-opacity duration-200" />
        <DialogPrimitive.Content
          data-lenis-prevent
          aria-describedby="gahana-booklet-desc"
          className="fixed inset-x-0 bottom-0 z-50 mx-auto max-h-[calc(100dvh-2rem)] w-full max-w-2xl overflow-y-auto rounded-t-xl border border-neutral-200 bg-white p-6 pb-8 shadow-[0_20px_50px_-16px_rgba(0,0,0,0.24)] focus:outline-none sm:bottom-6 sm:rounded-lg sm:p-8"
        >
          <div
            className="mx-auto mb-5 h-1 w-12 rounded-full bg-neutral-200 sm:hidden"
            aria-hidden="true"
          />

          <div className="flex items-start justify-between gap-4 border-b border-neutral-200 pb-4">
            <div>
              <p className="font-sans text-xs font-medium uppercase tracking-[0.08em] text-neutral-500">
                {GUIDE_CONTENT.name}
              </p>
              <DialogPrimitive.Title className="mt-1 font-display text-xl font-medium tracking-tight text-black sm:text-2xl">
                {GUIDE_CONTENT.bookletTitle}
              </DialogPrimitive.Title>
              <DialogPrimitive.Description
                id="gahana-booklet-desc"
                className="mt-1 text-xs text-neutral-500 sm:text-sm"
              >
                {GUIDE_CONTENT.bookletSubtitle}
              </DialogPrimitive.Description>
            </div>

            <DialogPrimitive.Close
              aria-label="Close guide booklet"
              className="inline-flex h-8 w-8 items-center justify-center rounded-[5px] border border-transparent text-neutral-500 transition-colors hover:border-neutral-200 hover:bg-neutral-100 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
            >
              <X className="h-4 w-4" />
            </DialogPrimitive.Close>
          </div>

          {/* Embla Quick-Jump Booklet */}
          <div className="mt-5 overflow-hidden" ref={emblaRef}>
            <div className="-ml-4 flex">
              {GUIDE_CONTENT.cards.map((card, index) => {
                const Icon = CARD_ICONS[card.icon] ?? Package;
                return (
                  <div
                    key={card.id}
                    className="min-w-0 flex-[0_0_88%] pl-4 sm:flex-[0_0_72%]"
                  >
                    <div className="flex h-full flex-col justify-between rounded-lg border border-neutral-200 bg-stone/70 p-5 sm:p-6">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="inline-flex h-9 w-9 items-center justify-center rounded-[5px] border border-neutral-200 bg-white text-black">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span className="font-mono text-xs tabular-nums text-neutral-400">
                            0{index + 1} / 0{GUIDE_CONTENT.cards.length}
                          </span>
                        </div>

                        <h3 className="mt-4 font-display text-lg font-medium text-black sm:text-xl">
                          {card.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                          {card.description}
                        </p>
                      </div>

                      <div className="mt-6">
                        <Button
                          type="button"
                          size="sm"
                          onClick={() => handleCardAction(card.target)}
                        >
                          {card.buttonLabel}
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between pt-2">
            <div
              className="flex items-center gap-1.5"
              role="tablist"
              aria-label="Booklet pages"
            >
              {GUIDE_CONTENT.cards.map((card, index) => {
                const isSelected = index === selectedIndex;
                return (
                  <button
                    key={card.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Go to ${card.title}`}
                    onClick={() => emblaApi?.scrollTo(index)}
                    className={`h-1.5 rounded-[2px] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black ${
                      isSelected ? "w-6 bg-black" : "w-2 bg-neutral-300"
                    }`}
                  />
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Previous guide card"
                disabled={!canScrollPrev}
                onClick={() => emblaApi?.scrollPrev()}
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Next guide card"
                disabled={!canScrollNext}
                onClick={() => emblaApi?.scrollNext()}
              >
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
