// Figures redrawn from the LightXcelerate Product Brief (Nov 2026) in the website's light style.
import { ringCores } from "./Fiber";

const INK = "var(--color-ink)";
const STEEL = "var(--color-steel)";
const MIST = "var(--color-mist)";
const LINE = "var(--color-line)";
const SIGNAL = "var(--color-signal)";
const GLOW = "var(--color-glow)";

/* ------------------------------------------------------------------ */
/* Aggregate bandwidth per configuration (lanes × lane rate)          */
/* ------------------------------------------------------------------ */

const LANES = [32, 64, 128, 256, 1024];
const RATES = [64, 50, 32]; // Gb/s per lane, top row first

// Values exactly as printed in the latest marketing datasheet (figure shared 13 Nov 2026), in Tb/s,
// one row per lane rate, in LANES order.
const BRIEF_VALUES: Record<number, string[]> = {
  64: ["2.0", "4.1", "8.2", "16.4", "65.5"],
  50: ["1.6", "3.2", "6.4", "12.8", "51.2"],
  32: ["1.0", "2.0", "4.1", "8.2", "32.8"],
};
const TOP_BADGE = "64+ Tb/s"; // shown above the largest lane count, as in the datasheet

// Ramp from light grey through mid grey to the brand purple (#7030A0)
const RAMP: [number, [number, number, number]][] = [
  [0, [240, 240, 241]],
  [0.45, [200, 200, 205]],
  [0.72, [162, 124, 196]],
  [1, [112, 48, 160]],
];
function rampColor(t: number) {
  for (let k = 1; k < RAMP.length; k++) {
    const [t1, c1] = RAMP[k];
    const [t0, c0] = RAMP[k - 1];
    if (t <= t1) {
      const u = (t - t0) / (t1 - t0);
      const c = c0.map((v, n) => Math.round(v + (c1[n] - v) * u));
      return `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
    }
  }
  return "rgb(112, 48, 160)";
}

export function BandwidthGrid() {
  const min = (LANES[0] * RATES[RATES.length - 1]) / 1000;
  const max = (LANES[LANES.length - 1] * RATES[0]) / 1000;
  return (
    <div className="-mx-6 overflow-x-auto px-6 md:mx-0 md:px-0">
      <table className="tnum w-full min-w-[600px] border-separate border-spacing-1.5 text-center">
        <caption className="sr-only">
          Aggregate bandwidth in terabits per second, by lane count (32 to 1024 lanes and beyond) and lane rate
        </caption>
        <thead>
          <tr>
            <td />
            {LANES.map((l, k) => (
              <td key={l} className="pb-0.5">
                {k === LANES.length - 1 && (
                  <span className="inline-block rounded-full bg-signal px-2.5 py-0.5 text-xs font-semibold text-white">
                    {TOP_BADGE}
                  </span>
                )}
              </td>
            ))}
            <td />
          </tr>
          <tr>
            <th scope="col" className="w-20 pb-1 text-left text-xs font-medium text-steel">
              Lane rate
            </th>
            {LANES.map((l) => (
              <th key={l} scope="col" className="pb-1 text-sm font-semibold text-ink">
                {l} lanes
              </th>
            ))}
            <th scope="col" className="w-16 pb-1 text-sm font-medium text-steel">
              &amp; beyond
            </th>
          </tr>
        </thead>
        <tbody>
          {RATES.map((r, i) => (
            <tr key={r}>
              <th scope="row" className="pr-2 text-left text-sm font-semibold text-ink">
                {r}G
              </th>
              {LANES.map((l, k) => {
                const v = (l * r) / 1000; // used only for the cell color
                const t = Math.log2(v / min) / Math.log2(max / min);
                return (
                  <td
                    key={l}
                    className={`rounded-[4px] py-4 text-lg font-semibold ${t > 0.74 ? "text-white" : "text-ink"}`}
                    style={{ backgroundColor: rampColor(t) }}
                  >
                    {BRIEF_VALUES[r][k]}
                  </td>
                );
              })}
              {i === 0 && (
                <td
                  rowSpan={RATES.length}
                  aria-label="More lanes: configurable beyond 1024"
                  className="rounded-[4px] border-2 border-dashed border-signal/50 bg-signal/5 align-middle text-3xl font-semibold tracking-[-0.15em] text-signal/70"
                >
                  <span aria-hidden="true">›››</span>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Reach on a log scale, 5 cm to 50 m, against copper                  */
/* ------------------------------------------------------------------ */

const X0 = 70;
const SPAN = 760;
const LOG_MIN = Math.log10(0.05);
const LOG_RANGE = Math.log10(50) - LOG_MIN;
const px = (meters: number) => X0 + (SPAN * (Math.log10(meters) - LOG_MIN)) / LOG_RANGE;

const ZONES = [
  { label: "On-package", from: 0.05, to: 0.15, icon: "chip" },
  { label: "Board and tray", from: 0.15, to: 1.2, icon: "board" },
  { label: "In-rack", from: 1.2, to: 4, icon: "rack" },
  { label: "Rack to rack, row", from: 4, to: 50, icon: "racks" },
] as const;
const TICKS = [
  { m: 0.05, label: "5 cm" },
  { m: 0.1, label: "10 cm" },
  { m: 1, label: "1 m" },
  { m: 10, label: "10 m" },
  { m: 50, label: "50 m" },
];
// Scale-in = inside one package or board; scale-up = across racks in the same cluster
const SCALE_SPLIT = 1.2; // m, boundary between the two (start of "In-rack")
const HAZE = "var(--color-haze)";

/* Small line icons for each distance zone, centred on (x, y) */
function ZoneIcon({ kind, x, y }: { kind: (typeof ZONES)[number]["icon"]; x: number; y: number }) {
  const line = { stroke: SIGNAL, strokeWidth: 1.6, strokeLinecap: "round" as const };
  if (kind === "chip") {
    const pins = [-8, 0, 8];
    return (
      <g>
        {pins.map((o) => (
          <g key={o} {...line}>
            <line x1={x + o} x2={x + o} y1={y - 21} y2={y - 15} />
            <line x1={x + o} x2={x + o} y1={y + 15} y2={y + 21} />
            <line y1={y + o} y2={y + o} x1={x - 21} x2={x - 15} />
            <line y1={y + o} y2={y + o} x1={x + 15} x2={x + 21} />
          </g>
        ))}
        <rect x={x - 15} y={y - 15} width={30} height={30} rx={3} fill={HAZE} stroke={SIGNAL} strokeWidth={1.6} />
        <rect x={x - 6} y={y - 6} width={12} height={12} rx={1.5} fill={GLOW} />
      </g>
    );
  }
  if (kind === "board") {
    return (
      <g>
        <rect x={x - 34} y={y - 17} width={68} height={34} rx={3} fill={HAZE} stroke={SIGNAL} strokeWidth={1.6} />
        <rect x={x - 22} y={y - 7} width={14} height={14} rx={1.5} fill="#fff" stroke={SIGNAL} strokeWidth={1.4} />
        <rect x={x - 3} y={y - 7} width={14} height={14} rx={1.5} fill="#fff" stroke={SIGNAL} strokeWidth={1.4} />
        <rect x={x - 18} y={y - 3} width={6} height={6} fill={GLOW} />
        <rect x={x + 1} y={y - 3} width={6} height={6} fill={GLOW} />
        <line x1={x - 8} x2={x - 3} y1={y} y2={y} {...line} />
        {[-10, -4, 2, 8].map((o) => (
          <line key={o} x1={x + 22} x2={x + 28} y1={y + o + 1} y2={y + o + 1} {...line} strokeWidth={1.3} />
        ))}
      </g>
    );
  }
  const rack = (rx: number) => (
    <g key={rx}>
      <rect x={rx - 10} y={y - 22} width={20} height={44} rx={2.5} fill={HAZE} stroke={SIGNAL} strokeWidth={1.6} />
      {[-14, -7, 0, 7, 14].map((o) => (
        <line key={o} x1={rx - 5} x2={rx + 5} y1={y + o} y2={y + o} {...line} strokeWidth={1.4} />
      ))}
    </g>
  );
  return <g>{kind === "rack" ? rack(x) : [-24, 0, 24].map((o) => rack(x + o))}</g>;
}

/* Bracket with a pill label over a range of zones */
function ScaleBracket({ x1, x2, label, color }: { x1: number; x2: number; label: string; color: string }) {
  const mid = (x1 + x2) / 2;
  const w = 22 + label.length * 10.5;
  return (
    <g>
      <path d={`M${x1} 40 V30 H${x2} V40`} fill="none" stroke={color} strokeWidth={1.5} />
      <rect x={mid - w / 2} y={18} width={w} height={24} rx={12} fill={color} />
      <text x={mid} y={34.5} textAnchor="middle" fontSize="12.5" fontWeight="700" letterSpacing="1.5" fill="#fff">
        {label}
      </text>
    </g>
  );
}

export function ReachScale() {
  const copperEnd = px(3);
  const split = px(SCALE_SPLIT);
  return (
    <div className="-mx-6 overflow-x-auto px-6 md:mx-0 md:px-0">
      <svg
        viewBox="0 0 880 330"
        className="h-auto w-full min-w-[680px]"
        role="img"
        aria-label="Reach on a log scale. Scale-in covers on-package and board links; scale-up covers in-rack and rack-to-rack links. LightXcelerate covers 5 centimeters to 50 meters; high-speed copper runs out after a few meters."
      >
        <defs>
          <linearGradient id="reach-copper" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#c3c4c8" />
            <stop offset="65%" stopColor="#c3c4c8" />
            <stop offset="100%" stopColor="#c3c4c8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="reach-lxc" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#8f55bf" />
            <stop offset="100%" stopColor={SIGNAL} />
          </linearGradient>
        </defs>

        {/* Scale-in / scale-up */}
        <ScaleBracket x1={32} x2={split - 8} label="SCALE-IN" color={STEEL} />
        <ScaleBracket x1={split + 8} x2={856} label="SCALE-UP" color={SIGNAL} />

        {/* Zone dividers, icons and labels */}
        {ZONES.slice(1).map((z) => (
          <line key={z.label} x1={px(z.from)} x2={px(z.from)} y1={56} y2={250} stroke={LINE} strokeDasharray="3 4" />
        ))}
        {ZONES.map((z) => {
          const cx = (px(z.from) + px(z.to)) / 2;
          return (
            <g key={z.label}>
              <ZoneIcon kind={z.icon} x={cx} y={84} />
              <text x={cx} y={134} textAnchor="middle" fontSize="16" fontWeight="600" fill={INK}>
                {z.label}
              </text>
            </g>
          );
        })}

        {/* LightXcelerate span */}
        <rect x={px(0.05)} y={152} width={px(50) - px(0.05)} height={36} rx={18} fill="url(#reach-lxc)" />
        <circle cx={px(0.05) + 10} cy={170} r={3} fill="#fff" />
        <circle cx={px(50) - 10} cy={170} r={3} fill="#fff" />
        <text x={(px(0.05) + px(50)) / 2} y={176} textAnchor="middle" fontSize="17" fontWeight="600" fill="#fff">
          LightXcelerate, 5 cm to 50 m
        </text>

        {/* Copper */}
        <rect x={20} y={204} width={copperEnd - 20} height={30} rx={15} fill="url(#reach-copper)" />
        <text x={36} y={225} fontSize="16" fontWeight="500" fill={INK}>
          High-speed electrical (copper)
        </text>
        <text x={copperEnd + 8} y={225} fontSize="16" fontStyle="italic" fill={STEEL}>
          copper runs out
        </text>

        {/* Axis */}
        <line x1={20} x2={860} y1={266} y2={266} stroke={STEEL} strokeOpacity="0.5" />
        {TICKS.map((t) => (
          <g key={t.label}>
            <line x1={px(t.m)} x2={px(t.m)} y1={260} y2={272} stroke={STEEL} />
            <text x={px(t.m)} y={296} textAnchor="middle" fontSize="16" fontWeight={t.m === 0.05 || t.m === 50 ? 600 : 400} fill={INK}>
              {t.label}
            </text>
          </g>
        ))}
        <text x={860} y={320} textAnchor="end" fontSize="14" fill={MIST}>
          Link distance, log scale
        </text>
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Energy per bit, and what it means at data-center scale              */
/* ------------------------------------------------------------------ */

export function EnergyCompare() {
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-8">
      <div className="space-y-6">
        <div>
          <p className="text-sm text-steel">Conventional pluggable optics*</p>
          <div className="mt-2 flex h-9 w-full items-center justify-end rounded-[4px] bg-line px-3">
            <span className="tnum text-sm font-semibold text-ink">~15 pJ/bit</span>
          </div>
        </div>
        <div>
          <p className="text-sm text-steel">LightXcelerate optical engine</p>
          <div className="mt-2 flex items-center gap-3">
            <div className="h-9 w-[10%] min-w-6 rounded-[4px] bg-signal" />
            <span className="tnum text-sm font-semibold text-signal">&lt; 1.5 pJ/bit</span>
          </div>
        </div>
        <p className="max-w-[44ch] leading-relaxed text-steel">
          Lower energy per bit means more of every watt goes to compute, not to moving data.
        </p>
      </div>

      <div className="rounded-md bg-ink p-6 text-white md:p-8">
        <p className="text-lg font-semibold">Optical I/O power for every 100 Tb/s</p>
        <dl className="mt-6 divide-y divide-white/10 border-y border-white/10">
          <div className="flex items-baseline justify-between gap-6 py-4">
            <dt className="text-onink">Pluggable optics*</dt>
            <dd className="tnum text-2xl font-semibold text-onink md:text-3xl">~1.5 kW</dd>
          </div>
          <div className="flex items-baseline justify-between gap-6 py-4">
            <dt className="font-medium text-onink-accent">LightXcelerate</dt>
            <dd className="tnum text-2xl font-semibold text-onink-accent md:text-3xl">&lt; 150 W</dd>
          </div>
        </dl>
        <p className="mt-6 max-w-[46ch] text-sm leading-relaxed text-onink">
          A 1024-lane engine at 64 Gb/s moves 65.5 Tb/s on under 100 W of optical I/O power.
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* XPU package with optical engines, and a zoom into one VCSEL array   */
/* ------------------------------------------------------------------ */

function OE({ x, y, w, h, highlight = false }: { x: number; y: number; w: number; h: number; highlight?: boolean }) {
  const vertical = h > w;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={3} fill="var(--color-haze)" stroke={highlight ? INK : SIGNAL} strokeWidth={highlight ? 2 : 1} />
      {[0, 1, 2, 3].map((k) => (
        <circle
          key={k}
          cx={vertical ? x + w / 2 : x + (w * (k + 0.5)) / 4}
          cy={vertical ? y + (h * (k + 0.5)) / 4 : y + h / 2}
          r={2.6}
          fill={SIGNAL}
        />
      ))}
    </g>
  );
}

/** Four fibers leaving an engine. dir: which way they run. */
function OEFibers({ x, y, len, dir }: { x: number; y: number; len: number; dir: "up" | "down" | "left" | "right" }) {
  return (
    <g stroke={GLOW} strokeWidth={1.5} strokeLinecap="round">
      {[-21, -7, 7, 21].map((o) => {
        if (dir === "up") return <line key={o} x1={x + o} y1={y} x2={x + o} y2={y - len} />;
        if (dir === "down") return <line key={o} x1={x + o} y1={y} x2={x + o} y2={y + len} />;
        if (dir === "left") return <line key={o} x1={x} y1={y + o} x2={x - len} y2={y + o} />;
        return <line key={o} x1={x} y1={y + o} x2={x + len} y2={y + o} />;
      })}
    </g>
  );
}

export function XpuPackage() {
  // Package 60..380, die 140..300, three engines per side.
  const centers = [160, 220, 280];
  const W = 56;
  const H = 22;
  const clusters = [540, 632, 724, 816];
  return (
    <div className="-mx-6 overflow-x-auto px-6 md:mx-0 md:px-0">
      <svg
        viewBox="0 0 880 440"
        className="h-auto w-full min-w-[640px]"
        role="img"
        aria-label="Top view of an XPU package with three optical engines on each side, and a zoom into an example engine with four clusters of 19 VCSELs, each coupled to a 19-core fiber"
      >
        {/* Fibers leaving the package */}
        {centers.map((c) => (
          <g key={c}>
            <OEFibers x={c} y={98} len={88} dir="up" />
            <OEFibers x={c} y={342} len={88} dir="down" />
            <OEFibers x={98} y={c} len={88} dir="left" />
            {c !== 220 && <OEFibers x={342} y={c} len={88} dir="right" />}
          </g>
        ))}

        {/* Package and die */}
        <rect x={60} y={60} width={320} height={320} rx={10} fill="#fff" stroke={INK} strokeOpacity="0.35" strokeWidth="1.25" />
        <rect x={140} y={140} width={160} height={160} rx={4} fill="var(--color-paper)" stroke={LINE} />
        <text x={220} y={216} textAnchor="middle" fontSize="26" fontWeight="600" fill={INK}>
          XPU
        </text>
        <text x={220} y={242} textAnchor="middle" fontSize="16" fill={STEEL}>
          AI, HPC or switch
        </text>

        {/* Engines */}
        {centers.map((c) => (
          <g key={c}>
            <OE x={c - W / 2} y={98} w={W} h={H} />
            <OE x={c - W / 2} y={320} w={W} h={H} />
            <OE x={98} y={c - W / 2} w={H} h={W} />
            <OE x={320} y={c - W / 2} w={H} h={W} highlight={c === 220} />
          </g>
        ))}

        {/* Leader to the zoom */}
        <line x1={342} y1={220} x2={480} y2={220} stroke={INK} strokeOpacity="0.5" strokeDasharray="4 4" />

        {/* Zoom: one engine's VCSEL array */}
        <rect x={480} y={90} width={390} height={260} rx={8} fill="#fff" stroke={INK} strokeOpacity="0.35" />
        <text x={500} y={124} fontSize="19" fontWeight="600" fill={INK}>
          Example engine
        </text>
        <text x={500} y={150} fontSize="16" fill={STEEL}>
          4 clusters of 19 VCSELs
        </text>
        {clusters.map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy={230} r={38} fill="none" stroke={MIST} strokeDasharray="2 3" />
            {ringCores(2, 12, cx, 230).map((p, k) => (
              <circle key={k} cx={p.x} cy={p.y} r={4.4} fill={GLOW} stroke={SIGNAL} strokeWidth="0.75" />
            ))}
          </g>
        ))}
        <text x={675} y={318} textAnchor="middle" fontSize="16" fill={STEEL}>
          One cluster per 19-core fiber
        </text>
      </svg>
    </div>
  );
}
