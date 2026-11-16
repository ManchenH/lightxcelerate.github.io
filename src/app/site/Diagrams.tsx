import type { ReactNode } from "react";
import { FiberEnd, FiberArray } from "./Fiber";

/** Key for the diagrams: the purple boxes are LightXcelerate optical engines. */
export function EngineLegend({ fill = "haze", className = "" }: { fill?: "haze" | "glow"; className?: string }) {
  return (
    <p className={`flex items-center gap-2.5 text-sm text-steel ${className}`}>
      <span
        aria-hidden="true"
        className={`inline-block h-4 w-7 shrink-0 rounded-[3px] border-[1.5px] border-signal ${fill === "glow" ? "bg-glow" : "bg-haze"}`}
      />
      <span>
        <span className="font-medium text-ink">Purple boxes</span> are LightXcelerate optical engines
      </span>
    </p>
  );
}

/* ------------------------------------------------------------------ */
/* Product signal chain: host → (gearbox) → optical engine → fiber     */
/* Vertical on phones and tablets, horizontal from the lg breakpoint.  */
/* Nothing shrinks below its text; if the row is too wide for its      */
/* frame, the frame scrolls sideways instead of labels overlapping.    */
/* ------------------------------------------------------------------ */

type Block = { title: string; sub?: string; kind?: "host" | "gearbox" | "engine" | "fiber" | "fiber-array" };
type Link = { label?: string };
/** Draws a dashed outline (e.g. "OSFP module") around blocks `from`..`to`. */
type Group = { from: number; to: number; label: string };

export function SignalChain({ blocks, links, group }: { blocks: Block[]; links: Link[]; group?: Group }) {
  const out: ReactNode[] = [];
  let i = 0;
  while (i < blocks.length) {
    if (group && i === group.from) {
      const inner: ReactNode[] = [];
      for (let j = group.from; j <= group.to; j++) {
        inner.push(<ChainBlock key={`b${j}`} {...blocks[j]} />);
        if (j < group.to) inner.push(<ChainLink key={`l${j}`} label={links[j]?.label} />);
      }
      out.push(
        <div
          key="group"
          className="relative flex flex-col rounded-md border border-dashed border-signal/60 px-3 pb-3 pt-9 lg:shrink-0 lg:grow lg:basis-auto lg:flex-row lg:items-center lg:px-4"
        >
          <span className="absolute left-3 top-2.5 whitespace-nowrap text-xs font-medium text-signal lg:left-4">{group.label}</span>
          {inner}
        </div>,
      );
      if (group.to < blocks.length - 1) out.push(<ChainLink key={`l${group.to}`} label={links[group.to]?.label} />);
      i = group.to + 1;
    } else {
      out.push(<ChainBlock key={`b${i}`} {...blocks[i]} />);
      if (i < blocks.length - 1) out.push(<ChainLink key={`l${i}`} label={links[i]?.label} />);
      i++;
    }
  }
  return (
    <div className="lg:overflow-x-auto">
      <div className="flex flex-col items-stretch lg:w-max lg:min-w-full lg:flex-row lg:items-center">{out}</div>
    </div>
  );
}

function ChainBlock({ title, sub, kind = "host" }: Block) {
  if (kind === "fiber" || kind === "fiber-array") {
    return (
      <div className="flex items-center gap-3 lg:shrink-0 lg:flex-col lg:gap-2 lg:text-center">
        {kind === "fiber" ? <FiberEnd size={48} /> : <FiberArray height={52} />}
        <div className="lg:max-w-[10rem]">
          <p className="text-[0.95rem] font-semibold leading-snug text-ink">{title}</p>
          {sub && <p className="text-sm text-mist">{sub}</p>}
        </div>
      </div>
    );
  }
  const style =
    kind === "engine"
      ? "border-signal bg-haze"
      : kind === "gearbox"
        ? "border-line bg-paper"
        : "border-ink/30 bg-white";
  return (
    <div className={`rounded-[4px] border px-4 py-3 lg:min-w-[6.5rem] lg:shrink-0 ${style}`}>
      <p className="whitespace-nowrap text-[0.95rem] font-semibold text-ink">{title}</p>
      {sub && <p className="tnum mt-0.5 whitespace-nowrap text-sm text-steel">{sub}</p>}
    </div>
  );
}

function ChainLink({ label }: { label?: string }) {
  return (
    <div className="relative flex min-h-10 items-center pl-6 lg:min-h-0 lg:min-w-12 lg:shrink-0 lg:grow lg:basis-auto lg:flex-col lg:items-stretch lg:justify-center lg:px-3">
      {/* label sits above the line on wide screens, beside it on narrow ones */}
      {label && (
        <span className="tnum ml-4 text-xs text-steel lg:mb-1.5 lg:ml-0 lg:whitespace-nowrap lg:text-center">{label}</span>
      )}
      <span className="absolute left-6 top-0 h-full w-px bg-ink/30 lg:static lg:h-px lg:w-full" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* System fabric: one accelerator linked to a peer GPU, a switch and   */
/* a memory pool through optical engines at the package edge.          */
/* ------------------------------------------------------------------ */

const INK = "var(--color-ink)";
const LINE = "var(--color-line)";
const SIGNAL = "var(--color-signal)";
const GLOW = "var(--color-glow)";

function Fibers({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  const vertical = x1 === x2;
  const offs = [-6, 0, 6];
  return (
    <g>
      {offs.map((o) => (
        <line
          key={o}
          x1={vertical ? x1 + o : x1}
          y1={vertical ? y1 : y1 + o}
          x2={vertical ? x2 + o : x2}
          y2={vertical ? y2 : y2 + o}
          stroke={o === 0 ? SIGNAL : GLOW}
          strokeWidth={o === 0 ? 2 : 1.25}
          strokeLinecap="round"
        />
      ))}
    </g>
  );
}

function Engine({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return <rect x={x} y={y} width={w} height={h} rx="2" fill={GLOW} stroke={SIGNAL} strokeWidth="1" />;
}

function Box({ x, y, w, h, title, sub }: { x: number; y: number; w: number; h: number; title: string; sub: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="6" fill="#fff" stroke={INK} strokeOpacity="0.35" />
      <text x={x + w / 2} y={y + h / 2 - 4} textAnchor="middle" fontSize="16" fontWeight="600" fill={INK}>
        {title}
      </text>
      <text x={x + w / 2} y={y + h / 2 + 18} textAnchor="middle" fontSize="13" fill="var(--color-mist)">
        {sub}
      </text>
    </g>
  );
}

function LinkLabel({ x, y, children, anchor = "middle" }: { x: number; y: number; children: string; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize="13" fontWeight="500" fill={SIGNAL}>
      {children}
    </text>
  );
}

export function FabricDiagram() {
  return (
    <svg viewBox="0 0 880 480" className="h-auto w-full min-w-[640px]" role="img" aria-label="An accelerator connected optically to a peer GPU, a switch and a memory pool">
      {/* Fibers */}
      <Fibers x1={216} y1={180} x2={346} y2={180} />
      <Fibers x1={534} y1={180} x2={664} y2={180} />
      <Fibers x1={440} y1={268} x2={440} y2={374} />
      <LinkLabel x={281} y={160}>GPU to GPU</LinkLabel>
      <LinkLabel x={599} y={160}>GPU to switch</LinkLabel>
      <LinkLabel x={456} y={324} anchor="start">GPU to memory</LinkLabel>

      {/* Centre accelerator package */}
      <rect x={340} y={84} width={200} height={190} rx="6" fill="#fff" stroke={INK} strokeWidth="1.25" />
      <rect x={378} y={118} width={124} height={110} rx="3" fill="var(--color-paper)" stroke={LINE} />
      <text x={440} y={179} textAnchor="middle" fontSize="18" fontWeight="600" fill={INK}>GPU / XPU</text>
      <Engine x={346} y={150} w={14} h={60} />
      <Engine x={520} y={150} w={14} h={60} />
      <Engine x={410} y={254} w={60} h={14} />
      <text x={440} y={74} textAnchor="middle" fontSize="12" fill="var(--color-mist)">Optical engines at the package edge</text>

      {/* Peers */}
      <Box x={40} y={120} w={180} h={120} title="Peer GPU" sub="Scale-up domain" />
      <Engine x={206} y={150} w={10} h={60} />
      <Box x={660} y={120} w={180} h={120} title="Switch" sub="Scale-up fabric" />
      <Engine x={664} y={150} w={10} h={60} />
      <Box x={330} y={370} w={220} h={90} title="Memory pool" sub="Disaggregated DDR / HBM" />
      <Engine x={410} y={374} w={60} h={10} />
    </svg>
  );
}
