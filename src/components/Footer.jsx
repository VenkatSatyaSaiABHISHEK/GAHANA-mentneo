import { FOOTER_CONTENT } from "../data/content";
import { BrandMark } from "./common/BrandMark";

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <BrandMark className="h-4 w-4 text-neutral-950" />
          <span className="font-display text-base font-semibold text-black">
            {FOOTER_CONTENT.brand}
          </span>
          <span className="hidden text-xs text-neutral-500 sm:inline">
            · {FOOTER_CONTENT.packageName}
          </span>
        </div>

        <p className="text-xs text-neutral-500">{FOOTER_CONTENT.copyright}</p>
      </div>
    </footer>
  );
}
