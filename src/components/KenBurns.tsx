import { motion } from "framer-motion";
import { useParallax } from "../hooks/parallax";

type Props = {
  src: string;
  position?: string;
  from?: number;
  to?: number;
  duration?: number;
  parallax?: number;
  className?: string;
  imgClassName?: string;
};

/** Full-bleed photo with a slow cinematic push-in and gentle pointer parallax. */
export default function KenBurns({
  src, position = "center", from = 1.02, to = 1.14, duration = 26, parallax = 14, className = "", imgClassName = ""
}: Props) {
  const { x, y } = useParallax(parallax);
  return (
    <motion.div className={`absolute -inset-[4%] overflow-hidden ${className}`} style={{ x, y }}>
      <motion.img
        src={src}
        alt=""
        draggable={false}
        className={`h-full w-full select-none object-cover will-change-transform ${imgClassName}`}
        style={{ objectPosition: position }}
        initial={{ scale: from }}
        animate={{ scale: to }}
        transition={{ duration, ease: "linear" }}
      />
    </motion.div>
  );
}
