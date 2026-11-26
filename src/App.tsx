import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize, Minimize, NotebookText, X, Play, Pause, RotateCcw } from "lucide-react";
import Particles from "./components/Particles";
import Opening from "./slides/Opening";
import WhatIs from "./slides/WhatIs";
import WhyImportant from "./slides/WhyImportant";
import Mindsets from "./slides/Mindsets";
import Habits from "./slides/Habits";
import Finale from "./slides/Finale";
import { slides, team } from "./data/content";
import { pointerX, pointerY } from "./hooks/parallax";
import { ease, SlideProps } from "./slides/types";

const SLIDES: React.ComponentType<SlideProps>[] = [Opening, WhatIs, WhyImportant, Mindsets, Habits, Finale];
const PARTICLES = [1, 0.45, 0.9, 0.35, 1, 1];
const TOTAL = SLIDES.length;

// Cinematic but light: the old slide fades to black quickly, then the new one
// fades in. Only one slide is ever on screen, and only opacity/transform animate.
const variants = {
  enter: { opacity: 0, scale: 1.03 },
  center: { opacity: 1, scale: 1, transition: { duration: 0.7, ease } },
  exit: { opacity: 0, transition: { duration: 0.28, ease: "easeIn" as const } },
};

// Decode every photo once at start-up so no slide stutters the first time it appears.
const photos = Object.values(import.meta.glob("./assets/img/*.jpg", { eager: true, import: "default" })) as string[];
function preloadPhotos() {
  photos.forEach((src) => { const img = new Image(); img.decoding = "async"; img.src = src; img.decode?.().catch(() => {}); });
}

function readHash() {
  const n = parseInt(location.hash.replace("#", ""), 10);
  return Number.isFinite(n) && n >= 1 && n <= TOTAL ? n - 1 : 0;
}

export default function App() {
  const [index, setIndex] = useState(readHash);
  const [step, setStep] = useState(0);
  const [showUI, setShowUI] = useState(true);
  const [notes, setNotes] = useState(false);
  const [isFs, setIsFs] = useState(false);
  const [fit, setFit] = useState(1);
  const hoverUI = useRef(false);
  const idle = useRef<number>();

  const go = useCallback((n: number, atEnd = false) => {
    if (n < 0 || n >= TOTAL) return;
    setIndex(n);
    setStep(atEnd ? slides[n].steps : 0);
  }, []);

  const next = useCallback(() => {
    if (step < slides[index].steps) setStep(step + 1);
    else go(index + 1);
  }, [step, index, go]);

  const prev = useCallback(() => {
    if (step > 0) setStep(step - 1);
    else go(index - 1, true);
  }, [step, index, go]);

  const toggleFs = useCallback(() => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.();
  }, []);

  useEffect(() => { history.replaceState(null, "", `#${index + 1}`); }, [index]);
  useEffect(() => { preloadPhotos(); }, []);
  // Follow manual changes of the address (e.g. opening ...#4 jumps to slide 4)
  useEffect(() => {
    const onHash = () => { const n = readHash(); setIndex((cur) => { if (cur !== n) setStep(0); return n; }); };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // Short landscape screens (phones held sideways): lay slides out on a taller
  // virtual canvas and scale it down, so nothing is cramped or hidden.
  useEffect(() => {
    const onResize = () => {
      const w = window.innerWidth, h = window.innerHeight;
      setFit(w > h && h < 600 ? Math.max(0.6, h / 600) : 1);
    };
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Keyboard
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      switch (e.key) {
        case "ArrowRight": case "PageDown": case " ": case "Enter":
          e.preventDefault(); next(); break;
        case "ArrowLeft": case "PageUp": case "Backspace":
          e.preventDefault(); prev(); break;
        case "Home": go(0); break;
        case "End": go(TOTAL - 1, true); break;
        case "f": case "F": toggleFs(); break;
        case "n": case "N": setNotes((v) => !v); break;
        case "Escape": setNotes(false); break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, go, toggleFs]);

  // Pointer: parallax + auto-hiding controls
  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover)").matches;
    const wake = () => {
      setShowUI(true);
      window.clearTimeout(idle.current);
      if (canHover) idle.current = window.setTimeout(() => { if (!hoverUI.current) setShowUI(false); }, 2800);
    };
    const onMove = (e: PointerEvent) => {
      pointerX.set((e.clientX / window.innerWidth) * 2 - 1);
      pointerY.set((e.clientY / window.innerHeight) * 2 - 1);
      wake();
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerdown", wake);
    wake();
    return () => { window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerdown", wake); };
  }, []);

  // Fullscreen state
  useEffect(() => {
    const f = () => setIsFs(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", f);
    return () => document.removeEventListener("fullscreenchange", f);
  }, []);

  // Clicking a button should not keep focus (so Space always means "next")
  useEffect(() => {
    const blur = (e: MouseEvent) => { const b = (e.target as HTMLElement).closest("button"); if (b && e.detail > 0) b.blur(); };
    document.addEventListener("click", blur);
    return () => document.removeEventListener("click", blur);
  }, []);

  // Touch swipe
  const touch = useRef<{ x: number; y: number } | null>(null);
  const onTouchStart = (e: React.TouchEvent) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touch.current) return;
    const dx = e.changedTouches[0].clientX - touch.current.x;
    const dy = e.changedTouches[0].clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) (dx < 0 ? next : prev)();
  };

  const Current = SLIDES[index];
  const totalSteps = slides.reduce((a, s) => a + s.steps + 1, 0);
  const doneSteps = slides.slice(0, index).reduce((a, s) => a + s.steps + 1, 0) + step + 1;

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-midnight" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <AnimatePresence initial={false} mode="wait">
        <motion.section
          key={index}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0 will-change-[opacity,transform]"
          aria-roledescription="slide"
          aria-label={`${index + 1} of ${TOTAL}: ${slides[index].title}`}
        >
          <div className="absolute left-0 top-0" style={{ width: `${100 / fit}%`, height: `${100 / fit}%`, transform: fit < 1 ? `scale(${fit})` : undefined, transformOrigin: "0 0" }}>
            <Current step={step} setStep={setStep} />
          </div>
        </motion.section>
      </AnimatePresence>

      <Particles density={PARTICLES[index]} className="z-20" />
      <div className="grain" />

      {/* progress */}
      <div className="absolute inset-x-0 top-0 z-50 h-[2px] bg-cream/10">
        <motion.div className="h-full bg-gold shadow-[0_0_12px_rgba(217,164,65,.8)]" animate={{ width: `${(doneSteps / totalSteps) * 100}%` }} transition={{ duration: 0.8, ease }} />
      </div>

      {/* controls */}
      <motion.div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-50 flex items-end justify-between gap-3 px-4 pb-4 sm:px-7 sm:pb-6"
        initial={false}
        animate={{ opacity: showUI ? 1 : 0, y: showUI ? 0 : 14 }}
        transition={{ duration: 0.5, ease }}
      >
        <div className="hidden min-w-0 items-baseline gap-3 font-sans sm:flex">
          <span className="font-display text-2xl text-gold">{String(index + 1).padStart(2, "0")}</span>
          <span className="text-sm text-cream/50">/ {String(TOTAL).padStart(2, "0")}</span>
          <span className="ml-2 hidden truncate text-sm text-cream/60 lg:inline">{team.members[slides[index].speaker].name}</span>
        </div>

        <div
          className="glass pointer-events-auto mx-auto flex items-center gap-1 rounded-full p-1.5 sm:mx-0 sm:absolute sm:left-1/2 sm:-translate-x-1/2"
          onPointerEnter={() => (hoverUI.current = true)}
          onPointerLeave={() => (hoverUI.current = false)}
        >
          <button onClick={prev} disabled={index === 0 && step === 0} aria-label="Previous" className="grid h-10 w-10 place-items-center rounded-full text-cream transition hover:bg-cream/10 disabled:opacity-30">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-1.5 px-2">
            {slides.map((s, i) => (
              <button key={i} onClick={() => go(i)} aria-label={`Go to slide ${i + 1}: ${s.title}`} className="group grid h-8 place-items-center px-0.5">
                <span className={`block h-[3px] rounded-full transition-all duration-500 ${i === index ? "w-8 bg-gold shadow-[0_0_10px_rgba(217,164,65,.9)]" : i < index ? "w-3 bg-gold/50 group-hover:bg-gold" : "w-3 bg-cream/25 group-hover:bg-cream/60"}`} />
              </button>
            ))}
          </div>
          <button onClick={next} disabled={index === TOTAL - 1 && step >= slides[index].steps} aria-label="Next" className="grid h-10 w-10 place-items-center rounded-full bg-gold text-midnight transition hover:bg-[#e6b452] disabled:bg-cream/10 disabled:text-cream/40">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="pointer-events-auto flex items-center gap-1" onPointerEnter={() => (hoverUI.current = true)} onPointerLeave={() => (hoverUI.current = false)}>
          <span className="mr-1 font-display text-lg text-gold sm:hidden">{index + 1}<span className="text-sm text-cream/50">/{TOTAL}</span></span>
          <button onClick={() => setNotes((v) => !v)} aria-label="Speaker notes (N)" title="Speaker notes (N)" className={`grid h-10 w-10 place-items-center rounded-full transition ${notes ? "bg-gold/20 text-gold" : "text-cream/70 hover:bg-cream/10 hover:text-cream"}`}>
            <NotebookText className="h-[18px] w-[18px]" />
          </button>
          <button onClick={toggleFs} aria-label="Fullscreen (F)" title="Fullscreen (F)" className="grid h-10 w-10 place-items-center rounded-full text-cream/70 transition hover:bg-cream/10 hover:text-cream">
            {isFs ? <Minimize className="h-[18px] w-[18px]" /> : <Maximize className="h-[18px] w-[18px]" />}
          </button>
        </div>
      </motion.div>

      <AnimatePresence>{notes && <NotesPanel index={index} onClose={() => setNotes(false)} />}</AnimatePresence>
    </div>
  );
}

function NotesPanel({ index, onClose }: { index: number; onClose: () => void }) {
  const s = slides[index];
  const words = s.script.split(/\s+/).length;
  const [running, setRunning] = useState(false);
  const [secs, setSecs] = useState(0);
  useEffect(() => {
    if (!running) return;
    const t = window.setInterval(() => setSecs((v) => v + 1), 1000);
    return () => window.clearInterval(t);
  }, [running]);
  const mm = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`;
  return (
    <motion.aside
      className="glass absolute right-3 top-3 z-[60] flex max-h-[calc(100dvh-110px)] w-[min(420px,calc(100%-24px))] flex-col overflow-hidden rounded-3xl shadow-2xl sm:right-6 sm:top-6"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 30 }}
      transition={{ duration: 0.45, ease }}
      style={{ background: "rgba(11,16,32,.88)" }}
    >
      <div className="flex items-center justify-between border-b border-cream/10 px-5 py-3.5">
        <p className="eyebrow">Speaker notes · {index + 1}/{TOTAL}</p>
        <button onClick={onClose} aria-label="Close notes" className="grid h-8 w-8 place-items-center rounded-full text-cream/60 hover:bg-cream/10 hover:text-cream"><X className="h-4 w-4" /></button>
      </div>
      <div className="overflow-y-auto px-5 py-4">
        <p className="mb-2 inline-flex items-center gap-2 rounded-full bg-gold px-3 py-1 text-xs font-bold uppercase tracking-wider text-midnight">Speaker: {team.members[s.speaker].name}</p>
        <p className="font-display text-xl text-white">{s.title}</p>
        <p className="mt-3 text-[17px] leading-relaxed text-cream/90">{s.script}</p>
        <p className="mt-4 rounded-xl bg-gold/10 px-3 py-2 text-sm text-gold"><span className="font-semibold">Action:</span> {s.cue}</p>
        <p className="mt-3 text-xs text-cream/45">{words} words · about {Math.round((words / 110) * 60)} seconds · {team.members[s.speaker].short}: {team.members[s.speaker].part} · whole talk ≈ 5 minutes</p>
      </div>
      <div className="flex items-center gap-2 border-t border-cream/10 px-5 py-3">
        <span className={`mr-auto font-display text-2xl tabular-nums ${secs >= 300 ? "text-[#ff8f7a]" : secs >= 270 ? "text-gold" : "text-white"}`}>{mm}<span className="ml-1 text-sm text-cream/40">/ 5:00</span></span>
        <button onClick={() => setRunning((r) => !r)} className="grid h-9 w-9 place-items-center rounded-full bg-gold text-midnight" aria-label={running ? "Pause timer" : "Start timer"}>{running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}</button>
        <button onClick={() => { setSecs(0); setRunning(false); }} className="grid h-9 w-9 place-items-center rounded-full text-cream/70 hover:bg-cream/10" aria-label="Reset timer"><RotateCcw className="h-4 w-4" /></button>
      </div>
    </motion.aside>
  );
}
