import { motionValue, useSpring, useTransform } from "framer-motion";

// Pointer position, normalised to -1..1. Updated once in App, read by any layer.
export const pointerX = motionValue(0);
export const pointerY = motionValue(0);

export function useParallax(strength: number) {
  const sx = useSpring(pointerX, { stiffness: 35, damping: 18, mass: 0.6 });
  const sy = useSpring(pointerY, { stiffness: 35, damping: 18, mass: 0.6 });
  const x = useTransform(sx, (v) => v * -strength);
  const y = useTransform(sy, (v) => v * -strength);
  return { x, y };
}
