"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Sparkles, RotateCcw } from "lucide-react";
import { birthdayContent } from "@/data/birthdayContent";

export default function ReasonsSection() {
  const [revealedIds, setRevealedIds] = useState([]);
  const items = birthdayContent.reasons.items;

  const toggleCard = (id) => {
    setRevealedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allRevealed = revealedIds.length === items.length;

  const handleToggleAll = () => {
    if (allRevealed) {
      setRevealedIds([]);
    } else {
      setRevealedIds(items.map((item) => item.id));
    }
  };

  return (
    <section
      id="reasons"
      className="relative z-20 py-24 sm:py-32 px-5 sm:px-8 max-w-6xl mx-auto"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
      >
        <p className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#D8B779] mb-3">
          {birthdayContent.reasons.eyebrow}
        </p>
        <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#F9F4F0] mb-4">
          {birthdayContent.reasons.heading}
        </h2>
        <p className="text-sm sm:text-base text-[#C9A9B2] mb-6">
          {birthdayContent.reasons.subheading}
        </p>

        <button
          type="button"
          onClick={handleToggleAll}
          className="inline-flex items-center gap-2 rounded-full border border-[#D8B779]/30 px-4 py-2 text-xs uppercase tracking-[0.2em] text-[#E9D3A3] hover:bg-[#D8B779]/10 transition-colors cursor-pointer"
        >
          {allRevealed ? (
            <>
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Close All Cards</span>
            </>
          ) : (
            <>
              <Sparkles className="w-3.5 h-3.5" />
              <span>Reveal All ({revealedIds.length}/{items.length})</span>
            </>
          )}
        </button>
      </motion.div>

      {/* Interactive 3D Flip Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {items.map((reason, idx) => {
          const isFlipped = revealedIds.includes(reason.id);

          return (
            <motion.div
              key={reason.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: idx * 0.07 }}
              className="perspective-1200 h-64 sm:h-72"
            >
              <button
                type="button"
                onClick={() => toggleCard(reason.id)}
                aria-pressed={isFlipped}
                aria-label={`${reason.title} — ${isFlipped ? "Revealed" : "Tap to reveal"}`}
                className="relative w-full h-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B779] rounded-3xl"
              >
                <motion.div
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="preserve-3d relative w-full h-full"
                >
                  {/* Card Front */}
                  <div className="backface-hidden absolute inset-0 rounded-3xl glass-luxury p-7 flex flex-col items-center justify-center text-center border border-[#D8B779]/22 hover:border-[#D8B779]/50 transition-colors">
                    <span className="text-xs tracking-[0.28em] text-[#D8B779]/80 mb-4">
                      {reason.number}
                    </span>
                    <div className="w-10 h-10 rounded-full bg-[#D8B779]/10 border border-[#D8B779]/30 flex items-center justify-center mb-5 text-[#E9D3A3]">
                      ♥
                    </div>
                    <p className="font-serif italic text-xl text-[#F9F4F0]/90 mb-2">
                      A Reason Held Close
                    </p>
                    <span className="text-[11px] uppercase tracking-[0.22em] text-[#C9A9B2]">
                      Tap to Reveal
                    </span>
                  </div>

                  {/* Card Back (Revealed Reason) */}
                  <div
                    style={{ transform: "rotateY(180deg)" }}
                    className="backface-hidden absolute inset-0 rounded-3xl bg-gradient-to-br from-[#3D1424] via-[#240F19] to-[#150C13] border border-[#D8B779]/45 p-7 flex flex-col justify-between shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs tracking-[0.24em] text-[#D8B779]">
                        {reason.number}
                      </span>
                      <span className="text-[11px] uppercase tracking-[0.2em] text-[#EAB8C4]/80">
                        Special Truth
                      </span>
                    </div>

                    <div>
                      <h3 className="font-serif text-2xl sm:text-[1.6rem] text-[#F9F4F0] leading-snug mb-3">
                        {reason.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#C9A9B2] leading-relaxed">
                        {reason.detail}
                      </p>
                    </div>

                    <span className="text-[10px] uppercase tracking-[0.22em] text-[#D8B779]/70">
                      Tap to flip back
                    </span>
                  </div>
                </motion.div>
              </button>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
