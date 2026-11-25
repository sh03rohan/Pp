import { useEffect, useRef } from "react";

type P = { x: number; y: number; r: number; vx: number; vy: number; a: number; t: number; tw: number };

/** Soft golden dust drifting upward. One canvas, shared by every slide. */
export default function Particles({ density = 1, className = "" }: { density?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const densityRef = useRef(density);
  densityRef.current = density;

  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let parts: P[] = [];

    const spawn = (anywhere: boolean): P => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : h + 12,
      r: Math.random() * 1.7 + 0.4,
      vx: (Math.random() - 0.5) * 0.14,
      vy: -(Math.random() * 0.28 + 0.05),
      a: Math.random() * 0.55 + 0.2,
      t: Math.random() * Math.PI * 2,
      tw: Math.random() * 0.02 + 0.006,
    });
    const resize = () => {
      w = c.clientWidth; h = c.clientHeight;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(120, (w * h) / 13000));
      parts = Array.from({ length: n }, () => spawn(true));
    };
    const frame = () => {
      ctx.clearRect(0, 0, w, h);
      const shown = Math.round(parts.length * Math.max(0, Math.min(1, densityRef.current)));
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        p.x += p.vx; p.y += p.vy; p.t += p.tw;
        if (p.y < -12) Object.assign(p, spawn(false));
        if (i >= shown) continue;
        const alpha = p.a * (0.5 + 0.5 * Math.sin(p.t));
        const rr = p.r * 4;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, rr);
        g.addColorStop(0, `rgba(255,232,180,${alpha})`);
        g.addColorStop(0.35, `rgba(217,164,65,${alpha * 0.55})`);
        g.addColorStop(1, "rgba(217,164,65,0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(p.x, p.y, rr, 0, Math.PI * 2); ctx.fill();
      }
      if (!reduce) raf = requestAnimationFrame(frame);
    };
    resize(); frame();
    const ro = new ResizeObserver(resize);
    ro.observe(c);
    const vis = () => { cancelAnimationFrame(raf); if (!document.hidden && !reduce) raf = requestAnimationFrame(frame); };
    document.addEventListener("visibilitychange", vis);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); document.removeEventListener("visibilitychange", vis); };
  }, []);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
