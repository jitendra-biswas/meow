"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Flame, Sparkles, Wind, Send } from "lucide-react";
import ConfettiEffect from "./ConfettiEffect";
import { birthdayContent } from "@/data/birthdayContent";

const INITIAL_CANDLES = [true, true, true, true, true];

export default function BirthdayCake() {
  const [litCandles, setLitCandles] = useState(INITIAL_CANDLES);
  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const [wishText, setWishText] = useState("");
  const [wishSent, setWishSent] = useState(false);

  const litCount = litCandles.filter(Boolean).length;
  const allBlownOut = litCount === 0;

  const blowCandle = (index) => {
    if (!litCandles[index]) return;
    const next = litCandles.map((lit, i) => (i === index ? false : lit));
    setLitCandles(next);
    if (next.every((lit) => !lit)) {
      setConfettiTrigger((c) => c + 1);
    }
  };

  const blowAllCandles = () => {
    if (allBlownOut) return;
    setLitCandles([false, false, false, false, false]);
    setConfettiTrigger((c) => c + 1);
  };

  const relightCandles = () => {
    setLitCandles(INITIAL_CANDLES);
    setWishSent(false);
    setWishText("");
  };

  const handleSendWish = (e) => {
    e.preventDefault();
    if (!wishText.trim()) return;
    setWishSent(true);
    setConfettiTrigger((c) => c + 1);
  };

  return (
    <section
      id="celebration"
      className="relative z-20 py-24 sm:py-32 px-5 sm:px-8 max-w-4xl mx-auto"
    >
      <ConfettiEffect triggerCount={confettiTrigger} />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
      >
        <p className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#D8B779] mb-3">
          {birthdayContent.celebration.eyebrow}
        </p>
        <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#F9F4F0] mb-4">
          {birthdayContent.celebration.heading}
        </h2>
        <p className="text-sm sm:text-base text-[#C9A9B2]">
          {allBlownOut
            ? "Every candle is out — time to make your wish ✨"
            : birthdayContent.celebration.instruction}
        </p>
      </motion.div>

      {/* Cake Stage */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85 }}
        className="relative glass-luxury rounded-3xl px-5 py-12 sm:p-14 border border-[#D8B779]/25 flex flex-col items-center overflow-hidden"
      >
        {/* Warm candlelight ambient aura */}
        <motion.div
          animate={{
            opacity: litCount > 0 ? 0.3 + litCount * 0.08 : 0.08,
            scale: litCount > 0 ? [1, 1.05, 1] : 0.9,
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-[#D8B779]/25 blur-[90px]"
        />

        {/* Interactive Candles Row */}
        <div className="relative z-10 flex items-end justify-center gap-4 sm:gap-7 mb-[-4px]">
          {litCandles.map((isLit, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => blowCandle(idx)}
              aria-label={
                isLit
                  ? `Blow out candle ${idx + 1}`
                  : `Candle ${idx + 1} blown out`
              }
              className="group relative flex flex-col items-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B779] rounded-lg px-1 pt-8"
            >
              {/* Flame or Rising Smoke */}
              <div className="relative h-10 w-6 flex items-end justify-center mb-1">
                <AnimatePresence mode="wait">
                  {isLit ? (
                    <motion.div
                      key="flame"
                      exit={{ opacity: 0, scale: 0.2, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="relative flex items-center justify-center"
                    >
                      {/* Outer warm halo */}
                      <motion.span
                        animate={{
                          scale: [1, 1.25, 0.95, 1.15, 1],
                          opacity: [0.55, 0.8, 0.5, 0.75, 0.55],
                        }}
                        transition={{
                          duration: 1.6 + idx * 0.18,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="absolute -inset-3 rounded-full bg-[#F6C873]/40 blur-md"
                      />
                      {/* Animated teardrop flame */}
                      <motion.svg
                        viewBox="0 0 24 36"
                        className="w-5 h-8 drop-shadow-[0_0_10px_rgba(246,200,115,0.85)]"
                        animate={{
                          scaleY: [1, 1.1, 0.94, 1.06, 1],
                          rotate: [-2, 3, -3, 2, -2],
                        }}
                        transition={{
                          duration: 1.2 + idx * 0.15,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        <path
                          d="M12 2 C18 12 21 20 19 27 C17.5 31.5 15 34 12 34 C9 34 6.5 31.5 5 27 C3 20 6 12 12 2 Z"
                          fill="#F5B952"
                        />
                        <path
                          d="M12 11 C15 17 16.5 22 15.5 27 C14.7 30 13.5 31.5 12 31.5 C10.5 31.5 9.3 30 8.5 27 C7.5 22 9 17 12 11 Z"
                          fill="#FFF6D6"
                        />
                      </motion.svg>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="smoke"
                      initial={{ opacity: 0.85, y: 4, scale: 0.7 }}
                      animate={{ opacity: 0, y: -28, scale: 1.5, x: [0, 4, -3, 2] }}
                      transition={{ duration: 1.4, ease: "easeOut" }}
                      className="w-2.5 h-6 rounded-full bg-gradient-to-t from-[#E9D3A3]/40 to-transparent blur-[2px]"
                    />
                  )}
                </AnimatePresence>
              </div>

              {/* Wick */}
              <div className="w-[2px] h-2 bg-[#2B1D24]" />

              {/* Candle body */}
              <div className="w-3.5 sm:w-4 h-14 sm:h-16 rounded-t-md bg-gradient-to-b from-[#F9F4F0] via-[#EAD8CC] to-[#D8B779]/85 border-x border-[#FFF7EA]/40 shadow-md relative overflow-hidden group-hover:brightness-110 transition">
                <div className="absolute inset-0 bg-[repeating-linear-gradient(135deg,transparent,transparent_6px,rgba(216,183,121,0.22)_6px,rgba(216,183,121,0.22)_8px)]" />
              </div>
            </button>
          ))}
        </div>

        {/* Luxury Two-Tier Birthday Cake SVG */}
        <div className="relative z-10 w-full max-w-[320px] sm:max-w-[380px]">
          <svg viewBox="0 0 380 235" className="w-full h-auto drop-shadow-[0_24px_45px_rgba(0,0,0,0.65)]">
            <defs>
              <linearGradient id="cakeTopTier" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#3B1422" />
                <stop offset="50%" stopColor="#581C31" />
                <stop offset="100%" stopColor="#2C0E19" />
              </linearGradient>
              <linearGradient id="cakeBottomTier" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#2B0E18" />
                <stop offset="50%" stopColor="#461626" />
                <stop offset="100%" stopColor="#200A12" />
              </linearGradient>
              <linearGradient id="goldGlaze" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F5E3BC" />
                <stop offset="100%" stopColor="#C99F56" />
              </linearGradient>
              <linearGradient id="plateGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#9A7437" />
                <stop offset="50%" stopColor="#F3E2BA" />
                <stop offset="100%" stopColor="#9A7437" />
              </linearGradient>
            </defs>

            {/* Top tier */}
            <rect x="85" y="16" width="210" height="72" rx="14" fill="url(#cakeTopTier)" stroke="#D8B779" strokeOpacity="0.35" strokeWidth="1.2" />
            {/* Gold drip glaze on top tier */}
            <path
              d="M85 24 C85 16 92 14 100 14 L280 14 C288 14 295 16 295 24 L295 36 C284 36 280 50 272 50 C264 50 262 34 252 34 C242 34 238 56 228 56 C218 56 216 35 204 35 C192 35 190 48 180 48 C170 48 166 33 154 33 C142 33 138 54 128 54 C118 54 115 36 105 36 C96 36 92 44 85 40 Z"
              fill="url(#goldGlaze)"
              fillOpacity="0.92"
            />

            {/* Bottom tier */}
            <rect x="48" y="84" width="284" height="88" rx="16" fill="url(#cakeBottomTier)" stroke="#D8B779" strokeOpacity="0.35" strokeWidth="1.2" />
            {/* Blush cream & gold ribbon band */}
            <path
              d="M48 94 Q118 110 190 94 T332 94"
              fill="none"
              stroke="#EAB8C4"
              strokeOpacity="0.55"
              strokeWidth="2.5"
            />
            <path
              d="M48 128 Q118 144 190 128 T332 128"
              fill="none"
              stroke="#D8B779"
              strokeOpacity="0.45"
              strokeWidth="1.8"
            />
            {/* Delicate pearl dots */}
            {[74, 112, 150, 190, 230, 268, 306].map((cx) => (
              <circle key={cx} cx={cx} cy="164" r="3.5" fill="#E9D3A3" fillOpacity="0.82" />
            ))}

            {/* Luxury cake stand */}
            <ellipse cx="190" cy="176" rx="165" ry="12" fill="url(#plateGrad)" />
            <path d="M166 186 L214 186 L204 214 L176 214 Z" fill="#C99F56" fillOpacity="0.8" />
            <ellipse cx="190" cy="216" rx="64" ry="8" fill="url(#plateGrad)" />
          </svg>
        </div>

        {/* Action Controls */}
        <div className="relative z-10 mt-6 flex flex-wrap items-center justify-center gap-3">
          {!allBlownOut ? (
            <button
              type="button"
              onClick={blowAllCandles}
              className="inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-sm font-medium text-[#100D13] bg-gradient-to-r from-[#F0DDB4] via-[#D8B779] to-[#E9D3A3] shadow-[0_10px_28px_rgba(216,183,121,0.28)] hover:brightness-105 transition cursor-pointer"
            >
              <Wind className="w-4 h-4" />
              <span>{birthdayContent.celebration.blowAllLabel}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={relightCandles}
              className="inline-flex items-center gap-2 rounded-full border border-[#D8B779]/35 px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-[#E9D3A3] hover:bg-[#D8B779]/10 transition cursor-pointer"
            >
              <Flame className="w-3.5 h-3.5" />
              <span>{birthdayContent.celebration.relightLabel}</span>
            </button>
          )}
        </div>

        {/* Wish Interaction + Celebration Message after blowing out candles */}
        <AnimatePresence>
          {allBlownOut && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 mt-10 w-full max-w-xl text-center border-t border-[#D8B779]/18 pt-8"
            >
              {!wishSent ? (
                <form onSubmit={handleSendWish} className="space-y-4">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="text"
                      value={wishText}
                      onChange={(e) => setWishText(e.target.value)}
                      placeholder={birthdayContent.celebration.wishInputPlaceholder}
                      aria-label="Your birthday wish"
                      className="flex-1 rounded-full bg-[#100D13]/70 border border-[#D8B779]/30 px-5 py-3 text-sm text-[#F9F4F0] placeholder:text-[#C9A9B2]/60 focus:outline-none focus:border-[#D8B779]"
                    />
                    <button
                      type="submit"
                      disabled={!wishText.trim()}
                      className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-[#100D13] bg-gradient-to-r from-[#F0DDB4] to-[#D8B779] disabled:opacity-45 cursor-pointer transition"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{birthdayContent.celebration.wishButtonLabel}</span>
                    </button>
                  </div>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="inline-flex items-center gap-2 rounded-full bg-[#D8B779]/12 border border-[#D8B779]/35 px-5 py-2.5 text-sm text-[#E9D3A3] mb-4"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{birthdayContent.celebration.wishConfirmedText}</span>
                </motion.div>
              )}

              <p className="font-serif italic text-xl sm:text-2xl text-[#F9F4F0]/95 leading-relaxed mt-6">
                &ldquo;{birthdayContent.celebration.message}&rdquo;
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
