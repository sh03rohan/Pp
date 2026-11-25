import { AnimatePresence, motion } from "framer-motion";
import { CloudRain, Sun, Heart, Lightbulb, BookOpen, Flame, RefreshCcw } from "lucide-react";
import KenBurns from "../components/KenBurns";
import Rain from "../components/Rain";
import rainRoad from "../assets/img/rain-road.jpg";
import goldenRays from "../assets/img/golden-rays.jpg";
import { SlideProps, ease } from "./types";

const points = [
  { icon: Heart, text: "Believe in yourself." },
  { icon: Lightbulb, text: "Focus on solutions." },
  { icon: BookOpen, text: "Learn from mistakes." },
  { icon: Flame, text: "Never give up easily." },
];

/** A small silhouette walking from the dark toward the light. */
function Walker({ positive }: { positive: boolean }) {
  return (
    <motion.div
      className="absolute bottom-[13%] z-[5] hidden h-[9vh] max-h-24 min-h-12 md:block"
      initial={false}
      animate={{ left: positive ? "64%" : "30%" }}
      transition={{ duration: positive ? 5 : 1.4, ease: positive ? "easeInOut" : ease }}
      style={{ filter: positive ? "drop-shadow(0 0 10px rgba(255,214,140,.7))" : "none" }}
    >
      <svg viewBox="0 0 40 90" className="h-full w-auto" aria-hidden>
        <g fill="#0B1020" stroke="#0B1020" strokeLinecap="round">
          <circle cx="20" cy="10" r="7" stroke="none" />
          <path d="M14 20 Q20 17 26 20 L27 50 L13 50 Z" stroke="none" />
          <g className={positive ? "origin-[20px_48px] animate-[legA_0.9s_ease-in-out_infinite]" : ""}><line x1="17" y1="48" x2="14" y2="86" strokeWidth="6" /></g>
          <g className={positive ? "origin-[20px_48px] animate-[legB_0.9s_ease-in-out_infinite]" : ""}><line x1="23" y1="48" x2="26" y2="86" strokeWidth="6" /></g>
          <line x1="15" y1="24" x2={positive ? 9 : 12} y2={positive ? 46 : 50} strokeWidth="4.5" />
          <line x1="25" y1="24" x2={positive ? 31 : 28} y2={positive ? 46 : 50} strokeWidth="4.5" />
        </g>
      </svg>
    </motion.div>
  );
}

export default function WhatIs({ step, setStep }: SlideProps) {
  const positive = step >= 1;
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Dark, rainy world */}
      <KenBurns src={rainRoad} position="50% 60%" duration={30} />
      <div className="absolute inset-0 bg-[#0b1426]/45" />
      <Rain active={!positive} />

      {/* Golden world, revealed with an expanding circle of light */}
      <motion.div
        className="absolute inset-0"
        initial={false}
        animate={{ opacity: positive ? 1 : 0 }}
        transition={{ duration: positive ? 1.5 : 0.9, ease: "easeInOut" }}
      >
        <KenBurns src={goldenRays} position="50% 55%" duration={30} />
        <div className="absolute inset-0 bg-gradient-to-r from-midnight/85 via-midnight/35 to-transparent" />
        <div className="rays absolute left-[72%] top-[40%] h-[130vmax] w-[130vmax] -translate-x-1/2 -translate-y-1/2 opacity-70" />
      </motion.div>
      {/* burst of light that spreads from the sun when hope is chosen */}
      <motion.div
        key={positive ? "burst" : "idle"}
        className="pointer-events-none absolute left-[72%] top-[42%] h-[60vmax] w-[60vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,240,200,.95)_0%,rgba(217,164,65,.55)_35%,transparent_68%)]"
        initial={{ scale: 0.1, opacity: positive ? 1 : 0 }}
        animate={{ scale: positive ? 3.2 : 0.1, opacity: 0 }}
        transition={{ duration: 1.8, ease: [0.2, 0.7, 0.3, 1] }}
        style={{ willChange: "transform, opacity" }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-transparent to-midnight/40" />
      <Walker positive={positive} />
      <div className="vignette" />

      <div className="relative z-10 mx-auto grid h-full max-w-[1400px] grid-rows-[auto_1fr] gap-6 px-6 pb-[15vh] pt-[11vh] sm:px-[6vw] md:grid-cols-[1.1fr_1fr] md:grid-rows-1 md:items-center md:gap-10">
        <div>
          <motion.p className="eyebrow" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, ease, delay: 0.3 }}>02 — The Meaning</motion.p>
          <motion.h2 className="mt-3 font-display text-[clamp(2rem,5vw,4.4rem)] font-semibold leading-[1.02] text-white" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease, delay: 0.45 }}>
            What Is <span className="gold-text italic">Positive</span> Thinking?
          </motion.h2>
          <motion.p className="mt-4 max-w-xl text-[clamp(1rem,1.7vw,1.35rem)] leading-relaxed text-cream/90" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease, delay: 0.7 }}>
            Positive thinking means <span className="font-semibold text-gold">choosing hope</span>, even when life becomes difficult.
          </motion.p>
          <ul className="mt-6 grid max-w-xl grid-cols-2 gap-2.5 sm:mt-8 sm:gap-3">
            {points.map((p, i) => (
              <motion.li
                key={p.text}
                className="glass flex items-center gap-3 rounded-2xl px-3 py-2.5 sm:px-4 sm:py-3.5"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease, delay: 0.95 + i * 0.12 }}
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold/15 text-gold ring-1 ring-gold/40 sm:h-10 sm:w-10"><p.icon className="h-4 w-4 sm:h-5 sm:w-5" /></span>
                <span className="text-[13px] font-medium leading-snug text-white sm:text-[clamp(.95rem,1.3vw,1.15rem)]">{p.text}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Thought bubble */}
        <motion.div className="flex flex-col items-center justify-center md:items-end" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.3, ease, delay: 0.9 }}>
          <div className="relative w-full max-w-md">
            <motion.div
              className="relative overflow-hidden rounded-[2rem] px-7 py-7 text-center sm:px-10 sm:py-10"
              initial={false}
              animate={{
                backgroundColor: positive ? "rgba(24,36,59,.72)" : "rgba(14,22,38,.82)",
                borderColor: positive ? "rgba(217,164,65,.75)" : "rgba(190,208,235,.22)",
                boxShadow: positive ? "0 0 70px rgba(217,164,65,.35), inset 0 0 40px rgba(217,164,65,.12)" : "0 20px 60px rgba(0,0,0,.45)",
              }}
              transition={{ duration: 1.2, ease }}
              style={{ borderWidth: 1, borderStyle: "solid" }}
            >
              <div className="mb-3 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] sm:text-sm">
                {positive ? <Sun className="h-4 w-4 text-gold" /> : <CloudRain className="h-4 w-4 text-[#bcd0ec]" />}
                <span className={positive ? "text-gold" : "text-[#bcd0ec]"}>{positive ? "Positive thought" : "Negative thought"}</span>
              </div>
              <div className="relative grid min-h-[4.5rem] place-items-center sm:min-h-[6rem]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p
                    key={positive ? "p" : "n"}
                    className={`font-display text-[clamp(1.7rem,3.6vw,3rem)] italic leading-tight ${positive ? "gold-text" : "text-[#d6dfec]"}`}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -18 }}
                    transition={{ duration: 0.7, ease }}
                  >
                    {positive ? "“I will try again.”" : "“I can't do this.”"}
                  </motion.p>
                </AnimatePresence>
              </div>
            </motion.div>
            {/* bubble tail */}
            <div className="absolute -bottom-7 left-[22%] flex items-end gap-2" aria-hidden>
              <motion.span className="block h-4 w-4 rounded-full" animate={{ backgroundColor: positive ? "rgba(217,164,65,.7)" : "rgba(190,208,235,.3)" }} />
              <motion.span className="block h-2.5 w-2.5 rounded-full" animate={{ backgroundColor: positive ? "rgba(217,164,65,.55)" : "rgba(190,208,235,.22)" }} />
            </div>
          </div>

          <motion.button
            onClick={() => setStep(positive ? 0 : 1)}
            className={`mt-12 inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide transition-colors sm:text-base ${
              positive ? "border border-cream/25 bg-midnight/40 text-cream hover:bg-midnight/60" : "bg-gold text-midnight shadow-[0_10px_40px_rgba(217,164,65,.45)] hover:bg-[#e6b452]"
            }`}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            <RefreshCcw className={`h-4 w-4 transition-transform duration-700 ${positive ? "rotate-180" : ""}`} />
            {positive ? "Show the old thought" : "Choose hope"}
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
