import { FOOTER_CONTENT } from "../data/content";

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white py-10 pb-24 sm:pb-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-6 pr-20 sm:flex-row sm:items-center sm:px-8 sm:pr-28 lg:px-12 lg:pr-32">
        <div className="flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          <span className="font-display text-base font-semibold text-black">
            {FOOTER_CONTENT.brand}
          </span>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-400 sm:inline">
            — {FOOTER_CONTENT.packageName}
          </span>
        </div>

        <p className="font-mono text-xs uppercase tracking-[0.14em] text-neutral-500">
          {FOOTER_CONTENT.copyright}
        </p>
      </div>
    </footer>
  );
}
