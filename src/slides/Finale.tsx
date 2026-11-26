import { motion } from "framer-motion";
import KenBurns from "../components/KenBurns";
import sunriseWalk from "../assets/img/sunrise-walk.jpg";
import { team } from "../data/content";
import { ease } from "./types";

const closing = ["Think Positive.", "Stay Strong.", "Keep Moving Forward."];

export default function Finale() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <KenBurns src={sunriseWalk} position="30% 55%" from={1.0} to={1.18} duration={34} />
      <div className="absolute inset-0 bg-gradient-to-l from-midnight/95 via-midnight/55 to-midnight/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-midnight via-transparent to-midnight/40" />
      <div className="absolute inset-0 bg-midnight/55 md:hidden" />
      {/* the final light bloom */}
      <motion.div
        className="absolute left-[22%] top-[38%] h-[90vmax] w-[90vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,236,190,.55)_0%,rgba(217,164,65,.25)_30%,transparent_60%)] mix-blend-screen"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: [0, 0.35, 0.8], scale: [0.6, 0.8, 1.05] }}
        transition={{ duration: 9, times: [0, 0.4, 1], ease: "easeInOut", delay: 1 }}
      />
      <div className="vignette" />

      <div className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col justify-center px-6 pb-[16vh] pt-[10vh] sm:px-[6vw] md:items-end">
        <div className="max-w-[min(760px,100%)] md:text-right">
          <motion.p className="eyebrow" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: 0.3 }}>06 — Your Mindset Matters</motion.p>

          <motion.blockquote
            className="mt-5 font-display text-[clamp(1.6rem,3.7vw,3.4rem)] font-medium leading-[1.18] text-white"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.8, ease, delay: 0.6 }}
          >
            <span className="mr-1 font-display text-gold/70">“</span>You cannot always control what happens to you, but you can{" "}
            <span className="gold-sweep italic">control how you respond.</span>
            <span className="ml-1 font-display text-gold/70">”</span>
          </motion.blockquote>

          <div className="mt-8 flex flex-wrap gap-x-4 gap-y-2 md:justify-end">
            {closing.map((c, i) => (
              <motion.span
                key={c}
                className="text-[clamp(.8rem,1.4vw,1.15rem)] font-semibold uppercase tracking-[0.28em] text-gold"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease, delay: 2.4 + i * 0.55 }}
              >
                {c}
              </motion.span>
            ))}
          </div>
        </div>
      </div>

      <motion.div
        className="absolute inset-x-0 bottom-[11vh] z-10 flex flex-col items-center gap-1 px-6 text-center sm:bottom-[12vh]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, delay: 4.4 }}
      >
        <p className="font-display text-[clamp(1.6rem,3vw,2.4rem)] italic text-cream">Thank you</p>
        <div className="my-1 h-px w-16 bg-gradient-to-r from-transparent via-gold to-transparent" />
        <p className="text-sm font-semibold tracking-wide text-white sm:text-base">{team.members.map((m) => m.name).join("  &  ")}</p>
        <p className="text-[12px] text-cream/65 sm:text-[13px]">Roll {team.members.map((m) => m.roll).join(" & ")} · Batch {team.batch} · {team.university}</p>
      </motion.div>
    </div>
  );
}
