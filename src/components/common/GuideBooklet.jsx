import { useCallback, useEffect, useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import useEmblaCarousel from "embla-carousel-react";
import {
  ArrowLeft,
  ArrowRight,
  Contact,
  MessageSquare,
  Package,
  Smartphone,
  Tag,
  Wrench,
  X,
} from "lucide-react";
import { GUIDE_CONTENT } from "../../data/content";
import { scrollToSection } from "../../hooks/useLenis";
import { Button } from "../ui/button";

const CARD_ICONS = {
  package: Package,
  wrench: Wrench,
  smartphone: Smartphone,
  tag: Tag,
  contact: Contact,
  quote: MessageSquare,
};

export function GuideBooklet({ open, onOpenChange, onOpenQuote }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
  });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const syncCarouselState = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return undefined;
    const rafId = window.requestAnimationFrame(syncCarouselState);
    emblaApi.on("select", syncCarouselState);
    emblaApi.on("reInit", syncCarouselState);
    return () => {
      window.cancelAnimationFrame(rafId);
      emblaApi.off("select", syncCarouselState);
      emblaApi.off("reInit", syncCarouselState);
    };
  }, [emblaApi, syncCarouselState]);

  useEffect(() => {
    if (open && emblaApi) {
      emblaApi.reInit();
      emblaApi.scrollTo(0, true);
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
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/35 backdrop-blur-[2px] transition-opacity duration-200" />
        <DialogPrimitive.Content
          aria-describedby="gahana-booklet-desc"
          className="fixed inset-x-0 bottom-0 z-50 mx-auto w-full max-w-2xl rounded-t-3xl border border-neutral-200 bg-white p-6 pb-8 shadow-2xl focus:outline-none sm:bottom-6 sm:rounded-3xl sm:p-8"
        >
          {/* Sheet Drag Handle */}
          <div
            className="mx-auto mb-5 h-1 w-12 rounded-full bg-neutral-200 sm:hidden"
            aria-hidden="true"
          />

          <div className="flex items-start justify-between gap-4 border-b border-neutral-200 pb-4">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
                {GUIDE_CONTENT.name}
              </p>
              <DialogPrimitive.Title className="mt-1 font-display text-xl font-semibold tracking-tight text-black sm:text-2xl">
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
              className="rounded-full border border-neutral-200 p-2 text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-black focus:outline-none focus:ring-2 focus:ring-black"
            >
              <X className="h-4 w-4" />
            </DialogPrimitive.Close>
          </div>

          {/* Embla Swipeable Booklet Cards */}
          <div className="mt-5 overflow-hidden" ref={emblaRef}>
            <div className="flex -ml-4">
              {GUIDE_CONTENT.cards.map((card, index) => {
                const Icon = CARD_ICONS[card.icon] ?? Package;
                return (
                  <div
                    key={card.id}
                    className="min-w-0 flex-[0_0_88%] pl-4 sm:flex-[0_0_72%]"
                  >
                    <div className="flex h-full flex-col justify-between rounded-2xl border border-neutral-200 bg-neutral-50/70 p-5 sm:p-6">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 bg-white text-black">
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-neutral-400">
                            0{index + 1} / 0{GUIDE_CONTENT.cards.length}
                          </span>
                        </div>

                        <h3 className="mt-4 font-display text-lg font-semibold text-black sm:text-xl">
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

          {/* Carousel Controls & Dots */}
          <div className="mt-5 flex items-center justify-between pt-2">
            <div className="flex items-center gap-2" role="tablist" aria-label="Booklet pages">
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
                    className={`h-2 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-black ${
                      isSelected ? "w-6 bg-black" : "w-2 bg-neutral-300"
                    }`}
                  />
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous guide card"
                disabled={!canScrollPrev}
                onClick={() => emblaApi?.scrollPrev()}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 text-black transition-colors hover:bg-neutral-100 disabled:opacity-35 focus:outline-none focus:ring-2 focus:ring-black"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                aria-label="Next guide card"
                disabled={!canScrollNext}
                onClick={() => emblaApi?.scrollNext()}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 text-black transition-colors hover:bg-neutral-100 disabled:opacity-35 focus:outline-none focus:ring-2 focus:ring-black"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
