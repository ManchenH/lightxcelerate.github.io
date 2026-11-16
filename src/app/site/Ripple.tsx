import { useEffect, useRef } from "react";

/**
 * Light ripples that follow the mouse across a section.
 *
 * Place it as the first child of a `relative` section. It fills the section, sits behind the content
 * and never blocks clicks. Each time the pointer travels a short distance, a small ring appears under
 * it and keeps widening as the pointer moves on, fading as it grows. A click sends a larger pulse.
 * Turned off for touch dragging (that is scrolling) and for people who ask their system for reduced motion.
 */

// Tunables
const COLOR = "112, 48, 160"; // brand purple #7030A0
const START = 3; // px, ring radius when it appears under the pointer
const END = 80; // px, ring radius by the time it has faded
const CLICK_END = 130; // px, final radius of the pulse sent by a click
const SPACING = 24; // px the pointer must travel before the next ring
const LIFE = 1200; // ms each ring lives
const ALPHA = 0.45; // strength of a new ring
const MAX_RINGS = 48;

type Wave = { x: number; y: number; born: number; end: number; strength: number };

export function MouseRipple({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let waves: Wave[] = [];
    let frame = 0;
    let last: { x: number; y: number } | null = null;
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = host.clientWidth;
      height = host.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(host);

    const ring = (x: number, y: number, r: number, lineWidth: number, alpha: number) => {
      if (alpha <= 0.002) return;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${COLOR}, ${alpha})`;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, width, height);
      waves = waves.filter((w) => now - w.born < LIFE);
      for (const w of waves) {
        const t = (now - w.born) / LIFE; // 0 → 1
        const grow = 1 - Math.pow(1 - t, 3); // widens quickly at first, then slows, like a ripple on water
        const r = START + (w.end - START) * grow;
        const fade = Math.pow(1 - t, 1.6) * w.strength;
        // A crisp leading ring and a softer one trailing inside it
        ring(w.x, w.y, r, 1.25, ALPHA * fade);
        if (t > 0.06) ring(w.x, w.y, START + (r - START) * 0.6, 1, ALPHA * 0.45 * fade);
      }
      frame = waves.length ? requestAnimationFrame(draw) : 0;
    };

    const spawn = (x: number, y: number, end: number, strength: number) => {
      waves.push({ x, y, born: performance.now(), end, strength });
      if (waves.length > MAX_RINGS) waves.shift();
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const local = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return; // on phones a finger drag means scrolling
      const p = local(e);
      if (!last || Math.hypot(p.x - last.x, p.y - last.y) >= SPACING) {
        spawn(p.x, p.y, END, 1);
        last = p;
      }
    };
    const onDown = (e: PointerEvent) => {
      const p = local(e);
      spawn(p.x, p.y, CLICK_END, 1.3);
      last = p;
    };
    const onLeave = () => {
      last = null;
    };

    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerdown", onDown);
    host.addEventListener("pointerleave", onLeave);
    return () => {
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerdown", onDown);
      host.removeEventListener("pointerleave", onLeave);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
