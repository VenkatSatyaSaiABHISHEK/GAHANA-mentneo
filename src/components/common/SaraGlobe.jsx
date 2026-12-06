import { useEffect, useRef } from "react";
import { useReducedMotion } from "../../hooks/useReducedMotion";

/**
 * Monochrome 3D rotating dotted globe (inspired by Perplexity / Alexa / Google voice orbs)
 * rendered on an HTML5 canvas for Sara AI Assistant. Strictly monochrome luminous dots.
 */
export function SaraGlobe({ active = false, listening = false, className = "" }) {
  const canvasRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 160;
    canvas.width = size * dpr;
    canvas.height = size * dpr;

    // Generate uniform Fibonacci lattice dots on unit sphere
    const dotCount = 240;
    const points = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < dotCount; i += 1) {
      const y = 1 - (i / (dotCount - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      points.push({
        x: Math.cos(theta) * radiusAtY,
        y,
        z: Math.sin(theta) * radiusAtY,
      });
    }

    let rafId = 0;
    let angle = 0;

    const renderFrame = () => {
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, size, size);

      const cx = size / 2;
      const cy = size / 2;
      const pulse = active || listening ? 1 + Math.sin(angle * 3.2) * 0.04 : 1;
      const radius = 56 * pulse;

      // Subtle monochrome ambient ring glow
      const glowGrad = ctx.createRadialGradient(cx, cy, radius * 0.2, cx, cy, radius * 1.25);
      glowGrad.addColorStop(0, listening ? "rgba(37,99,235,0.16)" : "rgba(0,0,0,0.08)");
      glowGrad.addColorStop(0.7, "rgba(0,0,0,0.03)");
      glowGrad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = glowGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.25, 0, Math.PI * 2);
      ctx.fill();

      const cosY = Math.cos(angle);
      const sinY = Math.sin(angle);
      const tiltX = 0.28;
      const cosX = Math.cos(tiltX);
      const sinX = Math.sin(tiltX);

      const projected = points.map((p) => {
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;

        const persp = 2.6 / (2.6 - z2);
        return {
          sx: cx + x1 * radius * persp,
          sy: cy + y2 * radius * persp,
          z: z2,
          persp,
        };
      });

      // Back-to-front depth sort
      projected.sort((a, b) => a.z - b.z);

      for (const dot of projected) {
        const depthAlpha = Math.max(0.14, Math.min(0.95, (dot.z + 1) * 0.45 + 0.12));
        const dotSize = Math.max(0.85, dot.persp * 1.35);

        ctx.beginPath();
        ctx.arc(dot.sx, dot.sy, dotSize, 0, Math.PI * 2);
        ctx.fillStyle =
          listening && dot.z > 0.45
            ? `rgba(37, 99, 235, ${depthAlpha})`
            : `rgba(12, 12, 14, ${depthAlpha})`;
        ctx.fill();
      }

      ctx.restore();
    };

    if (reducedMotion) {
      renderFrame();
      return undefined;
    }

    const animate = () => {
      angle += listening ? 0.022 : active ? 0.015 : 0.008;
      renderFrame();
      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(rafId);
  }, [active, listening, reducedMotion]);

  return (
    <div
      className={`relative flex items-center justify-center ${className}`}
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        className="h-36 w-36 sm:h-40 sm:w-40"
      />
    </div>
  );
}
