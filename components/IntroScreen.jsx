"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { birthdayContent } from "@/data/birthdayContent";

const INTRO_STARS = [
  { id: 1, x: "15%", y: "22%", delay: 0.1, size: 2.5 },
  { id: 2, x: "82%", y: "18%", delay: 0.7, size: 3 },
  { id: 3, x: "26%", y: "72%", delay: 1.1, size: 2 },
  { id: 4, x: "74%", y: "76%", delay: 0.4, size: 3 },
  { id: 5, x: "48%", y: "14%", delay: 0.9, size: 2.5 },
  { id: 6, x: "90%", y: "48%", delay: 1.4, size: 2 },
  { id: 7, x: "10%", y: "52%", delay: 0.5, size: 2.5 },
  { id: 8, x: "62%", y: "84%", delay: 1.6, size: 2 },
];

export default function IntroScreen({ onOpen }) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpenClick = () => {
    if (isOpening) return;
    setIsOpening(true);
    // Wait for the luxury envelope unfold animation before revealing the main site
    window.setTimeout(() => {
      onOpen();
    }, 950);
  };

  return (
    <motion.section
      aria-label="Birthday Surprise Opening"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-40 flex flex-col items-center justify-center px-6 py-12 bg-[#100D13] overflow-hidden"
    >
      {/* Ambient wine & gold candlelight glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full bg-radial from-[#4B1628]/45 via-[#250D17]/20 to-transparent blur-3xl" />
        <motion.div
          animate={{ opacity: [0.25, 0.45, 0.25], scale: [1, 1.08, 1] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-[#D8B779]/12 blur-[90px]"
        />
      </div>

      {/* Floating delicate stars */}
      {INTRO_STARS.map((star) => (
        <motion.span
          key={star.id}
          style={{ left: star.x, top: star.y, width: star.size, height: star.size }}
          className="pointer-events-none absolute rounded-full bg-[#E9D3A3]"
          animate={{ opacity: [0.15, 0.85, 0.15], scale: [0.8, 1.4, 0.8] }}
          transition={{
            duration: 3.4 + star.delay,
            delay: star.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      <div className="relative z-10 flex flex-col items-center text-center max-w-xl mx-auto">
        {/* Animated Glowing North Star */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-7 relative flex items-center justify-center"
        >
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
            className="absolute w-16 h-16 rounded-full border border-[#D8B779]/20"
          />
          <motion.svg
            viewBox="0 0 64 64"
            className="w-11 h-11 drop-shadow-[0_0_16px_rgba(216,183,121,0.65)]"
            animate={{ scale: [1, 1.1, 1], opacity: [0.85, 1, 0.85] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <path
              d="M32 4 L35.5 26.5 L58 30 L35.5 33.5 L32 56 L28.5 33.5 L6 30 L28.5 26.5 Z"
              fill="#E9D3A3"
            />
          </motion.svg>
        </motion.div>

        {/* Luxury Envelope / Gift Illustration */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={
            isOpening
              ? { scale: 1.12, y: -14, opacity: 0 }
              : { opacity: 1, y: 0, scale: 1 }
          }
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          onClick={handleOpenClick}
          className="relative mb-9 cursor-pointer group"
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") handleOpenClick();
          }}
          aria-label="Open birthday envelope"
        >
          <div className="relative w-56 h-36 sm:w-64 sm:h-40 rounded-2xl bg-gradient-to-br from-[#2B121D] via-[#1C0E16] to-[#130C12] border border-[#D8B779]/35 shadow-[0_24px_60px_rgba(0,0,0,0.65)] overflow-hidden">
            {/* Inner card peeking out on open */}
            <motion.div
              animate={isOpening ? { y: -42 } : { y: 8 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-4 top-3 bottom-3 rounded-lg bg-gradient-to-b from-[#F9F4F0] to-[#EADCD3] opacity-90 shadow-inner flex items-center justify-center"
            >
              <span className="font-serif italic text-xs tracking-widest text-[#4A1424]/80">
                For {birthdayContent.recipient.name}
              </span>
            </motion.div>

            {/* Bottom envelope folds */}
            <svg
              viewBox="0 0 260 160"
              className="absolute inset-0 w-full h-full pointer-events-none"
              preserveAspectRatio="none"
            >
              <path
                d="M0 160 L130 78 L260 160 Z"
                fill="#221019"
                stroke="rgba(216,183,121,0.22)"
                strokeWidth="1"
              />
              <path
                d="M0 0 L130 85 L0 160 Z"
                fill="#28121D"
                stroke="rgba(216,183,121,0.16)"
                strokeWidth="1"
              />
              <path
                d="M260 0 L130 85 L260 160 Z"
                fill="#1E0E16"
                stroke="rgba(216,183,121,0.16)"
                strokeWidth="1"
              />
            </svg>

            {/* Top flap */}
            <motion.div
              style={{ transformOrigin: "top center" }}
              animate={isOpening ? { rotateX: 165, opacity: 0.25 } : { rotateX: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-0 h-[56%] pointer-events-none"
            >
              <svg viewBox="0 0 260 90" className="w-full h-full" preserveAspectRatio="none">
                <path
                  d="M0 0 L130 88 L260 0 Z"
                  fill="#341524"
                  stroke="rgba(216,183,121,0.35)"
                  strokeWidth="1.2"
                />
              </svg>
            </motion.div>

            {/* Champagne gold wax seal */}
            <motion.div
              animate={
                isOpening
                  ? { scale: 1.4, opacity: 0 }
                  : { scale: [1, 1.06, 1] }
              }
              transition={
                isOpening
                  ? { duration: 0.35 }
                  : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
              }
              className="absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-gradient-to-br from-[#F0DDB4] via-[#D8B779] to-[#9A7437] shadow-[0_6px_18px_rgba(216,183,121,0.45)] flex items-center justify-center border border-[#FFF5DE]/40 group-hover:scale-110 transition-transform"
            >
              <span className="text-[#2B121D] text-xs font-serif font-semibold">
                ♥
              </span>
            </motion.div>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="font-serif text-3xl sm:text-5xl md:text-[3.25rem] leading-tight tracking-tight text-[#F9F4F0] mb-4"
        >
          {birthdayContent.opening.headline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="text-sm sm:text-base text-[#C9A9B2] max-w-md mb-9 leading-relaxed"
        >
          {birthdayContent.opening.subtext}
        </motion.p>

        {/* CTA Button */}
        <motion.button
          type="button"
          onClick={handleOpenClick}
          disabled={isOpening}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="relative inline-flex items-center gap-3 rounded-full px-8 py-4 text-sm sm:text-base font-medium tracking-wide text-[#100D13] bg-gradient-to-r from-[#F0DDB4] via-[#D8B779] to-[#E9D3A3] shadow-[0_12px_36px_rgba(216,183,121,0.32)] hover:shadow-[0_14px_42px_rgba(216,183,121,0.5)] transition-shadow cursor-pointer disabled:opacity-70"
        >
          <Sparkles className="w-4 h-4 text-[#3B1220]" />
          <span>{birthdayContent.opening.buttonLabel}</span>
        </motion.button>
      </div>
    </motion.section>
  );
}
