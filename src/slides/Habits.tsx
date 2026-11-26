import { motion } from "framer-motion";
import { Heart, BookOpen, HandHeart, Users, Footprints, Sparkles } from "lucide-react";
import Rays from "../components/Rays";
import { SlideProps, ease } from "./types";

const habits = [
  { title: "Believe in Yourself", icon: Heart },
  { title: "Learn from Mistakes", icon: BookOpen },
  { title: "Be Thankful", icon: HandHeart },
  { title: "Stay Around Positive People", icon: Users },
  { title: "Never Stop Trying", icon: Footprints },
];

// staircase geometry: five columns rising toward the light (percent of the stage area)
const COL_W = 17.4;
const GAP = 1.6;
const X = (i: number) => i * (COL_W + GAP);
const H = (i: number) => 30 + i * 12.5;

function Step({ i, lit, current, onClick }: { i: number; lit: boolean; current: boolean; onClick: () => void }) {
  const h = habits[i];
  return (
    <motion.button
      type="button"
      onClick={onClick}
      className="group absolute bottom-0 text-left"
      style={{ left: `${X(i)}%`, width: `${COL_W}%`, height: `${H(i)}%` }}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.1, ease, delay: 0.5 + i * 0.12 }}
      aria-label={`Step ${i + 1}: ${h.title}`}
    >
      {/* top face of the step */}
      <motion.div
        className="absolute -top-[14px] left-[14px] right-0 h-[14px] origin-bottom-left -skew-x-[45deg] rounded-tr-md"
        initial={false}
        animate={{ background: lit ? "linear-gradient(90deg,#f6d690,#d9a441)" : "linear-gradient(90deg,#2a3a58,#1f2c47)", boxShadow: current ? "0 -6px 30px rgba(255,214,140,.65)" : "none" }}
        transition={{ duration: 0.8 }}
      />
      {/* front face, fading into the dark floor */}
      <motion.div
        className="absolute inset-0 rounded-tl-xl border-x border-t [mask-image:linear-gradient(to_bottom,#000_55%,transparent)]"
        initial={false}
        animate={{
          background: lit ? "linear-gradient(180deg,rgba(217,164,65,.34) 0%,rgba(24,36,59,.92) 55%,rgba(11,16,32,1) 100%)" : "linear-gradient(180deg,rgba(32,46,74,.9) 0%,rgba(16,24,42,.95) 60%,rgba(11,16,32,1) 100%)",
          borderColor: lit ? "rgba(217,164,65,.85)" : "rgba(245,230,200,.10)",
          boxShadow: current ? "0 0 70px rgba(217,164,65,.45)" : lit ? "0 0 30px rgba(217,164,65,.18)" : "0 0 0 rgba(0,0,0,0)",
        }}
        transition={{ duration: 0.8, ease }}
      />
      <div className="relative flex flex-col items-start gap-3 px-4 pt-5 xl:px-5 xl:pt-6">
        <div className="flex w-full items-center justify-between">
          <motion.span
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full font-display text-xl font-semibold xl:h-12 xl:w-12 xl:text-2xl"
            initial={false}
            animate={{ backgroundColor: lit ? "#D9A441" : "rgba(245,230,200,.06)", color: lit ? "#0B1020" : "rgba(245,230,200,.45)" }}
            transition={{ duration: 0.6 }}
          >
            {i + 1}
          </motion.span>
          <motion.span className="text-gold" initial={false} animate={{ opacity: lit ? 1 : 0, scale: lit ? 1 : 0.6 }} transition={{ duration: 0.6 }}>
            <h.icon className="h-6 w-6 xl:h-7 xl:w-7" />
          </motion.span>
        </div>
        <motion.span
          className="font-display text-[clamp(1.05rem,1.65vw,1.65rem)] font-semibold leading-[1.15] text-white"
          initial={false}
          animate={{ opacity: lit ? 1 : 0, y: lit ? 0 : 8 }}
          transition={{ duration: 0.8, ease }}
        >
          {h.title}
        </motion.span>
      </div>
    </motion.button>
  );
}

export default function Habits({ step, setStep }: SlideProps) {
  const done = step >= habits.length;
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(70%_80%_at_85%_10%,rgba(217,164,65,.18),transparent_60%),radial-gradient(120%_90%_at_20%_100%,#18243B_0%,#0B1020_65%)]" />
      <motion.div className="absolute inset-0 bg-[radial-gradient(55%_65%_at_88%_12%,rgba(217,164,65,.9),transparent_72%)]" initial={false} animate={{ opacity: 0.1 + step * 0.04 }} transition={{ duration: 1.2 }} />

      <div className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col px-6 pb-[14vh] pt-[9vh] sm:px-[5vw]">
        <div className="max-w-2xl">
          <motion.p className="eyebrow" initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, ease, delay: 0.2 }}>05 — The Habits</motion.p>
          <motion.h2 className="mt-3 font-display text-[clamp(2rem,4.6vw,4rem)] font-semibold leading-[1.04] text-white" initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease, delay: 0.35 }}>
            How Can We Think <span className="gold-text italic">Positively?</span>
          </motion.h2>
          <motion.p className="mt-3 text-[clamp(.95rem,1.6vw,1.3rem)] text-cream/85" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.1, delay: 0.6 }}>
            Positive thinking is a habit we can build every day.
          </motion.p>
        </div>

        {/* Desktop / tablet staircase */}
        <div className="relative mt-[6vh] hidden min-h-0 flex-1 md:block">
          {/* the glowing destination, above the last step */}
          <div className="pointer-events-none absolute grid place-items-center" style={{ left: `${X(4)}%`, width: `${COL_W}%`, bottom: `${H(4) + 4}%`, height: "24%" }}>
            <Rays className="absolute left-1/2 top-1/2 aspect-square w-[min(110vmin,900px)] -translate-x-1/2 -translate-y-1/2" initial={false} animate={{ opacity: done ? 0.95 : 0.2 + step * 0.1 }} transition={{ duration: 1.2 }} />
            <motion.div
              className="relative aspect-square h-full max-h-32 rounded-full bg-[radial-gradient(circle,#FFF4DA_0%,#F3CC7A_35%,#D9A441_62%,rgba(217,164,65,0)_72%)]"
              initial={false}
              animate={{ scale: done ? 1.25 : 0.7 + step * 0.07, opacity: done ? 1 : 0.5 + step * 0.08 }}
              transition={{ duration: 1.2, ease }}
            />
            <motion.p className="absolute -top-7 whitespace-nowrap font-display text-lg italic text-gold" initial={false} animate={{ opacity: done ? 1 : 0, y: done ? 0 : 8 }} transition={{ duration: 0.9, ease }}>
              A brighter you
            </motion.p>
          </div>
          {/* floor glow */}
          <div className="pointer-events-none absolute -bottom-px left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

          {habits.map((_, i) => (
            <Step key={i} i={i} lit={i < step} current={i === step - 1} onClick={() => setStep(i + 1 === step ? i : i + 1)} />
          ))}

          {/* climber light */}
          <motion.div
            className="pointer-events-none absolute h-5 w-5 rounded-full bg-[#FFF4DA] shadow-[0_0_24px_8px_rgba(217,164,65,.8)]"
            initial={false}
            animate={{ left: `calc(${X(Math.max(step - 1, 0)) + COL_W / 2}% - 10px)`, bottom: `calc(${H(Math.max(step - 1, 0))}% + 24px)`, opacity: step > 0 && !done ? 1 : 0 }}
            transition={{ duration: 1, ease }}
          />

          <motion.p className="absolute left-0 top-0 flex items-center gap-2 text-sm text-cream/60" initial={false} animate={{ opacity: done ? 0 : 1 }}>
            <Sparkles className="h-4 w-4 text-gold" /> Click a step or press → to reveal the next habit
          </motion.p>
        </div>

        {/* Mobile: a vertical climb */}
        <ol className="mt-6 flex flex-col-reverse gap-2.5 md:hidden">
          {habits.map((h, i) => {
            const lit = i < step;
            return (
              <motion.li key={h.title} style={{ marginLeft: `${(4 - i) * 0}%` }} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease, delay: 0.5 + i * 0.1 }}>
                <button onClick={() => setStep(i + 1 === step ? i : i + 1)} className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-all duration-700 ${lit ? "border-gold/80 bg-gold/15 shadow-[0_0_30px_rgba(217,164,65,.25)]" : "border-cream/10 bg-navy/60"}`} style={{ width: `${70 + i * 7.5}%` }}>
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full font-display text-lg font-semibold ${lit ? "bg-gold text-midnight" : "bg-cream/5 text-cream/40"}`}>{i + 1}</span>
                  <span className={`font-display text-base font-semibold leading-tight transition-all duration-700 ${lit ? "text-white opacity-100" : "text-white opacity-0"}`}>{h.title}</span>
                </button>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
