"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, RotateCcw } from "lucide-react";
import { birthdayContent } from "@/data/birthdayContent";

const REVEAL_STEPS = ["03", "02", "01", "BIRTHDAY"];

export default function BirthdayHero() {
  const [revealIndex, setRevealIndex] = useState(0);
  const [revealDone, setRevealDone] = useState(false);

  useEffect(() => {
    if (revealDone) return;

    if (revealIndex < REVEAL_STEPS.length - 1) {
      const timer = window.setTimeout(() => {
        setRevealIndex((prev) => prev + 1);
      }, 650);
      return () => clearTimeout(timer);
    }

    const doneTimer = window.setTimeout(() => {
      setRevealDone(true);
    }, 550);
    return () => clearTimeout(doneTimer);
  }, [revealIndex, revealDone]);

  const replayReveal = () => {
    setRevealDone(false);
    setRevealIndex(0);
  };

  const scrollToNext = () => {
    const el = document.getElementById("game");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const { specialDate } = birthdayContent.recipient;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-5 sm:px-8 pt-24 pb-16 overflow-hidden"
    >
      {/* Layered editorial background visuals */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(92,26,46,0.34)_0%,rgba(16,13,19,0.92)_62%,#100D13_100%)]" />
        {/* Delicate celestial orbital rings */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] sm:w-[620px] sm:h-[620px] rounded-full border border-[#D8B779]/10"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[260px] sm:w-[480px] sm:h-[480px] rounded-full border border-[#EAB8C4]/10 border-dashed"
        />
      </div>

      <div className="relative z-20 max-w-4xl mx-auto text-center flex flex-col items-center">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#D8B779] mb-6"
        >
          {birthdayContent.hero.eyebrow}
        </motion.p>

        {/* Animated Countdown-Style Birthday Reveal (split-flap / editorial plaque, not a timer) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="mb-8 flex flex-col items-center"
        >
          <div className="glass-luxury rounded-2xl px-6 py-3.5 sm:px-8 sm:py-4 inline-flex items-center gap-4 border border-[#D8B779]/25">
            {!revealDone ? (
              <div className="flex items-center gap-3">
                <span className="text-[10px] sm:text-xs uppercase tracking-[0.22em] text-[#C9A9B2]">
                  Unveiling
                </span>
                <div className="relative h-8 min-w-[110px] flex items-center justify-center overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={REVEAL_STEPS[revealIndex]}
                      initial={{ y: 18, opacity: 0, rotateX: -45 }}
                      animate={{ y: 0, opacity: 1, rotateX: 0 }}
                      exit={{ y: -18, opacity: 0, rotateX: 45 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="font-serif text-xl sm:text-2xl font-semibold tracking-[0.18em] text-gold-gradient"
                    >
                      {REVEAL_STEPS[revealIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4"
              >
                <div className="flex items-center gap-2 font-serif text-base sm:text-lg tracking-[0.14em] text-[#E9D3A3]">
                  <span>{specialDate.month}</span>
                  <span className="text-[#F9F4F0] font-semibold">{specialDate.day}</span>
                  {specialDate.year ? (
                    <>
                      <span className="text-[#D8B779]/40">·</span>
                      <span>{specialDate.year}</span>
                    </>
                  ) : null}
                </div>
                <span className="hidden sm:inline-block h-4 w-px bg-[#D8B779]/25" />
                <span className="text-[11px] sm:text-xs tracking-wider text-[#EAB8C4]">
                  {specialDate.caption}
                </span>
                <button
                  type="button"
                  onClick={replayReveal}
                  aria-label="Replay birthday reveal"
                  title="Replay reveal"
                  className="text-[#D8B779]/70 hover:text-[#D8B779] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Main Birthday Typography */}
        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-[5.2rem] font-medium leading-[1.08] tracking-tight text-[#F9F4F0] mb-6"
        >
          <span className="block">Happy Birthday,</span>
          <span className="block italic text-gold-gradient mt-1">
            {birthdayContent.recipient.name} ❤️
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.48 }}
          className="max-w-2xl text-base sm:text-lg md:text-xl text-[#C9A9B2] font-light leading-relaxed mb-12 px-2"
        >
          {birthdayContent.hero.subtitle}
        </motion.p>

        {/* Editorial divider */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.65 }}
          className="w-24 h-px bg-gradient-to-r from-transparent via-[#D8B779]/70 to-transparent mb-10"
        />

        {/* Scroll Indicator */}
        <motion.button
          type="button"
          onClick={scrollToNext}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="group flex flex-col items-center gap-2.5 text-xs uppercase tracking-[0.22em] text-[#C9A9B2] hover:text-[#E9D3A3] transition-colors cursor-pointer"
        >
          <span>{birthdayContent.hero.scrollPrompt}</span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D8B779]/30 group-hover:border-[#D8B779]/70 transition-colors"
          >
            <ChevronDown className="w-4 h-4 text-[#D8B779]" />
          </motion.span>
        </motion.button>
      </div>
    </section>
  );
}
