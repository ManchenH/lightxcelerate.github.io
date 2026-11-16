import { useEffect, useState } from "react";

// Drawings of the 19-core multicore fiber (MCF) cross-section:
// one centre core, then a round ring of 6 and a round ring of 12.
// One micro-VCSEL couples into each core.

type Core = { x: number; y: number; ring: number; angle: number };

export function hexCores(rings: number, pitch: number, cx: number, cy: number): Core[] {
  const cores: Core[] = [];
  for (let q = -rings; q <= rings; q++) {
    for (let r = -rings; r <= rings; r++) {
      const s = -q - r;
      const ring = Math.max(Math.abs(q), Math.abs(r), Math.abs(s));
      if (ring > rings) continue;
      const x = cx + pitch * (q + r / 2);
      const y = cy + pitch * ((r * Math.sqrt(3)) / 2);
      const angle = Math.atan2(y - cy, x - cx);
      cores.push({ x, y, ring, angle });
    }
  }
  return cores.sort((a, b) => a.ring - b.ring || a.angle - b.angle);
}

/**
 * Round (circular) core layout used for the fiber drawings:
 * ring k has 6·k cores evenly spaced on a circle of radius k·pitch, starting at the top.
 */
export function ringCores(rings: number, pitch: number, cx: number, cy: number): Core[] {
  const cores: Core[] = [{ x: cx, y: cy, ring: 0, angle: 0 }];
  for (let ring = 1; ring <= rings; ring++) {
    const n = 6 * ring;
    const radius = ring * pitch;
    for (let k = 0; k < n; k++) {
      const angle = -Math.PI / 2 + (2 * Math.PI * k) / n;
      cores.push({ x: cx + radius * Math.cos(angle), y: cy + radius * Math.sin(angle), ring, angle });
    }
  }
  return cores;
}

/**
 * Large hero drawing. Cores light up once, from the centre outwards, then keep shimmering gently:
 * each core's round glow slowly brightens and dims on its own rhythm, like light leaving the fiber.
 *
 * With `interactive`, every core is a switch: click it (or focus it and press Enter or Space) to turn
 * that lane off, click again to light it back up. `onChange` reports how many lanes are lit.
 */
export function FiberCrossSection({
  className = "",
  interactive = false,
  onChange,
}: {
  className?: string;
  interactive?: boolean;
  onChange?: (lit: number, total: number) => void;
}) {
  const C = 200;
  const pitch = 44;
  const coreR = 15;
  const cores = ringCores(2, pitch, C, C);
  // Delay grows with ring and position in the ring, so light spreads outwards.
  const delay = (i: number) => 0.4 + i * 0.07;
  // After lighting up, each core twinkles with its own offset so they never pulse in step.
  const TWINKLE = 3.2; // seconds per breath (keep in sync with site.css)
  const twinkleDelay = (i: number) => delay(i) + 0.8 + (((i * 7) % 19) / 19) * TWINKLE;

  // "start" = first light-up, "off" = switched off, "relit" = switched back on
  const [state, setState] = useState<LaneState[]>(() => cores.map(() => "start"));

  const toggle = (i: number) =>
    setState((prev) => prev.map((v, k) => (k === i ? (v === "off" ? "relit" : "off") : v)));

  // Report the number of lit lanes whenever it changes
  const lit = state.filter((v) => v !== "off").length;
  useEffect(() => {
    onChange?.(lit, cores.length);
  }, [lit]); // eslint-disable-line react-hooks/exhaustive-deps

  const timing = (i: number, part: "core" | "halo") => {
    const v = state[i];
    if (v === "off") return "0s";
    if (v === "relit") return `0s, ${part === "core" ? 0.35 : 0.5}s`;
    return `${delay(i).toFixed(2)}s, ${twinkleDelay(i).toFixed(2)}s`;
  };
  const stateClass = (i: number) => (state[i] === "off" ? " is-off" : state[i] === "relit" ? " is-relit" : "");

  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      role={interactive ? "group" : "img"}
      aria-label={
        interactive
          ? "Cross-section of a 19-core multicore fiber. Each core is one lane; select a core to switch it on or off."
          : "Cross-section of a 19-core multicore fiber with every core lit"
      }
    >
      <defs>
        {/* Cladding: evenly shaded, brightest in the middle */}
        <radialGradient id="mcf-clad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="70%" stopColor="#f6f6f7" />
          <stop offset="100%" stopColor="#e9e9ec" />
        </radialGradient>
        {/* Round soft glow around each core */}
        <radialGradient id="mcf-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--color-glow)" stopOpacity="0.9" />
          <stop offset="45%" stopColor="var(--color-glow)" stopOpacity="0.45" />
          <stop offset="75%" stopColor="var(--color-glow)" stopOpacity="0.12" />
          <stop offset="100%" stopColor="var(--color-glow)" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Coating and cladding */}
      <circle cx={C} cy={C} r={188} fill="none" stroke="var(--color-line)" strokeWidth="1" />
      <circle cx={C} cy={C} r={176} fill="none" stroke="var(--color-line)" strokeWidth="1" strokeDasharray="2 5" />
      <circle cx={C} cy={C} r={150} fill="url(#mcf-clad)" stroke="#c6c7cb" strokeWidth="1.25" />

      {/* Glow behind each core */}
      {cores.map((c, i) => (
        <circle
          key={`h${i}`}
          className={`fiber-halo${stateClass(i)}`}
          style={{ animationDelay: timing(i, "halo") }}
          cx={c.x}
          cy={c.y}
          r={coreR * 2.1}
          fill="url(#mcf-halo)"
          pointerEvents="none"
        />
      ))}

      {/* Cores (each one a lane switch when interactive) */}
      {cores.map((c, i) => {
        const core = (
          <circle
            className={`fiber-core${stateClass(i)}`}
            style={{ animationDelay: timing(i, "core") }}
            cx={c.x}
            cy={c.y}
            r={coreR}
            stroke="#a3a5aa"
            strokeWidth="1"
          />
        );
        if (!interactive) return <g key={`c${i}`}>{core}</g>;
        const on = state[i] !== "off";
        return (
          <g
            key={`c${i}`}
            className="fiber-lane"
            role="button"
            tabIndex={0}
            aria-pressed={on}
            aria-label={`Lane ${i + 1}, ${on ? "on" : "off"}`}
            onClick={() => toggle(i)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                toggle(i);
              }
            }}
          >
            {/* Slightly larger invisible target so cores are easy to hit */}
            <circle cx={c.x} cy={c.y} r={coreR + 5} fill="transparent" />
            {core}
          </g>
        );
      })}
    </svg>
  );
}

type LaneState = "start" | "off" | "relit";

/** Small brand mark: a 7-core fiber end. */
export function FiberMark({ className = "" }: { className?: string }) {
  const cores = ringCores(1, 7, 12, 12);
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="11.25" fill="var(--color-ink)" />
      {cores.map((c, i) => (
        <circle key={i} cx={c.x} cy={c.y} r={i === 0 ? 2.6 : 2.3} fill="var(--color-glow)" />
      ))}
    </svg>
  );
}

/**
 * Static MCF array used inside diagrams: `rows` × `cols` 19-core fibers, as in a fiber ribbon
 * or connector face. Defaults to two rows of four.
 */
export function FiberArray({ rows = 2, cols = 4, height = 52 }: { rows?: number; cols?: number; height?: number }) {
  const R = 10.5; // fiber radius
  const pitch = 24; // centre-to-centre spacing
  const pad = 2;
  const w = pad * 2 + R * 2 + pitch * (cols - 1);
  const h = pad * 2 + R * 2 + pitch * (rows - 1);
  const fibers: { x: number; y: number }[] = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) fibers.push({ x: pad + R + c * pitch, y: pad + R + r * pitch });
  return (
    <svg viewBox={`0 0 ${w} ${h}`} height={height} width={(height * w) / h} aria-hidden="true">
      {fibers.map((f, k) => (
        <g key={k}>
          <circle cx={f.x} cy={f.y} r={R} fill="#ffffff" stroke="#a3a5aa" strokeWidth="0.9" />
          {ringCores(2, 3.9, f.x, f.y).map((c, i) => (
            <circle key={i} cx={c.x} cy={c.y} r="1.3" fill="var(--color-glow)" />
          ))}
        </g>
      ))}
    </svg>
  );
}

/** Static mini cross-section used inside diagrams. */
export function FiberEnd({ size = 44 }: { size?: number }) {
  const cores = ringCores(2, 8.4, 24, 24);
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true">
      <circle cx="24" cy="24" r="22.5" fill="#ffffff" stroke="#a3a5aa" strokeWidth="1" />
      {cores.map((c, i) => (
        <circle key={i} cx={c.x} cy={c.y} r="2.8" fill="var(--color-glow)" />
      ))}
    </svg>
  );
}
