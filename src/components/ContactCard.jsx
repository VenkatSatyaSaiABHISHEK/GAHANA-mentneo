import { useRef, useState } from "react";
import { motion, useSpring } from "framer-motion";
import { Check, Download, Mail, Phone, UserPlus } from "lucide-react";
import { CONTACT_CARD_CONTENT } from "../data/content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { Button } from "./ui/button";

/**
 * Generates and downloads a valid .vcf (vCard 3.0) file for the visiting card contact.
 */
function downloadVCard(back) {
  const nameParts = back.name.trim().split(/\s+/);
  const firstName = nameParts[0] || back.name;
  const lastName = nameParts.slice(1).join(" ");

  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${back.name}`,
    `N:${lastName};${firstName};;;`,
    `ORG:${back.company}`,
    back.designation ? `TITLE:${back.designation}` : null,
    `TEL;TYPE=CELL,VOICE:${back.phoneHref}`,
    `EMAIL;TYPE=INTERNET:${back.email}`,
    `NOTE:${back.tagline}`,
    "END:VCARD",
  ].filter(Boolean);

  const blob = new Blob([lines.join("\r\n")], {
    type: "text/vcard;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "Abhiram_Y_Mentneo_Gahana.vcf";
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

/**
 * Renders a crisp high-resolution visiting card PNG (front & back 3.5:2 layout)
 * onto an offscreen canvas and triggers download.
 */
async function downloadVisitingCardPNG(front, back) {
  if (typeof document !== "undefined" && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed cleanly with loaded fonts
    }
  }

  const cardW = 1050;
  const cardH = 600;
  const gap = 48;
  const pad = 48;

  const canvas = document.createElement("canvas");
  canvas.width = cardW + pad * 2;
  canvas.height = cardH * 2 + gap + pad * 2;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const drawRoundedRect = (x, y, w, h, r) => {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.closePath();
  };

  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // FRONT CARD (Black)
  const fx = pad;
  const fy = pad;
  ctx.save();
  drawRoundedRect(fx, fy, cardW, cardH, 24);
  ctx.fillStyle = "#080809";
  ctx.fill();
  ctx.strokeStyle = "#262626";
  ctx.lineWidth = 2;
  ctx.stroke();

  drawRoundedRect(fx + 20, fy + 20, cardW - 40, cardH - 40, 12);
  ctx.strokeStyle = "rgba(255,255,255,0.12)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  const foil = ctx.createLinearGradient(fx + 240, fy, fx + cardW - 240, fy + cardH);
  foil.addColorStop(0, "#d4d4d8");
  foil.addColorStop(0.5, "#ffffff");
  foil.addColorStop(1, "#a1a1aa");
  ctx.fillStyle = foil;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = '600 104px "Clash Display", system-ui, sans-serif';
  ctx.fillText(front.brandTitle, fx + cardW / 2, fy + cardH / 2 - 14);

  ctx.fillStyle = "#A3A3A3";
  ctx.font = '500 22px "JetBrains Mono", monospace';
  ctx.fillText(
    front.companySub.toUpperCase().split("").join("  "),
    fx + cardW / 2,
    fy + cardH - 68
  );
  ctx.restore();

  // BACK CARD (White)
  const bx = pad;
  const by = pad + cardH + gap;
  ctx.save();
  drawRoundedRect(bx, by, cardW, cardH, 24);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();
  ctx.strokeStyle = "#E5E7EB";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.clip();

  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  const textX = bx + 72;
  let cursorY = by + 150;

  ctx.fillStyle = "#000000";
  ctx.font = '600 48px "Clash Display", system-ui, sans-serif';
  ctx.fillText(back.name.toUpperCase(), textX, cursorY);

  if (back.designation) {
    cursorY += 36;
    ctx.fillStyle = "#525252";
    ctx.font = '500 22px "Satoshi", system-ui, sans-serif';
    ctx.fillText(back.designation, textX, cursorY);
  }

  cursorY += 44;
  ctx.fillStyle = "#171717";
  ctx.font = '600 26px "Satoshi", system-ui, sans-serif';
  ctx.fillText(back.company, textX, cursorY);

  cursorY += 34;
  ctx.fillStyle = "#737373";
  ctx.font = '400 22px "Satoshi", system-ui, sans-serif';
  ctx.fillText(back.tagline, textX, cursorY);

  cursorY += 36;
  ctx.fillStyle = "#E5E7EB";
  ctx.fillRect(textX, cursorY, 440, 2);

  cursorY += 54;
  ctx.fillStyle = "#171717";
  ctx.font = '500 26px "Satoshi", system-ui, sans-serif';
  ctx.fillText(back.email, textX, cursorY);

  cursorY += 44;
  ctx.font = '500 26px "JetBrains Mono", monospace';
  ctx.fillText(back.phoneDisplay, textX, cursorY);
  ctx.restore();

  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "Mentneo_Gahana_Visiting_Card.png";
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  }, "image/png");
}

const GRAIN_PATTERN =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")";

export function ContactCard() {
  const reducedMotion = useReducedMotion();
  const cardRef = useRef(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [copiedField, setCopiedField] = useState(null);
  const [cursorPct, setCursorPct] = useState({ x: 50, y: 50 });

  // Physical spring-eased 3D cursor tilt (max +-8 deg) & floor shadow motion
  const springConfig = { stiffness: 220, damping: 24, mass: 0.6 };
  const tiltX = useSpring(0, springConfig);
  const tiltY = useSpring(0, springConfig);
  const shadowX = useSpring(0, springConfig);
  const shadowY = useSpring(0, springConfig);
  const shadowScale = useSpring(1, springConfig);

  const { front, back, actions } = CONTACT_CARD_CONTENT;

  const handleCardClick = (event) => {
    if (event.target.closest("[data-copy-control]")) return;
    setIsFlipped((prev) => !prev);
  };

  const handleCardKeyDown = (event) => {
    if (event.target.closest("[data-copy-control]")) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setIsFlipped((prev) => !prev);
    }
  };

  const handlePointerMove = (event) => {
    if (reducedMotion || event.pointerType !== "mouse" || !cardRef.current) {
      return;
    }
    const rect = cardRef.current.getBoundingClientRect();
    const px = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
    const nx = (px - 0.5) * 2; // -1..1
    const ny = (py - 0.5) * 2; // -1..1

    tiltX.set(-ny * 8);
    tiltY.set(nx * 8);
    shadowX.set(-nx * 14);
    shadowY.set(-ny * 6);
    shadowScale.set(0.94);
    setCursorPct({ x: px * 100, y: py * 100 });
  };

  const handlePointerLeave = (event) => {
    if (event.pointerType !== "mouse") return;
    tiltX.set(0);
    tiltY.set(0);
    shadowX.set(0);
    shadowY.set(0);
    shadowScale.set(1);
    setCursorPct({ x: 50, y: 50 });
  };

  const handleCopy = async (event, field, value) => {
    event.stopPropagation();
    try {
      if (!navigator.clipboard?.writeText) return;
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 1800);
    } catch {
      // Clipboard write unavailable; allow manual selection cleanly
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-neutral-200 bg-white pt-20 pb-28 sm:pt-28 sm:pb-32"
    >
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <div className="text-center">
          <p className="font-sans text-xs font-medium uppercase tracking-[0.08em] text-neutral-500">
            {CONTACT_CARD_CONTENT.heading}
          </p>
          <h2 className="text-section-display mt-2 font-display font-medium text-black">
            {CONTACT_CARD_CONTENT.subheading}
          </h2>
        </div>

        <motion.div
          initial={
            reducedMotion ? false : { opacity: 0, y: 24, rotateZ: -1 }
          }
          whileInView={{ opacity: 1, y: 0, rotateZ: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-12 flex flex-col items-center"
        >
          <div className="relative w-full max-w-[360px] sm:max-w-[560px]">
            <motion.div
              aria-hidden="true"
              style={
                reducedMotion
                  ? undefined
                  : { x: shadowX, y: shadowY, scale: shadowScale }
              }
              className="pointer-events-none absolute -bottom-7 left-[8%] right-[8%] h-7 rounded-[100%] bg-black/20 blur-xl"
            />

            <div
              ref={cardRef}
              role="button"
              tabIndex={0}
              aria-label="Flip visiting card"
              aria-pressed={isFlipped}
              onClick={handleCardClick}
              onKeyDown={handleCardKeyDown}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              style={{ perspective: "1200px" }}
              className="relative w-full cursor-pointer rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-4"
            >
              {reducedMotion ? (
                <div className="relative aspect-[3.5/2] w-full rounded-xl">
                  {!isFlipped ? (
                    <CardFront front={front} cursorPct={cursorPct} />
                  ) : (
                    <CardBack
                      back={back}
                      copiedField={copiedField}
                      onCopy={handleCopy}
                    />
                  )}
                </div>
              ) : (
                <motion.div
                  style={{
                    rotateX: tiltX,
                    rotateY: tiltY,
                    transformStyle: "preserve-3d",
                  }}
                  className="relative aspect-[3.5/2] w-full"
                >
                  <motion.div
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      transformStyle: "preserve-3d",
                    }}
                    className="relative h-full w-full rounded-xl"
                  >
                    <div
                      aria-hidden="true"
                      style={{ transform: "translateZ(-1.5px)" }}
                      className="pointer-events-none absolute inset-0 rounded-xl border border-neutral-500/40 bg-neutral-700"
                    />
                    <div
                      aria-hidden="true"
                      style={{ transform: "translateZ(0px)" }}
                      className="pointer-events-none absolute inset-0 rounded-xl border border-neutral-400/50 bg-neutral-600"
                    />

                    <div
                      style={{
                        backfaceVisibility: "hidden",
                        transform: "translateZ(2px)",
                      }}
                      className="absolute inset-0"
                    >
                      <CardFront front={front} cursorPct={cursorPct} />
                    </div>

                    <div
                      style={{
                        backfaceVisibility: "hidden",
                        transform: "rotateY(180deg) translateZ(2px)",
                      }}
                      className="absolute inset-0"
                    >
                      <CardBack
                        back={back}
                        copiedField={copiedField}
                        onCopy={handleCopy}
                      />
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </div>
          </div>

          <p className="mt-8 font-sans text-xs font-medium uppercase tracking-[0.08em] text-neutral-400">
            {CONTACT_CARD_CONTENT.flipHint}
          </p>

          <div className="mt-2 h-6" aria-live="polite">
            {copiedField && (
              <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-black px-2.5 py-1 font-mono text-[10px] font-medium text-white">
                <Check className="h-3 w-3" />
                Copied {copiedField}
              </span>
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            <Button asChild size="default">
              <a href={`tel:${back.phoneHref}`}>
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{actions.callLabel}</span>
              </a>
            </Button>

            <Button asChild variant="outline" size="default">
              <a href={`mailto:${back.email}`}>
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{actions.emailLabel}</span>
              </a>
            </Button>

            <Button
              type="button"
              variant="outline"
              size="default"
              onClick={() => downloadVCard(back)}
            >
              <UserPlus className="h-4 w-4" aria-hidden="true" />
              <span>{actions.saveContactLabel}</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              size="default"
              onClick={() => downloadVisitingCardPNG(front, back)}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{actions.downloadCardLabel}</span>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function CardFront({ front, cursorPct }) {
  const foilAngle = 110 + (cursorPct.x - 50) * 0.45;
  const foilShift = 35 + cursorPct.x * 0.4;

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-neutral-800 bg-[#080809] px-6 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2.5 rounded-[4px] border border-white/[0.12]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{ backgroundImage: GRAIN_PATTERN, backgroundSize: "140px 140px" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(280px circle at ${cursorPct.x}% ${cursorPct.y}%, rgba(255,255,255,0.14), transparent 72%)`,
        }}
      />

      <span
        className="relative z-10 bg-clip-text font-display text-4xl font-semibold tracking-[-0.02em] text-transparent sm:text-5xl"
        style={{
          backgroundImage: `linear-gradient(${foilAngle}deg, #d4d4d8 0%, #ffffff ${foilShift}%, #a1a1aa 78%, #ffffff 100%)`,
        }}
      >
        {front.brandTitle}
      </span>

      <span className="absolute bottom-5 z-10 font-mono text-[10px] font-medium uppercase tracking-[0.34em] text-neutral-400 sm:bottom-6 sm:text-[11px]">
        {front.companySub}
      </span>
    </div>
  );
}

function CardBack({ back, copiedField, onCopy }) {
  return (
    <div className="relative flex h-full w-full items-center justify-between overflow-hidden rounded-xl border border-neutral-200 bg-white p-5 text-left sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neutral-200 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: GRAIN_PATTERN, backgroundSize: "140px 140px" }}
      />

      <img
        src="/images/house-watermark.webp"
        alt=""
        aria-hidden="true"
        decoding="async"
        className="pointer-events-none absolute -bottom-7 -left-6 w-40 opacity-15 select-none sm:-bottom-9 sm:-left-8 sm:w-56"
      />

      <div className="relative z-10 max-w-[78%] sm:max-w-[76%]">
        <h3 className="font-display text-xl font-semibold uppercase tracking-[-0.02em] text-black sm:text-2xl">
          {back.name}
        </h3>

        {back.designation && (
          <p className="mt-0.5 text-[11px] font-medium text-neutral-500 sm:text-xs">
            {back.designation}
          </p>
        )}

        <div className="mt-1 sm:mt-1.5">
          <p className="text-xs font-medium text-neutral-900 sm:text-sm">
            {back.company}
          </p>
          <p className="text-[11px] text-neutral-500 sm:text-xs">
            {back.tagline}
          </p>
        </div>

        <div className="my-2.5 h-px w-full max-w-[230px] bg-neutral-200 sm:my-3.5" />

        <div className="space-y-1.5 text-xs text-neutral-800 sm:space-y-2 sm:text-sm">
          <button
            type="button"
            data-copy-control
            onClick={(e) => onCopy(e, "email", back.email)}
            aria-label={`Copy email ${back.email}`}
            className="flex items-center gap-2 rounded-[4px] px-1 py-0.5 text-left font-medium transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
          >
            <Mail className="h-3.5 w-3.5 shrink-0 text-neutral-500" aria-hidden="true" />
            <span className="truncate">{back.email}</span>
            {copiedField === "email" && (
              <span className="font-mono text-[10px] font-medium text-accent">
                Copied
              </span>
            )}
          </button>

          <button
            type="button"
            data-copy-control
            onClick={(e) => onCopy(e, "phone", back.phoneDisplay)}
            aria-label={`Copy phone ${back.phoneDisplay}`}
            className="flex items-center gap-2 rounded-[4px] px-1 py-0.5 text-left font-medium transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
          >
            <Phone className="h-3.5 w-3.5 shrink-0 text-neutral-500" aria-hidden="true" />
            <span className="font-mono text-xs tabular-nums sm:text-sm">
              {back.phoneDisplay}
            </span>
            {copiedField === "phone" && (
              <span className="font-mono text-[10px] font-medium text-accent">
                Copied
              </span>
            )}
          </button>
        </div>
      </div>

      <div className="relative z-10 hidden sm:flex items-end self-end">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-400">
          Gahana · Mentneo
        </p>
      </div>
    </div>
  );
}
