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
              ? `transform ${0.85 + index * 0.11}s cubic-bezier(0.16, 1, 0.3, 1)`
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
 * Luxury odometer price display formatted in Indian grouping (₹1,49,999).
 * Default resting value is ALWAYS ₹1,49,999 (never ₹0).
 */
export function OdometerPrice({ amount = 149999, className = "" }) {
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

  const charItems = useMemo(() => {
    const items = [];
    let digitIdx = 0;
    for (const char of formatted) {
      if (/\d/.test(char)) {
        items.push({ char, isDigit: true, digitIdx });
        digitIdx += 1;
      } else {
        items.push({ char, isDigit: false, digitIdx: -1 });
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
      {charItems.map((item, idx) =>
        item.isDigit ? (
          <OdometerDigit
            key={`digit-${idx}`}
            digit={item.char}
            index={item.digitIdx}
            shouldRoll={shouldRoll}
            reducedMotion={reducedMotion}
          />
        ) : (
          <span
            key={`sep-${idx}`}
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
