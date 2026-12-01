"use client";

import { motion } from "motion/react";
import { RotateCcw } from "lucide-react";
import { birthdayContent } from "@/data/birthdayContent";

export default function FinalSurprise({ onReplay }) {
  return (
    <section
      id="finale"
      className="relative z-20 min-h-[88vh] flex flex-col items-center justify-center px-5 sm:px-8 py-24 text-center overflow-hidden"
    >
      {/* Ambient closing radial glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-radial from-[#5C1A2E]/35 via-[#250D17]/15 to-transparent blur-3xl" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
        {/* Animated Glowing Heart */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9 }}
          className="mb-10 relative flex items-center justify-center"
        >
          <motion.div
            animate={{ scale: [1, 1.35, 1], opacity: [0.25, 0.5, 0.25] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-24 h-24 rounded-full bg-[#EAB8C4]/25 blur-xl"
          />
          <motion.svg
            viewBox="0 0 64 64"
            className="w-12 h-12 sm:w-14 sm:h-14 drop-shadow-[0_0_18px_rgba(216,183,121,0.45)]"
            animate={{ scale: [1, 1.09, 1, 1.05, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <defs>
              <linearGradient id="finaleHeart" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F4E2BA" />
                <stop offset="50%" stopColor="#EAB8C4" />
                <stop offset="100%" stopColor="#D8B779" />
              </linearGradient>
            </defs>
            <path
              d="M32 54 C32 54 8 38.5 8 22.5 C8 14.5 14.5 9 21.5 9 C26.2 9 30 11.6 32 15.2 C34 11.6 37.8 9 42.5 9 C49.5 9 56 14.5 56 22.5 C56 38.5 32 54 32 54 Z"
              fill="url(#finaleHeart)"
            />
          </motion.svg>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#D8B779] mb-6"
        >
          {birthdayContent.finalSurprise.eyebrow}
        </motion.p>

        {/* Poetic Fade Sequence */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.95, delay: 0.15 }}
          className="font-serif italic text-2xl sm:text-4xl text-[#C9A9B2] leading-relaxed mb-4"
        >
          {birthdayContent.finalSurprise.lineOne}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.95, delay: 0.45 }}
          className="font-serif text-2xl sm:text-4xl md:text-[2.6rem] text-[#F9F4F0] leading-relaxed mb-10"
        >
          {birthdayContent.finalSurprise.lineTwo}
        </motion.p>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, delay: 0.65 }}
          className="w-24 h-px bg-gradient-to-r from-transparent via-[#D8B779]/70 to-transparent mb-10"
        />

        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, delay: 0.85 }}
          className="font-serif text-3xl sm:text-5xl md:text-6xl font-medium text-gold-gradient leading-tight mb-14"
        >
          {birthdayContent.finalSurprise.closing}
        </motion.h2>

        <motion.button
          type="button"
          onClick={onReplay}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 1.05 }}
          className="inline-flex items-center gap-2 rounded-full border border-[#D8B779]/30 px-6 py-3 text-xs uppercase tracking-[0.22em] text-[#C9A9B2] hover:text-[#E9D3A3] hover:border-[#D8B779]/60 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{birthdayContent.finalSurprise.replayButton}</span>
        </motion.button>
      </div>
    </section>
  );
}
