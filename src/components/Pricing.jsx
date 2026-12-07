import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Check } from "lucide-react";
import {
  PACKAGE_COMPARISON_ITEMS,
  PACKAGE_FEATURES,
  PACKAGES_CATALOG,
  PRICING_CONTENT,
  SITE_META,
} from "../data/content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { OdometerPrice } from "./common/OdometerPrice";
import { Button } from "./ui/button";

function ScrollSegment({ feature, index, total, progress, reducedMotion }) {
  const start = (index / total) * 0.85;
  const end = ((index + 1) / total) * 0.85;
  const scaleX = useTransform(progress, [start, end], [0, 1]);
  const labelColor = useTransform(
    progress,
    [start, Math.min(1, start + 0.08)],
    ["#A3A3A3", "#000000"]
  );

  return (
    <div className="flex flex-col gap-2.5">
      <div className="relative h-[3px] w-full overflow-hidden rounded-full bg-neutral-200">
        {reducedMotion ? (
          <div className="h-full w-full bg-black" />
        ) : (
          <motion.div
            style={{ scaleX, transformOrigin: "left center" }}
            className="h-full w-full bg-black"
          />
        )}
      </div>
      <div className="flex items-center justify-between font-mono text-[11px] font-medium uppercase tracking-[0.12em]">
        {reducedMotion ? (
          <span className="text-black">{feature.segmentLabel}</span>
        ) : (
          <motion.span style={{ color: labelColor }}>
            {feature.segmentLabel}
          </motion.span>
        )}
        <span className="text-[10px] text-neutral-400">{feature.number}</span>
      </div>
    </div>
  );
}

export function Pricing({ onOpenQuote }) {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState("basic");

  const activePkg =
    PACKAGES_CATALOG.find((p) => p.id === selectedId) || PACKAGES_CATALOG[0];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.82", "end 0.78"],
  });

  return (
    <section
      id="pricing"
      ref={sectionRef}
      className="border-t border-neutral-200 bg-white py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        {/* Top Row: Odometer Total + 3 Package Cards */}
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
                {PRICING_CONTENT.eyebrow}
              </p>
              <span className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-black">
                {PRICING_CONTENT.startingBadge}
              </span>
            </div>
            <h2 className="text-section-display mt-3 font-display font-semibold text-black">
              {PRICING_CONTENT.heading}
            </h2>
            <p className="mt-2 max-w-xl text-base text-neutral-600">
              {PRICING_CONTENT.subtitle}
            </p>
          </div>

          <div className="lg:col-span-6 lg:text-right">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-neutral-500">
              {activePkg.name} · {activePkg.homeType}
            </p>
            <div className="mt-2">
              <OdometerPrice
                amount={activePkg.price}
                className="text-4xl font-semibold tracking-[-0.03em] text-black sm:text-5xl lg:text-[3.75rem]"
              />
            </div>
            <p className="mt-2 text-xs text-neutral-500">
              {PRICING_CONTENT.gstNote}
            </p>
          </div>
        </div>

        {/* 3 Package Cards: BASIC, MEDIUM, HIGH-END */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PACKAGES_CATALOG.map((pkg) => {
            const isSelected = pkg.id === selectedId;
            return (
              <div
                key={pkg.id}
                onClick={() => setSelectedId(pkg.id)}
                className={`cursor-pointer rounded-3xl border p-7 transition-all duration-300 flex flex-col justify-between ${
                  isSelected
                    ? "border-black bg-black text-white shadow-[0_28px_64px_-20px_rgba(0,0,0,0.22)]"
                    : "border-neutral-200 bg-white text-black hover:border-neutral-400"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-[11px] font-medium uppercase tracking-[0.18em] ${
                        isSelected ? "text-neutral-400" : "text-neutral-500"
                      }`}
                    >
                      {pkg.tierBadge}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isSelected ? "bg-accent" : "bg-neutral-300"
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">
                    {pkg.name}
                  </h3>
                  <p
                    className={`mt-1 text-sm ${
                      isSelected ? "text-neutral-300" : "text-neutral-600"
                    }`}
                  >
                    {pkg.subtitle}
                  </p>

                  <p className="mt-6 font-mono text-3xl font-semibold tracking-tight">
                    {pkg.priceFormatted}
                  </p>

                  <ul
                    className={`mt-6 space-y-2.5 border-t pt-5 text-xs sm:text-sm ${
                      isSelected
                        ? "border-white/15 text-neutral-200"
                        : "border-neutral-200 text-neutral-700"
                    }`}
                  >
                    {pkg.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                            isSelected ? "text-accent" : "text-black"
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <Button
                    type="button"
                    variant={isSelected ? "outline" : "default"}
                    className={`w-full ${
                      isSelected
                        ? "border-white bg-white text-black hover:bg-neutral-100"
                        : ""
                    }`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedId(pkg.id);
                      onOpenQuote(
                        pkg.homeType,
                        `Interested in ${pkg.name} (${pkg.homeType} · ${pkg.priceFormatted})`
                      );
                    }}
                  >
                    {PRICING_CONTENT.ctaLabel} — {pkg.homeType}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Full Quantity-Wise Itemized Comparison Table */}
        <div className="mt-16">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
                Quantity-Wise Package Comparison
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold tracking-tight text-black">
                Complete Item &amp; Quantity Breakup
              </h3>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
              Basic ₹2,20,216 · Medium ₹4,01,434 · High-End ₹7,47,200
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-neutral-200">
            <table className="w-full min-w-[660px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-neutral-200 bg-neutral-50 font-mono text-[11px] uppercase tracking-wider text-neutral-600">
                  <th className="px-5 py-4 font-semibold text-black">Item</th>
                  <th className="px-4 py-4 font-semibold text-black">Basic Qty</th>
                  <th className="px-4 py-4 font-semibold text-black">Basic Price</th>
                  <th className="px-4 py-4 font-semibold text-black">Medium Qty</th>
                  <th className="px-4 py-4 font-semibold text-black">Medium Price</th>
                  <th className="px-4 py-4 font-semibold text-black">High-End Qty</th>
                  <th className="px-5 py-4 font-semibold text-black">High-End Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 bg-white">
                {PACKAGE_COMPARISON_ITEMS.map((row) => (
                  <tr key={row.item} className="hover:bg-neutral-50/70">
                    <td className="px-5 py-3.5 font-medium text-black">
                      {row.item}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-neutral-600">
                      {row.basic.qty}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-neutral-800">
                      {row.basic.price}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-neutral-600">
                      {row.medium.qty}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-neutral-800">
                      {row.medium.price}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-neutral-600">
                      {row.highEnd.qty}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs font-medium text-black">
                      {row.highEnd.price}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-black bg-neutral-50 font-mono text-xs font-semibold text-black">
                  <td className="px-5 py-4 font-display text-base">Total</td>
                  <td className="px-4 py-4">2BHK</td>
                  <td className="px-4 py-4">₹2,20,216</td>
                  <td className="px-4 py-4">3BHK</td>
                  <td className="px-4 py-4">₹4,01,434</td>
                  <td className="px-4 py-4">4BHK</td>
                  <td className="px-5 py-4">₹7,47,200</td>
                </tr>
              </tfoot>
            </table>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-neutral-500">
            {SITE_META.estimateNote} {PRICING_CONTENT.gstNote}
          </p>
        </div>

        {/* Bottom 6-Segment Scroll-Linked Package Bar */}
        <div className="mt-14 border-t border-neutral-200 pt-10">
          <div className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 lg:grid-cols-6">
            {PACKAGE_FEATURES.map((feature, index) => (
              <ScrollSegment
                key={feature.id}
                feature={feature}
                index={index}
                total={PACKAGE_FEATURES.length}
                progress={scrollYProgress}
                reducedMotion={reducedMotion}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
