import { cn } from "../../lib/utils";
import { PACKAGES_CATALOG } from "../../data/content";

/**
 * Unified 2BHK / 3BHK / 4BHK architectural tier selector shared across Simulator and Quote Modal.
 */
export function TierSelector({
  value,
  onChange,
  compact = false,
  ariaLabel = "Select property configuration",
  className = "",
}) {
  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={cn("grid grid-cols-3 gap-2", className)}
    >
      {PACKAGES_CATALOG.map((pkg) => {
        const active = pkg.homeType === value;
        const tierWord = pkg.id === "high-end" ? "High-End" : pkg.id;
        return (
          <button
            key={pkg.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(pkg.homeType)}
            className={cn(
              "rounded-[6px] border text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 active:translate-y-[0.5px]",
              compact ? "px-3 py-2" : "px-3.5 py-2.5",
              active
                ? "border-neutral-950 bg-neutral-950 text-white"
                : "border-neutral-300 bg-white text-neutral-950 hover:border-neutral-950 hover:bg-neutral-50"
            )}
          >
            <span
              className={cn(
                "block font-display font-semibold tracking-tight",
                compact ? "text-xs" : "text-sm"
              )}
            >
              {pkg.homeType}
            </span>
            <span
              className={cn(
                "mt-0.5 block font-mono text-[10px] capitalize tabular-nums tracking-[0.02em]",
                active ? "text-neutral-300" : "text-neutral-500"
              )}
            >
              {compact ? pkg.priceFormatted : `${tierWord} · ${pkg.priceFormatted}`}
            </span>
          </button>
        );
      })}
    </div>
  );
}
