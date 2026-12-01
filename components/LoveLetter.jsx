"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MailOpen, RotateCcw, Sparkles } from "lucide-react";
import { birthdayContent } from "@/data/birthdayContent";

export default function LoveLetter() {
  const [isOpen, setIsOpen] = useState(false);
  const [typedCount, setTypedCount] = useState(0);

  const fullText = birthdayContent.letter.body;
  const isTypingComplete = typedCount >= fullText.length;

  useEffect(() => {
    if (!isOpen || isTypingComplete) return;

    const currentChar = fullText[typedCount];
    // Slightly pause at line breaks and sentence punctuation for natural rhythm
    let delay = 22;
    if (currentChar === "\n") delay = 140;
    else if (currentChar === "." || currentChar === ",") delay = 75;

    const timer = window.setTimeout(() => {
      setTypedCount((prev) => prev + 1);
    }, delay);

    return () => clearTimeout(timer);
  }, [isOpen, typedCount, isTypingComplete, fullText]);

  const handleOpenEnvelope = () => {
    setIsOpen(true);
    setTypedCount(0);
  };

  const handleReplay = () => {
    setTypedCount(0);
  };

  const handleRevealAll = () => {
    setTypedCount(fullText.length);
  };

  const displayedText = fullText.slice(0, typedCount);

  return (
    <section
      id="letter"
      className="relative z-20 py-24 sm:py-32 px-5 sm:px-8 max-w-4xl mx-auto"
    >
      {/* Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12 sm:mb-16"
      >
        <p className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#D8B779] mb-3">
          {birthdayContent.letter.eyebrow}
        </p>
        <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#F9F4F0]">
          {birthdayContent.letter.heading}
        </h2>
      </motion.div>

      <AnimatePresence mode="wait">
        {!isOpen ? (
          /* Closed Luxury Envelope */
          <motion.div
            key="closed-envelope"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            exit={{ opacity: 0, scale: 0.94, y: -16 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <button
              type="button"
              onClick={handleOpenEnvelope}
              className="group relative w-full max-w-md aspect-[16/10] rounded-3xl bg-gradient-to-br from-[#341423] via-[#220E18] to-[#150B11] border border-[#D8B779]/35 shadow-[0_30px_70px_rgba(0,0,0,0.65)] overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B779]"
              aria-label="Open love letter envelope"
            >
              {/* Soft inner sheen */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(216,183,121,0.14),transparent_65%)]" />

              {/* Envelope geometry */}
              <svg
                viewBox="0 0 400 250"
                className="absolute inset-0 w-full h-full pointer-events-none"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 250 L200 128 L400 250 Z"
                  fill="rgba(22,10,17,0.8)"
                  stroke="rgba(216,183,121,0.22)"
                  strokeWidth="1"
                />
                <path
                  d="M0 0 L200 135 L400 0 Z"
                  fill="rgba(56,20,36,0.92)"
                  stroke="rgba(216,183,121,0.35)"
                  strokeWidth="1.2"
                />
              </svg>

              {/* Label on envelope */}
              <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 pt-8">
                {/* Wax seal */}
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="mb-5 w-14 h-14 rounded-full bg-gradient-to-br from-[#F3E2BA] via-[#D8B779] to-[#8F6B30] shadow-[0_8px_24px_rgba(216,183,121,0.45)] border border-[#FFF5DE]/40 flex items-center justify-center text-[#2B121D] text-lg font-serif font-semibold"
                >
                  ♥
                </motion.div>

                <span className="font-serif italic text-xl sm:text-2xl text-[#F9F4F0] mb-1">
                  {birthdayContent.letter.envelopeLabel}
                </span>
                <span className="text-xs uppercase tracking-[0.22em] text-[#D8B779]/90 group-hover:text-[#E9D3A3] transition-colors">
                  {birthdayContent.letter.envelopePrompt}
                </span>
              </div>
            </button>
          </motion.div>
        ) : (
          /* Opened Letter Card with Typing Animation */
          <motion.div
            key="opened-letter"
            initial={{ opacity: 0, y: 36, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative glass-luxury rounded-3xl p-7 sm:p-12 md:p-14 border border-[#D8B779]/28 shadow-[0_32px_80px_rgba(0,0,0,0.65)]"
          >
            {/* Corner gold flourishes */}
            <div className="pointer-events-none absolute top-4 left-4 w-7 h-7 border-t border-l border-[#D8B779]/40 rounded-tl-lg" />
            <div className="pointer-events-none absolute top-4 right-4 w-7 h-7 border-t border-r border-[#D8B779]/40 rounded-tr-lg" />
            <div className="pointer-events-none absolute bottom-4 left-4 w-7 h-7 border-b border-l border-[#D8B779]/40 rounded-bl-lg" />
            <div className="pointer-events-none absolute bottom-4 right-4 w-7 h-7 border-b border-r border-[#D8B779]/40 rounded-br-lg" />

            <div className="flex items-center justify-between gap-4 border-b border-[#D8B779]/15 pb-5 mb-8">
              <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.22em] text-[#D8B779]">
                <MailOpen className="w-4 h-4" />
                <span>Personal Note</span>
              </div>

              <div className="flex items-center gap-3">
                {!isTypingComplete ? (
                  <button
                    type="button"
                    onClick={handleRevealAll}
                    className="inline-flex items-center gap-1.5 text-xs tracking-wider text-[#E9D3A3] hover:text-[#F9F4F0] transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{birthdayContent.letter.skipLabel}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleReplay}
                    className="inline-flex items-center gap-1.5 text-xs tracking-wider text-[#C9A9B2] hover:text-[#E9D3A3] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{birthdayContent.letter.replayLabel}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Typed Letter Body */}
            <div className="font-serif text-lg sm:text-[1.35rem] leading-[1.85] text-[#F9F4F0]/95 whitespace-pre-line min-h-[280px]">
              {displayedText}
              {!isTypingComplete && (
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.75, repeat: Infinity }}
                  className="inline-block w-[2px] h-5 bg-[#D8B779] ml-1 align-middle"
                />
              )}
            </div>

            {/* Signature */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: isTypingComplete ? 1 : 0 }}
              transition={{ duration: 0.8 }}
              className="mt-10 pt-6 border-t border-[#D8B779]/15 text-right"
            >
              <p className="text-sm text-[#C9A9B2] italic font-serif">
                {birthdayContent.letter.signature}
              </p>
              <p className="font-serif text-2xl text-gold-gradient mt-1">
                {birthdayContent.letter.senderName}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
