import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Smoothly scrolls to a section selector or Y offset without adding a URL hash,
 * preventing browser hash scroll jumps on future page refreshes.
 */
export function scrollToSection(selector) {
  if (typeof window === "undefined") return;
  if (selector === "#top") {
    if (window.__gahanaLenis) {
      window.__gahanaLenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    return;
  }

  const target = document.querySelector(selector);
  if (!target) return;

  if (window.__gahanaLenis) {
    window.__gahanaLenis.scrollTo(target, { offset: 0 });
  } else {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

/**
 * Initializes Lenis smooth scrolling synchronized with GSAP ScrollTrigger.
 * Enforces top-of-page scroll position before Lenis & ScrollTrigger setup.
 */
export function useLenis(reducedMotion = false) {
  const lenisRef = useRef(null);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (window.location.hash) {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
    }
    window.scrollTo(0, 0);

    const handleRefresh = () => {
      ScrollTrigger.refresh(true);
    };

    if (reducedMotion) {
      window.addEventListener("load", handleRefresh);
      if (document.fonts?.ready) {
        document.fonts.ready.then(handleRefresh);
      }
      if (document.readyState === "complete") {
        handleRefresh();
      }
      return () => {
        window.removeEventListener("load", handleRefresh);
      };
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    window.__gahanaLenis = lenis;
    lenis.scrollTo(0, { immediate: true });
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    window.addEventListener("load", handleRefresh);
    if (document.fonts?.ready) {
      document.fonts.ready.then(handleRefresh);
    }
    if (document.readyState === "complete") {
      window.requestAnimationFrame(handleRefresh);
    }

    return () => {
      window.removeEventListener("load", handleRefresh);
      gsap.ticker.remove(tick);
      lenis.off("scroll", ScrollTrigger.update);
      lenis.destroy();
      lenisRef.current = null;
      if (window.__gahanaLenis === lenis) {
        delete window.__gahanaLenis;
      }
    };
  }, [reducedMotion]);

  return lenisRef;
}
