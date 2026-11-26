import { motion } from "framer-motion";
import { ShieldCheck, Leaf, Lightbulb, Mountain } from "lucide-react";
import confidence from "../assets/img/confidence.jpg";
import calm from "../assets/img/calm.jpg";
import idea from "../assets/img/idea.jpg";
import climb from "../assets/img/climb.jpg";
import Rays from "../components/Rays";
import { ease } from "./types";

const benefits = [
  { n: "01", title: "More Confidence", line: "You trust yourself more.", icon: ShieldCheck, img: confidence, pos: "50% 40%" },
  { n: "02", title: "Less Stress", line: "Your mind feels calm and light.", icon: Leaf, img: calm, pos: "50% 50%" },
  { n: "03", title: "Better Problem Solving", line: "You see answers, not walls.", icon: Lightbulb, img: idea, pos: "40% 50%" },
  { n: "04", title: "Stronger Motivation", line: "You keep moving toward your goals.", icon: Mountain, img: climb, pos: "50% 40%" },
];

export default function WhyImportant() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* atmosphere: deep navy with a warm light source above */}
      <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_50%_-10%,#18243B_0%,#0B1020_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_0%,rgba(217,164,65,.22),transparent_70%)]" />
      <Rays className="absolute left-1/2 top-[-6vh] aspect-square w-[min(150vmin,1400px)] -translate-x-1/2 -translate-y-1/2 opacity-40" />

      <div className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col px-6 pb-[14vh] pt-[10vh] sm:px-[5vw]">
        <div className="text-center">
          <motion.p className="eyebrow" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: 0.2 }}>03 — The Benefits</motion.p>
          <motion.h2 className="mt-3 font-display text-[clamp(2rem,4.8vw,4.2rem)] font-semibold leading-[1.04] text-white" initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease, delay: 0.35 }}>
            Why Is It <span className="gold-text italic">Important?</span>
          </motion.h2>
          <motion.p className="mx-auto mt-3 max-w-2xl text-[clamp(.95rem,1.6vw,1.3rem)] text-cream/85" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 0.6 }}>
            Positive thinking can help us face life’s challenges.
          </motion.p>
        </div>

        <div className="mt-[4vh] grid min-h-0 flex-1 grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {benefits.map((b, i) => (
            <motion.article
              key={b.n}
              className="group relative min-h-0 overflow-hidden rounded-[1.4rem] ring-1 ring-cream/10 sm:rounded-[1.75rem]"
              initial={{ opacity: 0, y: 60, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.2, ease, delay: 0.75 + i * 0.22 }}
              whileHover={{ y: -8 }}
            >
              <motion.img
                src={b.img}
                alt=""
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-110"
                style={{ objectPosition: b.pos }}
                initial={{ scale: 1.18 }}
                animate={{ scale: 1.04 }}
                transition={{ duration: 6, ease: "easeOut", delay: 0.75 + i * 0.22 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/45 to-midnight/35" />
              <div className="absolute inset-0 bg-[#D9A441]/[.07]" />
              <div className="absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-gold/0 transition-all duration-500 group-hover:ring-gold/60 group-hover:shadow-[inset_0_0_60px_rgba(217,164,65,.25)]" />

              <div className="relative flex h-full flex-col justify-between p-3.5 sm:p-6">
                <div className="flex items-start justify-between">
                  <span className="font-display text-xl text-cream [text-shadow:0_2px_10px_rgba(0,0,0,.7)] sm:text-3xl">{b.n}</span>
                  <span className="floaty grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-[#f1c978] to-[#b8842a] text-midnight shadow-[0_8px_30px_rgba(217,164,65,.55)] sm:h-14 sm:w-14" style={{ animationDelay: `${i * 0.6}s` }}>
                    <b.icon className="h-5 w-5 sm:h-7 sm:w-7" strokeWidth={2.1} />
                  </span>
                </div>
                <div>
                  <div className="mb-2 h-px w-10 bg-gold sm:mb-3" />
                  <h3 className="font-display text-[clamp(1.05rem,2vw,1.9rem)] font-semibold leading-tight text-white">{b.title}</h3>
                  <p className="mt-1.5 text-[12px] leading-snug text-cream/80 sm:mt-2 sm:text-[clamp(.85rem,1.15vw,1.05rem)]">{b.line}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
