import { motion } from "framer-motion";
import KenBurns from "../components/KenBurns";
import summit from "../assets/img/summit.jpg";
import { team } from "../data/content";
import { ease } from "./types";

const word = {
  hidden: { opacity: 0, y: 40 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 1.3, ease, delay: 0.5 + i * 0.16 } }),
};

export default function Opening() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <KenBurns src={summit} position="52% 78%" from={1.0} to={1.12} duration={30} />
      {/* readability + mood */}
      <div className="absolute inset-0 bg-gradient-to-b from-midnight/50 via-midnight/10 to-midnight" />
      <div className="absolute inset-0 bg-[radial-gradient(60%_45%_at_52%_34%,rgba(217,164,65,.28),transparent_70%)] mix-blend-screen" />
      <div className="vignette" />
      {/* soft shade behind the title block so every line stays readable on the bright sky */}
      <div className="absolute inset-x-0 bottom-0 h-[78%] bg-gradient-to-t from-midnight via-midnight/70 to-transparent" />

      <div className="relative z-10 flex h-full flex-col items-center justify-end px-6 pb-[14vh] text-center sm:pb-[13vh]">
        <motion.p className="eyebrow mb-5 !text-[#F6D48A] [text-shadow:0_1px_3px_rgba(5,8,16,.95),0_0_18px_rgba(5,8,16,.9)] sm:mb-7 sm:!text-sm" initial={{ opacity: 0, letterSpacing: "0.6em" }} animate={{ opacity: 1, letterSpacing: "0.35em" }} transition={{ duration: 1.6, ease, delay: 0.2 }}>
          A University Presentation
        </motion.p>

        <h1 className="font-display leading-[0.95]">
          <motion.span custom={0} variants={word} initial="hidden" animate="show" className="block text-[clamp(1.1rem,2.6vw,2rem)] font-semibold uppercase tracking-[0.42em] text-white [text-shadow:0_2px_4px_rgba(5,8,16,.9),0_0_26px_rgba(5,8,16,.85)]">
            The Power of
          </motion.span>
          <span className="mt-3 block text-[clamp(2.6rem,8.4vw,7.6rem)] font-semibold uppercase tracking-[0.02em] sm:mt-4">
            <motion.span custom={1} variants={word} initial="hidden" animate="show" className="gold-sweep inline-block drop-shadow-[0_6px_40px_rgba(217,164,65,.35)]">Positive</motion.span>{" "}
            <motion.span custom={2} variants={word} initial="hidden" animate="show" className="gold-sweep inline-block drop-shadow-[0_6px_40px_rgba(217,164,65,.35)]">Thinking</motion.span>
          </span>
        </h1>

        <motion.div className="mt-6 h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent sm:mt-8" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.4, ease, delay: 1.3 }} />

        <motion.p className="mt-5 max-w-2xl font-display text-[clamp(1.05rem,2.1vw,1.6rem)] italic text-cream/90 sm:mt-6" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease, delay: 1.5 }}>
          A small change in mindset can change everything.
        </motion.p>

        <motion.div className="mt-7 flex flex-col items-center gap-2 sm:mt-9" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.3, ease, delay: 2.1 }}>
          <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-gold/90 sm:text-[11px]">Presented by</p>
          <div className="mt-1 flex flex-col items-center gap-3 sm:flex-row sm:gap-0">
            {team.members.map((m, i) => (
              <div key={m.roll} className={`px-6 text-center sm:px-9 ${i > 0 ? "sm:border-l sm:border-gold/40" : ""}`}>
                <p className="text-[clamp(1rem,1.6vw,1.3rem)] font-semibold tracking-wide text-white">{m.name}</p>
                <p className="mt-0.5 text-[13px] text-cream/75 sm:text-sm">Roll: <span className="text-cream">{m.roll}</span></p>
              </div>
            ))}
          </div>
          <div className="mt-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[13px] text-cream/75 sm:text-sm">
            <span>Batch: <span className="text-cream">{team.batch}</span></span>
            <span className="h-1 w-1 rounded-full bg-gold" />
            <span>{team.university}</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
