import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAVBAR_CONTENT } from "../data/content";
import { scrollToSection } from "../hooks/useLenis";
import { Button } from "./ui/button";
import { BrandMark } from "./common/BrandMark";

export function Navbar({ onOpenQuote }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (event, href) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    scrollToSection(href);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-neutral-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8 lg:px-12">
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, "#top")}
          className="inline-flex items-center gap-2 rounded-[4px] font-display text-base font-semibold tracking-tight text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-4 sm:text-lg"
        >
          <BrandMark className="h-4 w-4 text-neutral-950" />
          <span>{NAVBAR_CONTENT.brand}</span>
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAVBAR_CONTENT.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="rounded-[4px] text-sm font-medium text-neutral-600 transition-colors hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-4"
            >
              {link.label}
            </a>
          ))}

          <Button size="sm" onClick={onOpenQuote}>
            {NAVBAR_CONTENT.ctaLabel}
          </Button>
        </nav>

        {/* Mobile actions (matched h-9 height) */}
        <div className="flex items-center gap-2 md:hidden">
          <Button size="sm" onClick={onOpenQuote}>
            {NAVBAR_CONTENT.ctaLabel}
          </Button>
          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-[5px] border border-neutral-300 text-black transition-colors hover:border-neutral-950 hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation dropdown */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-neutral-200 bg-white px-6 py-4 md:hidden"
        >
          <div className="flex flex-col space-y-2">
            {NAVBAR_CONTENT.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="border-b border-neutral-100 py-2.5 text-base font-medium text-neutral-800 transition-colors hover:text-black last:border-b-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
