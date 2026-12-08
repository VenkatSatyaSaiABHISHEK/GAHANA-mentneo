import { HOW_IT_WORKS_CONTENT } from "../data/content";

/**
 * Clean 3-column architectural step layout without pinned scroll-jacking.
 */
export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="border-t border-neutral-200 bg-stone py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="font-sans text-xs font-medium uppercase tracking-[0.08em] text-neutral-500">
            {HOW_IT_WORKS_CONTENT.eyebrow}
          </p>
          <h2 className="text-section-display mt-2 font-display font-medium text-black">
            {HOW_IT_WORKS_CONTENT.heading}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-neutral-300/80 bg-neutral-300/80 lg:mt-14 lg:grid-cols-3">
          {HOW_IT_WORKS_CONTENT.steps.map((step) => (
            <article
              key={step.step}
              className="flex flex-col justify-between bg-white p-7 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
                  <span className="font-mono text-xs font-medium tabular-nums text-neutral-900">
                    STEP {step.step}
                  </span>
                  <span className="font-mono text-[11px] text-neutral-500">
                    {step.subtitle}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-2xl font-medium tracking-[-0.02em] text-black sm:text-[1.75rem]">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
                  {step.description}
                </p>
              </div>

              <ul className="mt-8 space-y-2 border-t border-neutral-200 pt-5 text-xs font-medium text-black sm:text-sm">
                {step.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span
                      className="h-px w-3 shrink-0 bg-neutral-400"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
