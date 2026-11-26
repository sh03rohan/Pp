import { motion, type MotionProps } from "framer-motion";

// The rays are drawn ONCE into a small 768px image. The browser then only has
// to stretch and rotate that one small texture, instead of painting (and masking)
// a huge gradient layer, which could flicker on some graphics cards.
let cached: string | null = null;
function raysImage(): string {
  if (cached) return cached;
  const S = 768, c = document.createElement("canvas");
  c.width = c.height = S;
  const ctx = c.getContext("2d")!;
  ctx.translate(S / 2, S / 2);
  ctx.fillStyle = "rgba(255,228,170,.24)";
  const n = 26, half = (Math.PI * 2) / n * 0.11;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    ctx.beginPath(); ctx.moveTo(0, 0);
    ctx.arc(0, 0, S / 2, a - half, a + half);
    ctx.closePath(); ctx.fill();
  }
  // even, circular fade-out in every direction
  ctx.globalCompositeOperation = "destination-in";
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, S / 2);
  g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(0.12, "rgba(0,0,0,1)");
  g.addColorStop(0.45, "rgba(0,0,0,.55)"); g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g; ctx.fillRect(-S / 2, -S / 2, S, S);
  cached = c.toDataURL("image/png");
  return cached;
}

type Props = { className?: string } & Pick<MotionProps, "animate" | "initial" | "transition">;

/** Soft light rays. `className` positions and sizes the (square) box. */
export default function Rays({ className = "", ...motionProps }: Props) {
  return (
    <motion.div className={`pointer-events-none ${className}`} {...motionProps}>
      <img src={raysImage()} alt="" draggable={false} className="rays-spin block h-full w-full select-none" />
    </motion.div>
  );
}
