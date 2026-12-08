import { NUMBERED_FEATURES_CONTENT, PACKAGE_FEATURES } from "../data/content";

/**
 * High-contrast architectural specification index summarizing hardware counts
 * across the six system layers on a warm stone band.
 */
export function NumberedFeatures() {
  return (
    <section
      id="features"
      className="border-t border-neutral-200 bg-stone py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-neutral-300/80 pb-8 sm:mb-14 sm:flex-row sm:items-end">
          <div>
            <p className="font-sans text-xs font-medium uppercase tracking-[0.08em] text-neutral-500">
              {NUMBERED_FEATURES_CONTENT.eyebrow}
            </p>
            <h2 className="text-section-display mt-2 font-display font-medium text-black">
              {NUMBERED_FEATURES_CONTENT.heading}
            </h2>
          </div>
          <p className="font-mono text-xs tabular-nums text-neutral-600">
            01 – 06 SYSTEM ARCHITECTURE
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-neutral-300/80 bg-neutral-300/80 md:grid-cols-2 lg:grid-cols-3">
          {PACKAGE_FEATURES.map((feature) => (
            <div
              key={feature.id}
              className="flex flex-col justify-between bg-white p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-medium tabular-nums text-neutral-400">
                    {feature.number}
                  </span>
                  <span className="font-mono text-[11px] tabular-nums text-neutral-500">
                    {feature.shortSpec}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-medium tracking-[-0.02em] text-black">
                  {feature.heading}
                </h3>
              </div>

              <ul className="mt-6 space-y-2 border-t border-neutral-200 pt-4 text-xs text-neutral-700 sm:text-sm">
                {feature.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-2.5">
                    <span className="h-px w-3 shrink-0 bg-neutral-400" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
