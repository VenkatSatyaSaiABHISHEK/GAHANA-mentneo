import { useEffect, useMemo, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { useReducedMotion } from "../../hooks/useReducedMotion";

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
const REEL = [...DIGITS, ...DIGITS];
const SLOT_HEIGHT_EM = 1.15;

function OdometerDigit({ digit, index, shouldRoll, reducedMotion }) {
  const numericDigit = Number(digit);
  const targetIndex =
    shouldRoll && !reducedMotion ? 10 + numericDigit : numericDigit;

  return (
    <span
      className="relative inline-block w-[0.64em] overflow-hidden align-bottom"
      style={{ height: `${SLOT_HEIGHT_EM}em` }}
      aria-hidden="true"
    >
      <span
        className="absolute left-0 top-0 flex w-full flex-col will-change-transform"
        style={{
          transform: `translate3d(0, -${targetIndex * SLOT_HEIGHT_EM}em, 0)`,
          transition:
            shouldRoll && !reducedMotion
              ? `transform ${0.65 + index * 0.08}s cubic-bezier(0.16, 1, 0.3, 1)`
              : "none",
        }}
      >
        {REEL.map((num, reelIdx) => (
          <span
            key={reelIdx}
            className="flex w-full shrink-0 items-center justify-center leading-none"
            style={{ height: `${SLOT_HEIGHT_EM}em` }}
          >
            {num}
          </span>
        ))}
      </span>
    </span>
  );
}

/**
 * Luxury odometer price display formatted in Indian grouping (₹2,20,216 – ₹7,47,200).
 * Default resting value is NEVER ₹0.
 */
export function OdometerPrice({ amount = 220216, className = "" }) {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.15 });
  const reducedMotion = useReducedMotion();
  const [visibleOnMount, setVisibleOnMount] = useState(false);

  const formatted = `₹${new Intl.NumberFormat("en-IN").format(amount)}`;

  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        setVisibleOnMount(true);
      }
    });
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  // Key digits from the right so 5-digit (49,999) <-> 6-digit (1,49,999) smoothly align
  const charItems = useMemo(() => {
    const chars = formatted.split("");
    const total = chars.length;
    const items = [];
    let digitCounter = 0;
    for (let idx = 0; idx < total; idx += 1) {
      const char = chars[idx];
      const fromRightKey = total - idx;
      if (/\d/.test(char)) {
        items.push({
          char,
          isDigit: true,
          digitIdx: digitCounter,
          stableKey: `d-${fromRightKey}`,
        });
        digitCounter += 1;
      } else {
        items.push({
          char,
          isDigit: false,
          digitIdx: -1,
          stableKey: `s-${fromRightKey}-${char}`,
        });
      }
    }
    return items;
  }, [formatted]);

  const shouldRoll = isInView || visibleOnMount;

  return (
    <div
      ref={containerRef}
      aria-label={formatted}
      className={`inline-flex items-center font-mono tabular-nums leading-none ${className}`}
    >
      {charItems.map((item) =>
        item.isDigit ? (
          <OdometerDigit
            key={item.stableKey}
            digit={item.char}
            index={item.digitIdx}
            shouldRoll={shouldRoll}
            reducedMotion={reducedMotion}
          />
        ) : (
          <span
            key={item.stableKey}
            aria-hidden="true"
            className={`inline-flex items-center leading-none ${
              item.char === "₹" ? "mr-[0.06em]" : "mx-[0.01em]"
            }`}
            style={{ height: `${SLOT_HEIGHT_EM}em` }}
          >
            {item.char}
          </span>
        )
      )}
    </div>
  );
}
