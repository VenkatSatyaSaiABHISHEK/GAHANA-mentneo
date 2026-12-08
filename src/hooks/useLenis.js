import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let activeLenis = null;

/**
 * Smoothly scrolls to a section selector without polluting the URL hash.
 */
export function scrollToSection(selector) {
  if (typeof window === "undefined") return;
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  const behavior = reduced ? "auto" : "smooth";

  if (selector === "#top") {
    if (activeLenis) {
      activeLenis.scrollTo(0, { immediate: Boolean(reduced) });
    } else {
      window.scrollTo({ top: 0, behavior });
    }
    return;
  }

  const target = document.querySelector(selector);
  if (!target) return;

  if (activeLenis) {
    activeLenis.scrollTo(target, { offset: 0, immediate: Boolean(reduced) });
  } else {
    target.scrollIntoView({ behavior, block: "start" });
  }
}

/**
 * Initializes Lenis smooth scrolling synced with GSAP ScrollTrigger.
 */
export function useLenis(reducedMotion = false) {
  const lenisRef = useRef(null);

  useEffect(() => {
    const handleRefresh = () => {
      ScrollTrigger.refresh(true);
    };

    if (reducedMotion) {
      window.addEventListener("load", handleRefresh);
      if (document.fonts?.ready) {
        document.fonts.ready.then(handleRefresh);
      }
      return () => {
        window.removeEventListener("load", handleRefresh);
      };
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    activeLenis = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const refreshTimer = window.setTimeout(handleRefresh, 160);
    window.addEventListener("load", handleRefresh);
    if (document.fonts?.ready) {
      document.fonts.ready.then(handleRefresh);
    }

    return () => {
      window.clearTimeout(refreshTimer);
      window.removeEventListener("load", handleRefresh);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
      if (activeLenis === lenis) {
        activeLenis = null;
      }
    };
  }, [reducedMotion]);

  return lenisRef;
}
