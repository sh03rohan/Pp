import { motion, AnimatePresence } from "framer-motion";
import { CloudRain, Sun } from "lucide-react";
import KenBurns from "../components/KenBurns";
import Rain from "../components/Rain";
import rainStreet from "../assets/img/rain-street.jpg";
import goldenGrass from "../assets/img/golden-grass.jpg";
import Rays from "../components/Rays";
import { SlideProps, ease } from "./types";

const negative = ["I can't do it.", "I always fail.", "This is too difficult."];
const positiveQ = ["I'll give it a try.", "I can learn from this.", "I will find a way."];

function Side({ kind, selected, onSelect }: { kind: "neg" | "pos"; selected: boolean; onSelect: () => void }) {
  const isNeg = kind === "neg";
  const quotes = isNeg ? negative : positiveQ;
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className="relative min-h-0 min-w-0 overflow-hidden text-left outline-none"
      initial={false}
      animate={{ flexGrow: selected ? 1.75 : 1 }}
      transition={{ duration: 1.3, ease }}
      style={{ flexBasis: 0 }}
    >
      <div className="absolute inset-0">
        <KenBurns src={isNeg ? rainStreet : goldenGrass} position={isNeg ? "50% 55%" : "60% 50%"} duration={34} parallax={isNeg ? 10 : 18} />
      </div>
      {/* dim the side that is not selected (cheap opacity animation, no filters) */}
      <motion.div className="absolute inset-0 bg-midnight" initial={false} animate={{ opacity: selected ? 0 : isNeg ? 0.5 : 0.68 }} transition={{ duration: 1.3, ease }} />
      {isNeg ? (
        <>
          <div className="absolute inset-0 bg-[#0a1630]/55" />
          <Rain active intensity={selected ? 1.1 : 0.6} />
        </>
      ) : (
        <>
          <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-midnight/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-l from-midnight/75 via-midnight/25 to-transparent md:from-midnight/70" />
          <Rays className="absolute right-[18%] top-[30%] aspect-square w-[min(150vmin,1400px)] -translate-y-1/2 translate-x-1/2" initial={false} animate={{ opacity: selected ? 0.85 : 0.15 }} transition={{ duration: 1.3 }} />
        </>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-midnight/90 via-transparent to-midnight/70" />

      <motion.div
        className={`relative flex h-full flex-col justify-end px-6 pb-[16vh] pt-[30vh] sm:px-[4vw] md:justify-center md:pb-[8vh] md:pt-[18vh] ${isNeg ? "" : "md:items-end md:text-right"}`}
        initial={false}
        animate={{ opacity: selected ? 1 : 0.4, scale: selected ? 1 : 0.96 }}
        transition={{ duration: 1, ease }}
      >
        <div className={`mb-4 flex items-center gap-3 ${isNeg ? "" : "md:flex-row-reverse"} ${selected ? "" : "max-md:hidden"}`}>
          <span className={`grid h-11 w-11 place-items-center rounded-full ring-1 sm:h-12 sm:w-12 ${isNeg ? "bg-[#9db3d4]/10 text-[#c6d4ea] ring-[#c6d4ea]/30" : "bg-gold/20 text-gold ring-gold/60 shadow-[0_0_30px_rgba(217,164,65,.5)]"}`}>
            {isNeg ? <CloudRain className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
          </span>
          <span className={`text-xs font-semibold uppercase tracking-[0.3em] sm:text-sm ${isNeg ? "text-[#c6d4ea]" : "text-gold"}`}>{isNeg ? "Negative Mindset" : "Positive Mindset"}</span>
        </div>
        <ul className={`space-y-2 sm:space-y-3 ${selected ? "" : "max-md:hidden"}`}>
          {quotes.map((q, i) => (
            <AnimatePresence key={q}>
              <motion.li
                className={`font-display text-[clamp(1.3rem,3vw,2.6rem)] italic leading-tight ${isNeg ? "text-[#dfe6f1]" : "text-[#FFF4DA] [text-shadow:0_0_24px_rgba(217,164,65,.55)]"}`}
                initial={{ opacity: 0, x: isNeg ? -30 : 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9, ease, delay: 0.6 + i * 0.15 }}
              >
                “{q}”
              </motion.li>
            </AnimatePresence>
          ))}
        </ul>
      </motion.div>
    </motion.button>
  );
}

export default function Mindsets({ step, setStep }: SlideProps) {
  const pos = step >= 1;
  return (
    <div className="absolute inset-0 overflow-hidden bg-midnight">
      <div className="absolute inset-0 flex flex-col md:flex-row">
        <Side kind="neg" selected={!pos} onSelect={() => setStep(0)} />
        <motion.div
          className="relative z-10 h-px w-full md:h-full md:w-px"
          initial={false}
          animate={{ backgroundColor: pos ? "rgba(217,164,65,.9)" : "rgba(198,212,234,.45)", boxShadow: pos ? "0 0 24px 2px rgba(217,164,65,.7)" : "0 0 12px rgba(198,212,234,.25)" }}
          transition={{ duration: 1.2 }}
        />
        <Side kind="pos" selected={pos} onSelect={() => setStep(1)} />
      </div>
      <div className="vignette" />

      {/* Header + switch */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex flex-col items-center px-6 pt-[8vh] text-center">
        <motion.p className="eyebrow" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: 0.2 }}>04 — The Choice</motion.p>
        <motion.h2 className="mt-2 font-display text-[clamp(1.9rem,4.4vw,3.8rem)] font-semibold leading-[1.05] text-white [text-shadow:0_4px_30px_rgba(0,0,0,.6)]" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease, delay: 0.35 }}>
          Two Different <span className="gold-text italic">Mindsets</span>
        </motion.h2>
        <motion.p className="mt-2 max-w-xl text-[clamp(.85rem,1.4vw,1.15rem)] text-cream/85" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.1, delay: 0.55 }}>
          The way we think changes how we respond to problems.
        </motion.p>
        <motion.div className="glass pointer-events-auto relative mt-5 flex rounded-full p-1.5" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: 0.75 }}>
          {[
            { label: "Negative Mindset", short: "Negative", on: !pos, set: 0, Icon: CloudRain },
            { label: "Positive Mindset", short: "Positive", on: pos, set: 1, Icon: Sun },
          ].map((b) => (
            <button key={b.label} onClick={() => setStep(b.set)} className={`relative z-10 flex items-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-semibold transition-colors duration-500 sm:px-6 sm:text-sm ${b.on ? (b.set ? "text-midnight" : "text-white") : "text-cream/70 hover:text-cream"}`}>
              {b.on && <motion.span layoutId="mindPill" className={`absolute inset-0 -z-10 rounded-full ${b.set ? "bg-gold shadow-[0_0_30px_rgba(217,164,65,.6)]" : "bg-[#2a3b5c]"}`} transition={{ duration: 0.6, ease }} />}
              <b.Icon className="h-4 w-4" />
              <span className="hidden sm:inline">{b.label}</span>
              <span className="sm:hidden">{b.short}</span>
            </button>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
