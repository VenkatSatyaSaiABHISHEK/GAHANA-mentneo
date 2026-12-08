import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Wifi } from "lucide-react";
import { useReducedMotion } from "../../hooks/useReducedMotion";

const ROOM_LAYOUTS = {
  "2BHK": {
    gridLabel: "2BHK · BASIC · 2 ROOM CONTROLLERS",
    rooms: [
      {
        id: "living",
        name: "Living & Dining",
        ctrlLabel: "RC-01",
        x: 32,
        y: 32,
        w: 368,
        h: 244,
        hasController: true,
        ctrlX: 382,
        ctrlY: 148,
        hasFan: true,
        fanX: 214,
        fanY: 142,
        lightPoints: [
          { x: 126, y: 86 },
          { x: 298, y: 86 },
        ],
        furniture: "living",
      },
      {
        id: "bed-1",
        name: "Bedroom 01",
        ctrlLabel: "RC-02",
        x: 400,
        y: 32,
        w: 248,
        h: 204,
        hasController: true,
        ctrlX: 414,
        ctrlY: 112,
        hasFan: true,
        fanX: 526,
        fanY: 132,
        lightPoints: [{ x: 526, y: 74 }],
        furniture: "bed-right",
      },
      {
        id: "bed-2",
        name: "Bedroom 02",
        ctrlLabel: "Relay CH1",
        x: 400,
        y: 236,
        w: 248,
        h: 192,
        hasController: false,
        hasFan: true,
        fanX: 526,
        fanY: 328,
        lightPoints: [{ x: 526, y: 274 }],
        furniture: "bed-right",
      },
      {
        id: "entry",
        name: "Kitchen & Main Entry",
        ctrlLabel: "Relay CH2",
        x: 32,
        y: 276,
        w: 368,
        h: 152,
        hasController: false,
        hasFan: false,
        lightPoints: [{ x: 114, y: 326 }],
        furniture: "kitchen-entry",
      },
    ],
    interiorDoors: [
      { x1: 400, y1: 170, x2: 400, y2: 208, arc: "M 400 170 A 38 38 0 0 1 438 208 L 400 208" },
      { x1: 310, y1: 276, x2: 348, y2: 276, arc: "M 310 276 A 38 38 0 0 0 348 238 L 348 276" },
      { x1: 400, y1: 280, x2: 400, y2: 318, arc: "M 400 280 A 38 38 0 0 1 438 318 L 400 318" },
    ],
    doorSensors: [{ x: 364, y: 424, label: "D1" }],
    wifiAPs: [{ x: 278, y: 204, r: 195, label: "AP-01" }],
    presenceZones: [],
    curtains: [],
    gatewayPos: { x: 196, y: 294 },
    daliPos: null,
    touchPanelPos: null,
    vdpPos: null,
    hasTouchPanel: false,
    hasVdp: false,
    hasDali: false,
  },
  "3BHK": {
    gridLabel: "3BHK · MEDIUM · 4 ROOM CONTROLLERS",
    rooms: [
      {
        id: "living",
        name: "Living & Dining",
        ctrlLabel: "RC-01",
        x: 32,
        y: 32,
        w: 306,
        h: 238,
        hasController: true,
        ctrlX: 322,
        ctrlY: 146,
        hasFan: true,
        fanX: 184,
        fanY: 142,
        lightPoints: [
          { x: 108, y: 84 },
          { x: 256, y: 84 },
        ],
        furniture: "living",
      },
      {
        id: "bed-1",
        name: "Master Bedroom",
        ctrlLabel: "RC-02",
        x: 338,
        y: 32,
        w: 310,
        h: 196,
        hasController: true,
        ctrlX: 354,
        ctrlY: 104,
        hasFan: true,
        fanX: 492,
        fanY: 128,
        lightPoints: [{ x: 492, y: 72 }],
        furniture: "bed-right",
      },
      {
        id: "bed-2",
        name: "Bedroom 02",
        ctrlLabel: "RC-03",
        x: 338,
        y: 228,
        w: 155,
        h: 200,
        hasController: true,
        ctrlX: 352,
        ctrlY: 298,
        hasFan: true,
        fanX: 416,
        fanY: 324,
        lightPoints: [{ x: 416, y: 268 }],
        furniture: "bed-compact",
      },
      {
        id: "bed-3",
        name: "Bedroom 03",
        ctrlLabel: "RC-04",
        x: 493,
        y: 228,
        w: 155,
        h: 200,
        hasController: true,
        ctrlX: 508,
        ctrlY: 298,
        hasFan: false,
        lightPoints: [{ x: 570, y: 274 }],
        furniture: "bed-compact",
      },
      {
        id: "entry",
        name: "Kitchen & Entry Foyer",
        ctrlLabel: "Relays",
        x: 32,
        y: 270,
        w: 306,
        h: 158,
        hasController: false,
        hasFan: false,
        lightPoints: [{ x: 112, y: 324 }],
        furniture: "kitchen-entry",
      },
    ],
    interiorDoors: [
      { x1: 338, y1: 168, x2: 338, y2: 204, arc: "M 338 168 A 36 36 0 0 1 374 204 L 338 204" },
      { x1: 258, y1: 270, x2: 296, y2: 270, arc: "M 258 270 A 38 38 0 0 0 296 232 L 296 270" },
      { x1: 338, y1: 352, x2: 338, y2: 388, arc: "M 338 352 A 36 36 0 0 1 374 388 L 338 388" },
      { x1: 493, y1: 244, x2: 493, y2: 280, arc: "M 493 244 A 36 36 0 0 1 529 280 L 493 280" },
    ],
    doorSensors: [
      { x: 304, y: 424, label: "D1" },
      { x: 338, y: 170, label: "D2" },
    ],
    wifiAPs: [
      { x: 184, y: 206, r: 165, label: "AP-01" },
      { x: 492, y: 222, r: 175, label: "AP-02" },
    ],
    presenceZones: [
      { x: 64, y: 196, label: "P1" },
      { x: 376, y: 178, label: "P2" },
    ],
    curtains: [{ x: 438, y: 32, w: 124, label: "Curtain 01" }],
    gatewayPos: { x: 176, y: 292 },
    daliPos: null,
    touchPanelPos: { x: 202, y: 265 },
    vdpPos: { x: 312, y: 420 },
    hasTouchPanel: true,
    hasVdp: true,
    hasDali: false,
  },
  "4BHK": {
    gridLabel: "4BHK · HIGH-END · 6 ROOM CONTROLLERS",
    rooms: [
      {
        id: "living",
        name: "Grand Living",
        ctrlLabel: "RC-01",
        x: 32,
        y: 32,
        w: 272,
        h: 236,
        hasController: true,
        ctrlX: 288,
        ctrlY: 138,
        hasFan: true,
        fanX: 168,
        fanY: 142,
        lightPoints: [
          { x: 96, y: 82 },
          { x: 236, y: 82 },
        ],
        furniture: "living",
      },
      {
        id: "bed-1",
        name: "Master Bedroom",
        ctrlLabel: "RC-02",
        x: 304,
        y: 32,
        w: 174,
        h: 198,
        hasController: true,
        ctrlX: 318,
        ctrlY: 110,
        hasFan: true,
        fanX: 392,
        fanY: 130,
        lightPoints: [{ x: 392, y: 74 }],
        furniture: "bed-compact",
      },
      {
        id: "bed-2",
        name: "Bedroom 02",
        ctrlLabel: "RC-03",
        x: 478,
        y: 32,
        w: 170,
        h: 198,
        hasController: true,
        ctrlX: 492,
        ctrlY: 110,
        hasFan: true,
        fanX: 564,
        fanY: 130,
        lightPoints: [{ x: 564, y: 74 }],
        furniture: "bed-compact",
      },
      {
        id: "bed-3",
        name: "Bedroom 03",
        ctrlLabel: "RC-04",
        x: 304,
        y: 230,
        w: 174,
        h: 198,
        hasController: true,
        ctrlX: 318,
        ctrlY: 298,
        hasFan: false,
        lightPoints: [{ x: 392, y: 276 }],
        furniture: "bed-compact",
      },
      {
        id: "bed-4",
        name: "Bedroom 04",
        ctrlLabel: "RC-05",
        x: 478,
        y: 230,
        w: 170,
        h: 198,
        hasController: true,
        ctrlX: 492,
        ctrlY: 298,
        hasFan: false,
        lightPoints: [{ x: 564, y: 276 }],
        furniture: "bed-compact",
      },
      {
        id: "entry",
        name: "Kitchen & Foyer",
        ctrlLabel: "RC-06",
        x: 32,
        y: 268,
        w: 272,
        h: 160,
        hasController: true,
        ctrlX: 288,
        ctrlY: 344,
        hasFan: false,
        lightPoints: [{ x: 102, y: 324 }],
        furniture: "kitchen-entry",
      },
    ],
    interiorDoors: [
      { x1: 304, y1: 168, x2: 304, y2: 202, arc: "M 304 168 A 34 34 0 0 1 338 202 L 304 202" },
      { x1: 478, y1: 168, x2: 478, y2: 202, arc: "M 478 168 A 34 34 0 0 1 512 202 L 478 202" },
      { x1: 230, y1: 268, x2: 266, y2: 268, arc: "M 230 268 A 36 36 0 0 0 266 232 L 266 268" },
      { x1: 304, y1: 356, x2: 304, y2: 390, arc: "M 304 356 A 34 34 0 0 1 338 390 L 304 390" },
      { x1: 478, y1: 356, x2: 478, y2: 390, arc: "M 478 356 A 34 34 0 0 1 512 390 L 478 390" },
    ],
    doorSensors: [
      { x: 268, y: 424, label: "D1" },
      { x: 304, y: 170, label: "D2" },
      { x: 478, y: 170, label: "D3" },
      { x: 478, y: 358, label: "D4" },
    ],
    wifiAPs: [
      { x: 158, y: 196, r: 145, label: "AP-01" },
      { x: 394, y: 155, r: 140, label: "AP-02" },
      { x: 548, y: 304, r: 145, label: "AP-03" },
    ],
    presenceZones: [
      { x: 64, y: 192, label: "P1" },
      { x: 334, y: 186, label: "P2" },
      { x: 510, y: 186, label: "P3" },
      { x: 334, y: 330, label: "P4" },
    ],
    curtains: [
      { x: 102, y: 32, w: 124, label: "Curtain 01" },
      { x: 336, y: 32, w: 110, label: "Curtain 02" },
    ],
    gatewayPos: { x: 158, y: 288 },
    daliPos: { x: 230, y: 288 },
    touchPanelPos: { x: 172, y: 263 },
    vdpPos: { x: 276, y: 420 },
    hasTouchPanel: true,
    hasVdp: true,
    hasDali: true,
  },
};

function RoomFurniture({ type, x, y, w, h }) {
  if (type === "living") {
    return (
      <g stroke="#CBD5E1" strokeWidth="1.2" fill="#FFFFFF">
        <rect x={x + 26} y={y + h - 54} width={Math.min(130, w * 0.45)} height={34} rx="4" />
        <rect x={x + 34} y={y + h - 46} width={Math.min(114, w * 0.39)} height={20} rx="2" fill="#F8FAFC" />
        <rect x={x + 48} y={y + h - 78} width={Math.min(82, w * 0.28)} height={16} rx="2" />
      </g>
    );
  }
  if (type === "bed-right" || type === "bed-compact") {
    const bedW = type === "bed-compact" ? 76 : 96;
    const bedH = type === "bed-compact" ? 58 : 74;
    const bx = x + w - bedW - 18;
    const by = y + h - bedH - 18;
    return (
      <g stroke="#CBD5E1" strokeWidth="1.2" fill="#FFFFFF">
        <rect x={bx} y={by} width={bedW} height={bedH} rx="3" />
        <rect x={bx + 8} y={by + 6} width={bedW / 2 - 12} height={14} rx="2" fill="#F8FAFC" />
        <rect x={bx + bedW / 2 + 4} y={by + 6} width={bedW / 2 - 12} height={14} rx="2" fill="#F8FAFC" />
      </g>
    );
  }
  if (type === "kitchen-entry") {
    return (
      <g stroke="#CBD5E1" strokeWidth="1.2" fill="#FFFFFF">
        <rect x={x + 14} y={y + h - 42} width={108} height={28} rx="2" fill="#F4F4F5" />
        <circle cx={x + 40} cy={y + h - 28} r="5" />
        <circle cx={x + 62} cy={y + h - 28} r="5" />
        {/* Main Entrance CAD Door Opening & 90-degree Swing Arc */}
        <line x1={x + w - 82} y1={y + h} x2={x + w - 38} y2={y + h} stroke="#FAFAFA" strokeWidth="4" />
        <path
          d={`M ${x + w - 82} ${y + h} A 44 44 0 0 1 ${x + w - 38} ${y + h - 44} L ${x + w - 38} ${y + h}`}
          fill="none"
          stroke="#94A3B8"
          strokeWidth="1.2"
          strokeDasharray="3 3"
        />
      </g>
    );
  }
  return null;
}

/**
 * Architectural CAD Blueprint Simulator dynamically adapting across
 * 2BHK (Basic), 3BHK (Medium), and 4BHK (High-End) smart home configurations.
 */
export function HomeFloorSimulator({
  homeType = "2BHK",
  roomLights,
  dimmingLevel = 100,
  fanSpeed = 3,
  curtainOpenPct = 50,
  presenceActive = false,
  doorOpen = false,
  showWifiMesh = false,
  onToggleWifiMesh,
  vdpRinging = false,
  onToggleRoomLight,
}) {
  const reducedMotion = useReducedMotion();
  const svgRef = useRef(null);
  const layout = ROOM_LAYOUTS[homeType] || ROOM_LAYOUTS["2BHK"];

  useEffect(() => {
    const activeRefs = svgRef.current
      ? Array.from(svgRef.current.querySelectorAll("[data-fan-rotor]"))
      : [];
    if (reducedMotion || fanSpeed === 0) {
      activeRefs.forEach((el) => gsap.killTweensOf(el));
      return undefined;
    }
    const duration = Math.max(0.35, 1.8 - fanSpeed * 0.25);
    const tweens = activeRefs.map((el) =>
      gsap.to(el, {
        rotation: "+=360",
        duration,
        repeat: -1,
        ease: "none",
      })
    );
    return () => tweens.forEach((t) => t.kill());
  }, [fanSpeed, homeType, reducedMotion]);

  const effectiveDimOpacity = layout.hasDali
    ? Math.max(0.16, dimmingLevel / 100)
    : 0.92;

  return (
    <div className="rounded-lg border border-neutral-200 bg-white p-4 sm:p-6">
      {/* Header + Blueprint Layer Controls */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 pb-3.5">
        <div>
          <p className="font-mono text-[11px] font-medium tabular-nums text-neutral-500">
            {layout.gridLabel}
          </p>
          <p className="font-display text-base font-medium text-black sm:text-lg">
            Sample Architectural Floorplan
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-pressed={showWifiMesh}
            onClick={onToggleWifiMesh}
            className={`inline-flex items-center gap-1.5 rounded-[5px] border px-3 py-1.5 font-mono text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black ${
              showWifiMesh
                ? "border-neutral-950 bg-neutral-950 text-white"
                : "border-neutral-300 bg-white text-neutral-700 hover:border-neutral-950 hover:text-black"
            }`}
          >
            <Wifi className="h-3.5 w-3.5" aria-hidden="true" />
            <span>WiFi Layer ({layout.wifiAPs.length} AP)</span>
          </button>
        </div>
      </div>

      {/* Crisp Blueprint CAD Viewport */}
      <div className="relative aspect-[17/11.5] w-full overflow-hidden rounded-[6px] border border-neutral-200 bg-[#FAFAFA]">
        <svg
          ref={svgRef}
          viewBox="0 0 680 460"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label={`${homeType} interactive floorplan`}
          className="h-full w-full select-none"
        >
          <defs>
            <pattern id="cadGrid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#EFEFEF" strokeWidth="1" />
            </pattern>
            <clipPath id="houseEnvelope">
              <rect x="32" y="32" width="616" height="396" rx="2" />
            </clipPath>
            <radialGradient id="warmLampPool" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.65" />
              <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="680" height="460" fill="url(#cadGrid)" />

          {/* Structural Perimeter Envelope */}
          <rect
            x="32"
            y="32"
            width="616"
            height="396"
            stroke="#111111"
            strokeWidth="2.8"
            fill="#FFFFFF"
          />

          {/* Interactive Rooms */}
          {layout.rooms.map((room) => {
            const isLit = Boolean(roomLights[room.id]);
            const fanCenterX = room.fanX ?? room.x + room.w / 2;
            const fanCenterY = room.fanY ?? room.y + room.h / 2;

            return (
              <g
                key={room.id}
                role="button"
                tabIndex={0}
                aria-pressed={isLit}
                aria-label={`Toggle ${room.name} lighting (${isLit ? "On" : "Off"})`}
                onClick={() => onToggleRoomLight(room.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onToggleRoomLight(room.id);
                  }
                }}
                className="cursor-pointer focus-visible:outline-none"
              >
                <rect
                  x={room.x}
                  y={room.y}
                  width={room.w}
                  height={room.h}
                  fill={isLit ? "#FFFBEB" : "#FFFFFF"}
                  fillOpacity={isLit ? Math.max(0.4, effectiveDimOpacity * 0.9) : 1}
                  stroke="#27272A"
                  strokeWidth="1.5"
                />

                <RoomFurniture type={room.furniture} x={room.x} y={room.y} w={room.w} h={room.h} />

                {/* Warm Recessed Luminaires */}
                {room.lightPoints.map((lp, lIdx) => (
                  <g key={lIdx}>
                    {isLit && (
                      <circle
                        cx={lp.x}
                        cy={lp.y}
                        r={layout.hasDali ? 18 + dimmingLevel * 0.24 : 34}
                        fill="url(#warmLampPool)"
                        opacity={effectiveDimOpacity}
                      />
                    )}
                    <circle
                      cx={lp.x}
                      cy={lp.y}
                      r="5.5"
                      fill={isLit ? "#F59E0B" : "#E5E7EB"}
                      stroke="#111111"
                      strokeWidth="1.2"
                    />
                    <path
                      d={`M ${lp.x - 3} ${lp.y - 3} L ${lp.x + 3} ${lp.y + 3} M ${lp.x + 3} ${lp.y - 3} L ${lp.x - 3} ${lp.y + 3}`}
                      stroke={isLit ? "#111111" : "#6B7280"}
                      strokeWidth="0.9"
                    />
                  </g>
                ))}

                {/* Architectural 3-Blade Ceiling Fan CAD Symbol */}
                {room.hasFan && (
                  <g>
                    <circle
                      cx={fanCenterX}
                      cy={fanCenterY}
                      r="19"
                      fill="none"
                      stroke="#E5E7EB"
                      strokeDasharray="3 3"
                    />
                    <g
                      data-fan-rotor
                      style={{ transformOrigin: `${fanCenterX}px ${fanCenterY}px` }}
                    >
                      <path
                        d={`M ${fanCenterX} ${fanCenterY} L ${fanCenterX - 2.5} ${fanCenterY - 17} Q ${fanCenterX} ${fanCenterY - 19} ${fanCenterX + 2.5} ${fanCenterY - 17} Z`}
                        fill={fanSpeed > 0 ? "#171717" : "#9CA3AF"}
                      />
                      <path
                        d={`M ${fanCenterX} ${fanCenterY} L ${fanCenterX + 15.5} ${fanCenterY + 6.5} Q ${fanCenterX + 14.5} ${fanCenterY + 10.5} ${fanCenterX + 11.5} ${fanCenterY + 10} Z`}
                        fill={fanSpeed > 0 ? "#171717" : "#9CA3AF"}
                      />
                      <path
                        d={`M ${fanCenterX} ${fanCenterY} L ${fanCenterX - 15.5} ${fanCenterY + 6.5} Q ${fanCenterX - 14.5} ${fanCenterY + 10.5} ${fanCenterX - 11.5} ${fanCenterY + 10} Z`}
                        fill={fanSpeed > 0 ? "#171717" : "#9CA3AF"}
                      />
                    </g>
                    <circle cx={fanCenterX} cy={fanCenterY} r="3.5" fill="#111111" />
                  </g>
                )}

                {/* Smart Room Controller Node */}
                {room.hasController && (
                  <g>
                    <rect
                      x={room.ctrlX - 6}
                      y={room.ctrlY - 6}
                      width="12"
                      height="12"
                      rx="2"
                      fill="#111111"
                    />
                    <rect
                      x={room.ctrlX - 2.5}
                      y={room.ctrlY - 2.5}
                      width="5"
                      height="5"
                      rx="1"
                      fill={isLit ? "#F59E0B" : "#71717A"}
                    />
                  </g>
                )}

                {/* Room Label & Controller Designation */}
                <text
                  x={room.x + 12}
                  y={room.y + 20}
                  fill="#111111"
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="600"
                >
                  {room.name.toUpperCase()}
                </text>
                <text
                  x={room.x + 12}
                  y={room.y + 32}
                  fill="#6B7280"
                  fontSize="8"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {room.ctrlLabel} · {isLit ? (layout.hasDali ? `${dimmingLevel}%` : "ON") : "OFF"}
                </text>
              </g>
            );
          })}

          {/* Interior Doorway Swings Connecting Rooms */}
          {layout.interiorDoors.map((d, idx) => (
            <g key={idx}>
              <line x1={d.x1} y1={d.y1} x2={d.x2} y2={d.y2} stroke="#FFFFFF" strokeWidth="3.5" />
              <path
                d={d.arc}
                fill="none"
                stroke="#94A3B8"
                strokeWidth="1.1"
                strokeDasharray="3 3"
              />
            </g>
          ))}

          {/* Glazed Window Frames & Motorized Curtains (Medium & High-End) */}
          {layout.curtains.map((c, idx) => {
            const visibleTrackW = Math.max(12, ((100 - curtainOpenPct) / 100) * (c.w / 2));
            return (
              <g key={idx}>
                <line x1={c.x} y1={c.y} x2={c.x + c.w} y2={c.y} stroke="#FFFFFF" strokeWidth="4" />
                <line x1={c.x} y1={c.y - 1.5} x2={c.x + c.w} y2={c.y - 1.5} stroke="#111111" strokeWidth="1.2" />
                <line x1={c.x} y1={c.y + 1.5} x2={c.x + c.w} y2={c.y + 1.5} stroke="#111111" strokeWidth="1.2" />
                <rect x={c.x + 2} y={c.y + 3} width={visibleTrackW} height="5" rx="1" fill="#1E40AF" />
                <rect
                  x={c.x + c.w - visibleTrackW - 2}
                  y={c.y + 3}
                  width={visibleTrackW}
                  height="5"
                  rx="1"
                  fill="#1E40AF"
                />
                <text
                  x={c.x + c.w / 2}
                  y={c.y + 18}
                  textAnchor="middle"
                  fill="#475569"
                  fontSize="7.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {c.label} ({curtainOpenPct}%)
                </text>
              </g>
            );
          })}

          {/* mmWave Presence Sensors (Positioned Clear of Ceiling Fan Blades) */}
          {layout.presenceZones.map((pz, idx) => (
            <g key={idx}>
              <circle
                cx={pz.x}
                cy={pz.y}
                r={presenceActive ? "22" : "12"}
                fill="#1E40AF"
                opacity={presenceActive ? "0.1" : "0.04"}
                stroke="#1E40AF"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <circle
                cx={pz.x}
                cy={pz.y}
                r="4.5"
                fill={presenceActive ? "#1E40AF" : "#FFFFFF"}
                stroke="#111111"
                strokeWidth="1.2"
              />
              <text
                x={pz.x + 8}
                y={pz.y + 3}
                fill="#334155"
                fontSize="7.5"
                fontFamily="JetBrains Mono, monospace"
              >
                {pz.label}
              </text>
            </g>
          ))}

          {/* Smart Door Contact Sensors */}
          {layout.doorSensors.map((ds, idx) => (
            <g key={idx}>
              <rect
                x={ds.x - 5}
                y={ds.y - 5}
                width="10"
                height="10"
                rx="1.5"
                fill={doorOpen ? "#1E40AF" : "#FFFFFF"}
                stroke="#111111"
                strokeWidth="1.4"
              />
              <text
                x={ds.x}
                y={ds.y - 9}
                textAnchor="middle"
                fill="#475569"
                fontSize="7"
                fontFamily="JetBrains Mono, monospace"
              >
                {ds.label}
              </text>
            </g>
          ))}

          {/* Isolated ELV Utility Cabinet (Clear of Kitchen Stove Counter) */}
          <g>
            <rect
              x={layout.gatewayPos.x}
              y={layout.gatewayPos.y}
              width="66"
              height="28"
              rx="2.5"
              fill="#111111"
            />
            <text
              x={layout.gatewayPos.x + 33}
              y={layout.gatewayPos.y + 17}
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="8"
              fontFamily="JetBrains Mono, monospace"
            >
              GATEWAY
            </text>
          </g>

          {/* High-End DALI Dimming Gateway inside Utility Bay */}
          {layout.hasDali && layout.daliPos && (
            <g>
              <rect
                x={layout.daliPos.x}
                y={layout.daliPos.y}
                width="48"
                height="28"
                rx="2.5"
                fill="#F4F4F5"
                stroke="#111111"
                strokeWidth="1.4"
              />
              <text
                x={layout.daliPos.x + 24}
                y={layout.daliPos.y + 17}
                textAnchor="middle"
                fill="#111111"
                fontSize="8"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="600"
              >
                DALI
              </text>
            </g>
          )}

          {/* Wall-Mounted Smart Touch Panel (Medium & High-End) */}
          {layout.hasTouchPanel && layout.touchPanelPos && (
            <g>
              <rect
                x={layout.touchPanelPos.x}
                y={layout.touchPanelPos.y}
                width="34"
                height="10"
                rx="2"
                fill="#111111"
              />
              <rect
                x={layout.touchPanelPos.x + 4}
                y={layout.touchPanelPos.y + 2}
                width="26"
                height="6"
                rx="1"
                fill="#1E40AF"
              />
              <text
                x={layout.touchPanelPos.x + 17}
                y={layout.touchPanelPos.y - 5}
                textAnchor="middle"
                fill="#334155"
                fontSize="7"
                fontFamily="JetBrains Mono, monospace"
              >
                TP-01
              </text>
            </g>
          )}

          {/* Entry Video Door Phone Unit (Aligned to Entry Door Jamb) */}
          {layout.hasVdp && layout.vdpPos && (
            <g>
              <rect
                x={layout.vdpPos.x}
                y={layout.vdpPos.y}
                width="18"
                height="14"
                rx="2"
                fill={vdpRinging ? "#1E40AF" : "#111111"}
              />
              {vdpRinging && (
                <circle
                  cx={layout.vdpPos.x + 9}
                  cy={layout.vdpPos.y + 7}
                  r="16"
                  stroke="#1E40AF"
                  strokeWidth="1.4"
                  opacity="0.55"
                />
              )}
              <text
                x={layout.vdpPos.x + 9}
                y={layout.vdpPos.y + 23}
                textAnchor="middle"
                fill="#334155"
                fontSize="7"
                fontFamily="JetBrains Mono, monospace"
              >
                VDP
              </text>
            </g>
          )}

          {/* Clipped WiFi AP Coverage Rings Inside Building Perimeter */}
          <g clipPath="url(#houseEnvelope)">
            {layout.wifiAPs.map((ap, idx) => (
              <g key={idx}>
                {showWifiMesh && (
                  <>
                    <circle
                      cx={ap.x}
                      cy={ap.y}
                      r={ap.r}
                      fill="#1E40AF"
                      opacity="0.06"
                      stroke="#1E40AF"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                    />
                    <circle
                      cx={ap.x}
                      cy={ap.y}
                      r={ap.r * 0.52}
                      fill="none"
                      stroke="#1E40AF"
                      strokeWidth="0.9"
                      opacity="0.35"
                    />
                  </>
                )}
              </g>
            ))}
          </g>

          {/* WiFi AP Ceiling Nodes */}
          {layout.wifiAPs.map((ap, idx) => (
            <g key={idx}>
              <circle
                cx={ap.x}
                cy={ap.y}
                r="4.5"
                fill="#FFFFFF"
                stroke="#1E40AF"
                strokeWidth="1.6"
              />
              <text
                x={ap.x + 8}
                y={ap.y + 3}
                fill="#1E40AF"
                fontSize="7"
                fontFamily="JetBrains Mono, monospace"
              >
                {ap.label}
              </text>
            </g>
          ))}
        </svg>
      </div>

      {/* Non-Occluding Video Door Call Banner Below Floorplan */}
      {layout.hasVdp && vdpRinging && (
        <div
          role="status"
          className="mt-3 flex items-center justify-between rounded-[6px] border border-accent/30 bg-accent/5 px-3.5 py-2 text-xs text-black"
        >
          <span className="font-medium">
            Video Door Phone · Front entrance visitor bell active
          </span>
          <span className="font-mono text-[11px] font-medium text-accent">
            Intercom Live
          </span>
        </div>
      )}

      {/* Complete Architectural Legend */}
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-neutral-200 pt-3 font-mono text-[10px] text-neutral-600">
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-[2px] bg-black" />
          Controllers ({layout.rooms.filter((r) => r.hasController).length})
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-full border border-neutral-900 bg-amber-400" />
          Lights &amp; Fans
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-2 w-2 rounded-full border border-accent bg-white" />
          WiFi APs ({layout.wifiAPs.length})
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-[2px] border border-black bg-white" />
          Door Sensors ({layout.doorSensors.length})
        </span>
        {layout.presenceZones.length > 0 && (
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 rounded-full bg-accent" />
            Presence ({layout.presenceZones.length})
          </span>
        )}
        {layout.curtains.length > 0 && (
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-1.5 w-3 rounded-[1px] bg-accent" />
            Curtains ({layout.curtains.length})
          </span>
        )}
      </div>
    </div>
  );
}
