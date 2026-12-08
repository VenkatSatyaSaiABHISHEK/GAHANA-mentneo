import { useState } from "react";
import { Check } from "lucide-react";
import {
  PACKAGE_COMPARISON_ITEMS,
  PACKAGES_CATALOG,
  PRICING_CONTENT,
  SITE_META,
} from "../data/content";
import { Button } from "./ui/button";

export function Pricing({ onOpenQuote }) {
  const [selectedId, setSelectedId] = useState("basic");
  const activePkg =
    PACKAGES_CATALOG.find((pkg) => pkg.id === selectedId) || PACKAGES_CATALOG[0];

  const [basicPkg, mediumPkg, highEndPkg] = PACKAGES_CATALOG;

  return (
    <section
      id="pricing"
      className="border-t border-neutral-200 bg-white py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        {/* Header & Live Selected Package Cost */}
        <div className="grid grid-cols-1 items-end gap-8 border-b border-neutral-200 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-sans text-xs font-medium uppercase tracking-[0.08em] text-neutral-500">
              {PRICING_CONTENT.eyebrow}
            </p>
            <h2 className="text-section-display mt-2 font-display font-medium text-black">
              {PRICING_CONTENT.heading}
            </h2>
            <p className="mt-2.5 max-w-xl text-sm text-neutral-600 sm:text-base">
              {PRICING_CONTENT.subtitle}
            </p>
          </div>

          <div className="lg:col-span-5 lg:text-right">
            <p className="font-mono text-xs text-neutral-500">
              {activePkg.name} · {activePkg.homeType}
            </p>
            <p
              aria-live="polite"
              aria-label={activePkg.priceFormatted}
              className="mt-1 font-display text-4xl font-medium tabular-nums tracking-[-0.02em] text-black sm:text-5xl lg:text-[3.5rem]"
            >
              {activePkg.priceFormatted}
            </p>
            <p className="mt-1.5 text-xs text-neutral-500">
              {PRICING_CONTENT.gstNote}
            </p>
          </div>
        </div>

        {/* 3 Package Tier Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {PACKAGES_CATALOG.map((pkg) => {
            const isSelected = pkg.id === selectedId;
            return (
              <div
                key={pkg.id}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                onClick={() => setSelectedId(pkg.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedId(pkg.id);
                  }
                }}
                className={`flex cursor-pointer flex-col justify-between rounded-lg border p-6 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 sm:p-7 ${
                  isSelected
                    ? "border-neutral-950 bg-neutral-950 text-white"
                    : "border-neutral-200 bg-white text-black hover:border-neutral-400"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between border-b border-current/10 pb-3">
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        isSelected ? "text-neutral-300" : "text-neutral-500"
                      }`}
                    >
                      {pkg.tierBadge}
                    </span>
                    <span
                      className={`font-mono text-[10px] uppercase tracking-[0.06em] ${
                        isSelected ? "text-white" : "text-neutral-400"
                      }`}
                    >
                      {isSelected ? "Selected" : "Select"}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-medium tracking-tight">
                    {pkg.name}
                  </h3>
                  <p
                    className={`mt-1 text-sm ${
                      isSelected ? "text-neutral-300" : "text-neutral-600"
                    }`}
                  >
                    {pkg.subtitle}
                  </p>

                  <p className="mt-5 font-mono text-3xl font-medium tabular-nums">
                    {pkg.priceFormatted}
                  </p>

                  <ul
                    className={`mt-5 space-y-2 border-t pt-5 text-xs sm:text-sm ${
                      isSelected
                        ? "border-white/15 text-neutral-200"
                        : "border-neutral-200 text-neutral-700"
                    }`}
                  >
                    {pkg.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                            isSelected ? "text-white" : "text-neutral-900"
                          }`}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-2">
                  <Button
                    type="button"
                    variant={isSelected ? "inverse" : "default"}
                    className="w-full"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedId(pkg.id);
                      onOpenQuote(
                        pkg.homeType,
                        `${pkg.name} (${pkg.homeType} · ${pkg.priceFormatted})`
                      );
                    }}
                  >
                    Get {pkg.homeType} Quote
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Full Itemized Comparison Ledger */}
        <div className="mt-16 sm:mt-20">
          <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-sans text-xs font-medium uppercase tracking-[0.08em] text-neutral-500">
                Hardware Schedule
              </p>
              <h3 className="mt-1 font-display text-2xl font-medium tracking-tight text-black">
                Itemized Breakup by Package
              </h3>
            </div>
            <p className="font-mono text-xs tabular-nums text-neutral-500">
              {SITE_META.totalPriceLabel}
            </p>
          </div>

          <div className="overflow-x-auto rounded-lg border border-neutral-200">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-neutral-200 bg-stone font-sans text-xs font-medium text-neutral-600">
                  <th className="py-3.5 pl-5 pr-4">Item</th>
                  <th className="px-3 py-3.5 text-right">Basic Qty</th>
                  <th className="px-3 py-3.5 text-right">Basic Price</th>
                  <th className="px-3 py-3.5 text-right">Medium Qty</th>
                  <th className="px-3 py-3.5 text-right">Medium Price</th>
                  <th className="px-3 py-3.5 text-right">High-End Qty</th>
                  <th className="py-3.5 pl-3 pr-5 text-right">High-End Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 text-sm">
                {PACKAGE_COMPARISON_ITEMS.map((row) => (
                  <tr key={row.item} className="hover:bg-stone/60">
                    <td className="py-3.5 pl-5 pr-4 font-sans font-medium text-black">
                      {row.item}
                    </td>
                    <td className="px-3 py-3.5 text-right font-mono text-xs tabular-nums text-neutral-600">
                      {row.basic.qty}
                    </td>
                    <td className="px-3 py-3.5 text-right font-mono text-xs tabular-nums text-black">
                      {row.basic.price}
                    </td>
                    <td className="px-3 py-3.5 text-right font-mono text-xs tabular-nums text-neutral-600">
                      {row.medium.qty}
                    </td>
                    <td className="px-3 py-3.5 text-right font-mono text-xs tabular-nums text-black">
                      {row.medium.price}
                    </td>
                    <td className="px-3 py-3.5 text-right font-mono text-xs tabular-nums text-neutral-600">
                      {row.highEnd.qty}
                    </td>
                    <td className="py-3.5 pl-3 pr-5 text-right font-mono text-xs tabular-nums text-black">
                      {row.highEnd.price}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-neutral-900 bg-stone font-mono text-xs font-semibold tabular-nums">
                  <td className="py-4 pl-5 pr-4 font-sans text-sm font-semibold text-black">
                    Total Estimated Cost
                  </td>
                  <td className="px-3 py-4 text-right text-neutral-600">
                    {basicPkg.homeType}
                  </td>
                  <td className="px-3 py-4 text-right text-sm text-black">
                    {basicPkg.priceFormatted}
                  </td>
                  <td className="px-3 py-4 text-right text-neutral-600">
                    {mediumPkg.homeType}
                  </td>
                  <td className="px-3 py-4 text-right text-sm text-black">
                    {mediumPkg.priceFormatted}
                  </td>
                  <td className="px-3 py-4 text-right text-neutral-600">
                    {highEndPkg.homeType}
                  </td>
                  <td className="py-4 pl-3 pr-5 text-right text-sm text-black">
                    {highEndPkg.priceFormatted}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-neutral-500">
            {SITE_META.estimateNote}
          </p>
        </div>
      </div>
    </section>
  );
}
