import { useEffect, useRef } from "react";

type Drop = { x: number; y: number; len: number; v: number; a: number };

/** Cold, cinematic rain streaks. Fades out smoothly when `active` turns false. */
export default function Rain({ active = true, intensity = 1, className = "" }: { active?: boolean; intensity?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  activeRef.current = active;

  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0, level = activeRef.current ? 1 : 0;
    const dpr = 1; // rain streaks look the same at 1x and cost far less
    let drops: Drop[] = [];
    const make = (top: boolean): Drop => ({
      x: Math.random() * (w + 200) - 100,
      y: top ? -Math.random() * 120 : Math.random() * h,
      len: Math.random() * 22 + 12,
      v: Math.random() * 9 + 11,
      a: Math.random() * 0.35 + 0.12,
    });
    const resize = () => {
      w = c.clientWidth; h = c.clientHeight;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drops = Array.from({ length: Math.round(Math.min(260, (w * h) / 5200) * intensity) }, () => make(false));
    };
    const frame = () => {
      level += ((activeRef.current ? 1 : 0) - level) * 0.04;
      ctx.clearRect(0, 0, w, h);
      if (level > 0.01) {
        ctx.lineCap = "round";
        ctx.lineWidth = 1.1;
        for (const d of drops) {
          d.y += d.v; d.x -= d.v * 0.18;
          if (d.y > h + 20) Object.assign(d, make(true));
          ctx.strokeStyle = `rgba(190,208,235,${d.a * level})`;
          ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(d.x + d.len * 0.18, d.y - d.len); ctx.stroke();
        }
      }
      if (!reduce) raf = requestAnimationFrame(frame);
    };
    resize(); frame();
    const ro = new ResizeObserver(resize);
    ro.observe(c);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [intensity]);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
