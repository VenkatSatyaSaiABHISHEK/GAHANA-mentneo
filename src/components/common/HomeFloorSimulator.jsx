import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useReducedMotion } from "../../hooks/useReducedMotion";

const ROOM_LAYOUTS = {
  "2BHK": {
    gridLabel: "2BHK · BASIC AUTOMATION · 2 ROOM CONTROLLERS",
    rooms: [
      {
        id: "living",
        name: "Living & Dining",
        x: 32,
        y: 32,
        w: 368,
        h: 244,
        hasController: true,
        ctrlX: 380,
        ctrlY: 165,
        hasFan: true,
        fanX: 215,
        fanY: 145,
        lightPoints: [
          { x: 130, y: 86 },
          { x: 300, y: 86 },
        ],
        furniture: "living",
      },
      {
        id: "bed-1",
        name: "Bedroom 01",
        x: 400,
        y: 32,
        w: 248,
        h: 204,
        hasController: true,
        ctrlX: 416,
        ctrlY: 120,
        hasFan: true,
        fanX: 528,
        fanY: 132,
        lightPoints: [{ x: 528, y: 74 }],
        furniture: "bed-right",
      },
      {
        id: "bed-2",
        name: "Bedroom 02",
        x: 400,
        y: 236,
        w: 248,
        h: 192,
        hasController: false,
        hasFan: false,
        lightPoints: [{ x: 528, y: 292 }],
        furniture: "bed-right",
      },
      {
        id: "entry",
        name: "Kitchen & Main Entry",
        x: 32,
        y: 276,
        w: 368,
        h: 152,
        hasController: false,
        hasFan: false,
        lightPoints: [{ x: 140, y: 332 }],
        furniture: "kitchen-entry",
      },
    ],
    doorSensors: [{ x: 324, y: 424, label: "D1" }],
    wifiAPs: [{ x: 268, y: 200, r: 175 }],
    presenceZones: [],
    curtains: [],
    hasGateway: true,
    hasTouchPanel: false,
    hasVdp: false,
    hasDali: false,
  },
  "3BHK": {
    gridLabel: "3BHK · MEDIUM AUTOMATION · 4 ROOM CONTROLLERS",
    rooms: [
      {
        id: "living",
        name: "Living & Dining",
        x: 32,
        y: 32,
        w: 306,
        h: 238,
        hasController: true,
        ctrlX: 322,
        ctrlY: 155,
        hasFan: true,
        fanX: 185,
        fanY: 142,
        lightPoints: [
          { x: 112, y: 82 },
          { x: 256, y: 82 },
        ],
        furniture: "living",
      },
      {
        id: "bed-1",
        name: "Master Suite",
        x: 338,
        y: 32,
        w: 310,
        h: 196,
        hasController: true,
        ctrlX: 354,
        ctrlY: 120,
        hasFan: true,
        fanX: 492,
        fanY: 126,
        lightPoints: [{ x: 492, y: 74 }],
        furniture: "bed-right",
      },
      {
        id: "bed-2",
        name: "Bedroom 02",
        x: 338,
        y: 228,
        w: 155,
        h: 200,
        hasController: true,
        ctrlX: 352,
        ctrlY: 305,
        hasFan: false,
        lightPoints: [{ x: 416, y: 282 }],
        furniture: "bed-compact",
      },
      {
        id: "bed-3",
        name: "Bedroom 03",
        x: 493,
        y: 228,
        w: 155,
        h: 200,
        hasController: true,
        ctrlX: 508,
        ctrlY: 305,
        hasFan: false,
        lightPoints: [{ x: 572, y: 282 }],
        furniture: "bed-compact",
      },
      {
        id: "entry",
        name: "Kitchen & Entry Foyer",
        x: 32,
        y: 270,
        w: 306,
        h: 158,
        hasController: false,
        hasFan: false,
        lightPoints: [{ x: 145, y: 332 }],
        furniture: "kitchen-entry",
      },
    ],
    doorSensors: [
      { x: 264, y: 424, label: "D1" },
      { x: 338, y: 184, label: "D2" },
    ],
    wifiAPs: [
      { x: 190, y: 170, r: 145 },
      { x: 495, y: 215, r: 155 },
    ],
    presenceZones: [
      { x: 185, y: 150, label: "P1" },
      { x: 492, y: 132, label: "P2" },
    ],
    curtains: [{ x: 446, y: 34, w: 120, label: "Curtain 01" }],
    hasGateway: true,
    hasTouchPanel: true,
    hasVdp: true,
    hasDali: false,
  },
  "4BHK": {
    gridLabel: "4BHK · HIGH-END AUTOMATION · 6 ROOM CONTROLLERS",
    rooms: [
      {
        id: "living",
        name: "Grand Living",
        x: 32,
        y: 32,
        w: 272,
        h: 236,
        hasController: true,
        ctrlX: 288,
        ctrlY: 148,
        hasFan: true,
        fanX: 168,
        fanY: 142,
        lightPoints: [
          { x: 96, y: 80 },
          { x: 236, y: 80 },
        ],
        furniture: "living",
      },
      {
        id: "bed-1",
        name: "Master Suite",
        x: 304,
        y: 32,
        w: 174,
        h: 198,
        hasController: true,
        ctrlX: 318,
        ctrlY: 122,
        hasFan: true,
        fanX: 392,
        fanY: 128,
        lightPoints: [{ x: 392, y: 74 }],
        furniture: "bed-compact",
      },
      {
        id: "bed-2",
        name: "Guest Suite",
        x: 478,
        y: 32,
        w: 170,
        h: 198,
        hasController: true,
        ctrlX: 492,
        ctrlY: 122,
        hasFan: false,
        lightPoints: [{ x: 564, y: 74 }],
        furniture: "bed-compact",
      },
      {
        id: "bed-3",
        name: "Bedroom 03",
        x: 304,
        y: 230,
        w: 174,
        h: 198,
        hasController: true,
        ctrlX: 318,
        ctrlY: 310,
        hasFan: false,
        lightPoints: [{ x: 392, y: 284 }],
        furniture: "bed-compact",
      },
      {
        id: "bed-4",
        name: "Bedroom 04",
        x: 478,
        y: 230,
        w: 170,
        h: 198,
        hasController: true,
        ctrlX: 492,
        ctrlY: 310,
        hasFan: false,
        lightPoints: [{ x: 564, y: 284 }],
        furniture: "bed-compact",
      },
      {
        id: "entry",
        name: "Kitchen & Foyer",
        x: 32,
        y: 268,
        w: 272,
        h: 160,
        hasController: true,
        ctrlX: 288,
        ctrlY: 344,
        hasFan: false,
        lightPoints: [{ x: 132, y: 332 }],
        furniture: "kitchen-entry",
      },
    ],
    doorSensors: [
      { x: 232, y: 424, label: "D1" },
      { x: 304, y: 184, label: "D2" },
      { x: 478, y: 184, label: "D3" },
      { x: 478, y: 382, label: "D4" },
    ],
    wifiAPs: [
      { x: 155, y: 155, r: 130 },
      { x: 395, y: 130, r: 125 },
      { x: 540, y: 310, r: 130 },
    ],
    presenceZones: [
      { x: 168, y: 150, label: "P1" },
      { x: 392, y: 130, label: "P2" },
      { x: 564, y: 130, label: "P3" },
      { x: 392, y: 330, label: "P4" },
    ],
    curtains: [
      { x: 105, y: 34, w: 124, label: "Curtain 01" },
      { x: 336, y: 34, w: 112, label: "Curtain 02" },
    ],
    hasGateway: true,
    hasTouchPanel: true,
    hasVdp: true,
    hasDali: true,
  },
};

function RoomFurniture({ type, x, y, w, h }) {
  if (type === "living") {
    return (
      <g stroke="#D4D4D8" strokeWidth="1.2" fill="#FFFFFF">
        {/* Minimalist L-Sofa & Coffee Table */}
        <rect x={x + 28} y={y + h - 78} width={w * 0.48} height={36} rx="4" />
        <rect x={x + 34} y={y + h - 72} width={w * 0.42} height={22} rx="2" fill="#F4F4F5" />
        <rect x={x + 48} y={y + h - 118} width={w * 0.28} height={24} rx="3" />
        {/* Dining Table Silhouette */}
        <rect x={x + w - 92} y={y + h - 84} width={60} height={42} rx="4" />
      </g>
    );
  }
  if (type === "bed-right") {
    return (
      <g stroke="#D4D4D8" strokeWidth="1.2" fill="#FFFFFF">
        <rect x={x + w - 118} y={y + h - 98} width={92} height={74} rx="5" />
        <rect x={x + w - 42} y={y + h - 90} width={12} height={58} rx="2" fill="#F4F4F5" />
        <rect x={x + w - 108} y={y + h - 88} width={52} height={54} rx="3" fill="#FAFAFA" />
      </g>
    );
  }
  if (type === "bed-compact") {
    return (
      <g stroke="#D4D4D8" strokeWidth="1.2" fill="#FFFFFF">
        <rect x={x + 28} y={y + h - 84} width={w - 56} height={62} rx="4" />
        <rect x={x + 34} y={y + h - 78} width={w - 68} height={20} rx="2" fill="#F4F4F5" />
      </g>
    );
  }
  if (type === "kitchen-entry") {
    return (
      <g stroke="#D4D4D8" strokeWidth="1.2" fill="#FFFFFF">
        {/* Counter */}
        <rect x={x + 18} y={y + h - 42} width={118} height={28} rx="3" fill="#F4F4F5" />
        <circle cx={x + 46} cy={y + h - 28} r="5" />
        <circle cx={x + 68} cy={y + h - 28} r="5" />
        {/* CAD 90-degree Door Swing Arc at Entry */}
        <path
          d={`M ${x + w - 122} ${y + h} A 44 44 0 0 1 ${x + w - 78} ${y + h - 44} L ${x + w - 78} ${y + h}`}
          fill="none"
          stroke="#CBD5E1"
          strokeDasharray="3 3"
        />
      </g>
    );
  }
  return null;
}

/**
 * Architectural Blueprint Simulator dynamically adapting across 2BHK (Basic),
 * 3BHK (Medium), and 4BHK (High-End) smart home hardware configurations.
 */
export function HomeFloorSimulator({
  homeType = "2BHK",
  roomLights,
  dimmingLevel = 100,
  fanOn,
  curtainOpenPct = 50,
  presenceActive = false,
  doorOpen = false,
  showWifiMesh = false,
  vdpRinging = false,
  onToggleRoomLight,
}) {
  const reducedMotion = useReducedMotion();
  const fanRefs = useRef([]);
  const layout = ROOM_LAYOUTS[homeType] || ROOM_LAYOUTS["2BHK"];

  useEffect(() => {
    const activeRefs = fanRefs.current.filter(Boolean);
    if (reducedMotion || !fanOn) {
      activeRefs.forEach((el) => gsap.killTweensOf(el));
      return undefined;
    }
    const tweens = activeRefs.map((el) =>
      gsap.to(el, {
        rotation: "+=360",
        duration: 1.2,
        repeat: -1,
        ease: "none",
      })
    );
    return () => tweens.forEach((t) => t.kill());
  }, [fanOn, homeType, reducedMotion]);

  const effectiveDimOpacity = layout.hasDali
    ? Math.max(0.14, dimmingLevel / 100)
    : 0.9;

  return (
    <div className="relative overflow-hidden rounded-3xl border border-neutral-200 bg-white p-4 sm:p-6 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.08)]">
      {/* Architectural Header */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-3">
        <div>
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-neutral-500">
            {layout.gridLabel}
          </p>
          <p className="font-display text-base font-semibold text-black sm:text-lg">
            Interactive Architectural Floorplan
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-black">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          Tap Rooms to Toggle
        </span>
      </div>

      {/* Crisp Blueprint SVG Canvas */}
      <div className="relative aspect-[17/11.5] w-full overflow-hidden rounded-2xl border border-neutral-200 bg-[#FAFAFA]">
        <svg
          viewBox="0 0 680 460"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label={`${homeType} architectural smart home floorplan simulator`}
          className="h-full w-full select-none"
        >
          <defs>
            <pattern id="bpGrid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#F1F1F3" strokeWidth="0.8" />
            </pattern>
            <radialGradient id="roomLampGlow">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.22" />
              <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Subtle Architectural Grid */}
          <rect width="680" height="460" fill="url(#bpGrid)" />

          {/* Outer Thick Architectural Wall Footprint */}
          <rect
            x="28"
            y="28"
            width="624"
            height="404"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="4"
          />

          {/* Render Rooms */}
          {layout.rooms.map((room, rIdx) => {
            const isLit = Boolean(roomLights[room.id] ?? true);
            return (
              <g
                key={room.id}
                onClick={() => onToggleRoomLight(room.id)}
                className="cursor-pointer"
              >
                <rect
                  x={room.x}
                  y={room.y}
                  width={room.w}
                  height={room.h}
                  fill="#FFFFFF"
                  stroke="#18181B"
                  strokeWidth="2"
                />

                {/* Soft Lighting Wash */}
                {isLit && (
                  <rect
                    x={room.x + 2}
                    y={room.y + 2}
                    width={room.w - 4}
                    height={room.h - 4}
                    fill="#FEFCE8"
                    opacity={effectiveDimOpacity * 0.65}
                  />
                )}

                <RoomFurniture
                  type={room.furniture}
                  x={room.x}
                  y={room.y}
                  w={room.w}
                  h={room.h}
                />

                {/* Room Name Label */}
                <text
                  x={room.x + 12}
                  y={room.y + 22}
                  fill={isLit ? "#000000" : "#71717A"}
                  fontSize="10.5"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="600"
                >
                  {room.name.toUpperCase()}
                </text>

                {/* Light Points */}
                {room.lightPoints.map((lp, lIdx) => (
                  <g key={lIdx}>
                    {isLit && (
                      <circle
                        cx={lp.x}
                        cy={lp.y}
                        r="48"
                        fill="url(#roomLampGlow)"
                        opacity={effectiveDimOpacity}
                      />
                    )}
                    <circle
                      cx={lp.x}
                      cy={lp.y}
                      r="5.5"
                      fill={isLit ? "#2563EB" : "#E4E4E7"}
                      stroke="#111111"
                      strokeWidth="1.2"
                    />
                  </g>
                ))}

                {/* Ceiling Fan (where mounted) */}
                {room.hasFan && (
                  <g>
                    <g
                      ref={(el) => {
                        fanRefs.current[rIdx] = el;
                      }}
                      style={{ transformOrigin: `${room.fanX}px ${room.fanY}px` }}
                    >
                      <line
                        x1={room.fanX - 18}
                        y1={room.fanY}
                        x2={room.fanX + 18}
                        y2={room.fanY}
                        stroke="#71717A"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                      <line
                        x1={room.fanX}
                        y1={room.fanY - 18}
                        x2={room.fanX}
                        y2={room.fanY + 18}
                        stroke="#71717A"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                    </g>
                    <circle
                      cx={room.fanX}
                      cy={room.fanY}
                      r="4"
                      fill={fanOn ? "#2563EB" : "#FFFFFF"}
                      stroke="#111111"
                      strokeWidth="1.4"
                    />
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
                      rx="2.5"
                      fill="#111111"
                    />
                    <circle cx={room.ctrlX} cy={room.ctrlY} r="2.2" fill="#2563EB" />
                  </g>
                )}
              </g>
            );
          })}

          {/* Motorized Curtain Tracks (Medium & High-End) */}
          {layout.curtains.map((c, idx) => {
            const halfW = c.w / 2;
            const fabricWidth = Math.max(8, halfW * (1 - curtainOpenPct / 100));
            return (
              <g key={idx}>
                <line x1={c.x} y1={c.y} x2={c.x + c.w} y2={c.y} stroke="#111111" strokeWidth="2.5" />
                {/* Left & Right Motorized Curtain Fabrics */}
                <rect
                  x={c.x}
                  y={c.y - 3}
                  width={fabricWidth}
                  height="8"
                  rx="2"
                  fill="#2563EB"
                  style={{ transition: "width 400ms ease" }}
                />
                <rect
                  x={c.x + c.w - fabricWidth}
                  y={c.y - 3}
                  width={fabricWidth}
                  height="8"
                  rx="2"
                  fill="#2563EB"
                  style={{ transition: "all 400ms ease" }}
                />
              </g>
            );
          })}

          {/* Presence Sensor Radar Zones (Medium & High-End) */}
          {layout.presenceZones.map((pz, idx) => (
            <g key={idx}>
              {presenceActive && (
                <circle
                  cx={pz.x}
                  cy={pz.y}
                  r="34"
                  fill="#2563EB"
                  opacity="0.1"
                  stroke="#2563EB"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
              )}
              <circle
                cx={pz.x}
                cy={pz.y}
                r="5"
                fill={presenceActive ? "#2563EB" : "#FFFFFF"}
                stroke="#111111"
                strokeWidth="1.2"
              />
            </g>
          ))}

          {/* Smart Door Sensors (1 / 2 / 4) */}
          {layout.doorSensors.map((ds, idx) => (
            <g key={idx}>
              <rect
                x={ds.x - 5}
                y={ds.y - 5}
                width="10"
                height="10"
                rx="2"
                fill={doorOpen ? "#2563EB" : "#FFFFFF"}
                stroke="#111111"
                strokeWidth="1.4"
              />
            </g>
          ))}

          {/* Central Gateway + PoE Switch + Central Power Hub */}
          <g>
            <rect x="44" y="388" width="54" height="28" rx="4" fill="#111111" />
            <text x="71" y="405" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontFamily="JetBrains Mono, monospace">
              GATEWAY
            </text>
            <circle cx="52" cy="396" r="2" fill="#2563EB" />
          </g>

          {/* Smart Touch Control Panel (Medium & High-End) */}
          {layout.hasTouchPanel && (
            <g>
              <rect x="234" y="256" width="30" height="10" rx="2" fill="#111111" />
              <rect x="238" y="258" width="22" height="6" rx="1" fill="#2563EB" />
            </g>
          )}

          {/* Video Door Phone at Entry (Medium & High-End) */}
          {layout.hasVdp && (
            <g>
              <rect
                x="284"
                y="420"
                width="18"
                height="14"
                rx="3"
                fill={vdpRinging ? "#2563EB" : "#111111"}
              />
              {vdpRinging && (
                <circle
                  cx="293"
                  cy="427"
                  r="18"
                  stroke="#2563EB"
                  strokeWidth="1.4"
                  opacity="0.55"
                />
              )}
            </g>
          )}

          {/* Wi-Fi Access Point Mesh Coverage Rings (1 / 2 / 3) */}
          {layout.wifiAPs.map((ap, idx) => (
            <g key={idx}>
              {showWifiMesh && (
                <>
                  <circle
                    cx={ap.x}
                    cy={ap.y}
                    r={ap.r}
                    fill="#2563EB"
                    opacity="0.05"
                    stroke="#2563EB"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                  <circle
                    cx={ap.x}
                    cy={ap.y}
                    r={ap.r * 0.52}
                    fill="none"
                    stroke="#2563EB"
                    strokeWidth="0.9"
                    opacity="0.35"
                  />
                </>
              )}
              <circle cx={ap.x} cy={ap.y} r="4.5" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.6" />
            </g>
          ))}

          {/* DALI Gateway Badge (High-End only) */}
          {layout.hasDali && (
            <g>
              <rect x="106" y="388" width="46" height="28" rx="4" fill="#F4F4F5" stroke="#111111" strokeWidth="1.4" />
              <text x="129" y="405" textAnchor="middle" fill="#111111" fontSize="8" fontFamily="JetBrains Mono, monospace" fontWeight="600">
                DALI
              </text>
            </g>
          )}
        </svg>

        {/* Live Video Door Phone Notification Toast */}
        {layout.hasVdp && vdpRinging && (
          <div className="absolute bottom-4 right-4 z-20 flex items-center gap-3 rounded-2xl border border-neutral-200 bg-white/95 p-3 shadow-xl backdrop-blur-sm">
            <span className="h-2.5 w-2.5 rounded-full bg-accent animate-pulse" />
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-black">
                Video Door Phone · Incoming Call
              </p>
              <p className="text-xs text-neutral-600">
                Front entrance live feed active
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Architectural Legend Strip */}
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-neutral-200 pt-3 font-mono text-[10px] uppercase tracking-wider text-neutral-500">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-[2px] bg-black inline-block" />
          Controllers ({layout.rooms.filter((r) => r.hasController).length})
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full border border-accent bg-white inline-block" />
          WiFi APs ({layout.wifiAPs.length})
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-[2px] border border-black bg-white inline-block" />
          Door Sensors ({layout.doorSensors.length})
        </span>
        {layout.presenceZones.length > 0 && (
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-accent inline-block" />
            Presence ({layout.presenceZones.length})
          </span>
        )}
      </div>
    </div>
  );
}
