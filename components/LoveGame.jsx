"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Heart,
  Star,
  Flower2,
  Moon,
  Crown,
  Sparkles,
  RotateCcw,
} from "lucide-react";
import { fireLuxuryConfetti } from "./ConfettiEffect";
import { birthdayContent } from "@/data/birthdayContent";

const ICON_MAP = {
  heart: Heart,
  star: Star,
  rose: Flower2,
  moon: Moon,
  crown: Crown,
  sparkle: Sparkles,
};

function createShuffledDeck(pairs) {
  const cards = pairs.flatMap((pair) => [
    { uid: `${pair.id}-a`, pairId: pair.id, label: pair.label, note: pair.note },
    { uid: `${pair.id}-b`, pairId: pair.id, label: pair.label, note: pair.note },
  ]);

  // Fisher-Yates shuffle
  for (let i = cards.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}

export default function LoveGame() {
  const pairs = birthdayContent.loveGame.pairs;
  const [cards, setCards] = useState(() => createShuffledDeck(pairs));
  const [flippedIndices, setFlippedIndices] = useState([]);
  const [matchedPairIds, setMatchedPairIds] = useState([]);
  const [moves, setMoves] = useState(0);
  const [isChecking, setIsChecking] = useState(false);
  const [latestNote, setLatestNote] = useState(null);

  const isGameWon = matchedPairIds.length === pairs.length;

  const handleCardClick = (index) => {
    if (isChecking) return;
    if (flippedIndices.includes(index)) return;
    const clickedCard = cards[index];
    if (matchedPairIds.includes(clickedCard.pairId)) return;

    const nextFlipped = [...flippedIndices, index];
    setFlippedIndices(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((prev) => prev + 1);
      const [firstIdx, secondIdx] = nextFlipped;
      const firstCard = cards[firstIdx];
      const secondCard = cards[secondIdx];

      if (firstCard.pairId === secondCard.pairId) {
        const nextMatched = [...matchedPairIds, firstCard.pairId];
        setMatchedPairIds(nextMatched);
        setFlippedIndices([]);
        setLatestNote({
          label: firstCard.label,
          note: firstCard.note,
        });

        if (nextMatched.length === pairs.length) {
          fireLuxuryConfetti();
        }
      } else {
        setIsChecking(true);
        window.setTimeout(() => {
          setFlippedIndices([]);
          setIsChecking(false);
        }, 720);
      }
    }
  };

  const resetGame = () => {
    setCards(createShuffledDeck(pairs));
    setFlippedIndices([]);
    setMatchedPairIds([]);
    setMoves(0);
    setIsChecking(false);
    setLatestNote(null);
  };

  return (
    <section
      id="game"
      className="relative z-20 py-24 sm:py-32 px-5 sm:px-8 max-w-4xl mx-auto"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-2xl mx-auto mb-10 sm:mb-12"
      >
        <p className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#D8B779] mb-3">
          {birthdayContent.loveGame.eyebrow}
        </p>
        <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#F9F4F0] mb-4">
          {birthdayContent.loveGame.heading}
        </h2>
        <p className="text-sm sm:text-base text-[#C9A9B2]">
          {birthdayContent.loveGame.description}
        </p>
      </motion.div>

      {/* Game Board */}
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="glass-luxury rounded-3xl p-5 sm:p-9 border border-[#D8B779]/25 shadow-[0_28px_70px_rgba(0,0,0,0.58)]"
      >
        {/* Status Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-[#D8B779]/15">
          <div className="flex items-center gap-4 text-xs sm:text-sm">
            <span className="text-[#C9A9B2]">
              Matches:{" "}
              <strong className="text-[#E9D3A3] font-medium">
                {matchedPairIds.length} / {pairs.length}
              </strong>
            </span>
            <span className="h-3.5 w-px bg-[#D8B779]/25" />
            <span className="text-[#C9A9B2]">
              Moves: <strong className="text-[#F9F4F0] font-medium">{moves}</strong>
            </span>
          </div>

          <button
            type="button"
            onClick={resetGame}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D8B779]/30 px-3.5 py-1.5 text-xs uppercase tracking-[0.18em] text-[#E9D3A3] hover:bg-[#D8B779]/10 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{birthdayContent.loveGame.resetLabel}</span>
          </button>
        </div>

        {/* Live Matched Romantic Micro-Note */}
        <div className="min-h-[44px] mb-6 flex items-center justify-center text-center">
          <AnimatePresence mode="wait">
            {latestNote ? (
              <motion.div
                key={latestNote.label}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
                className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full bg-[#D8B779]/10 border border-[#D8B779]/30 px-4 py-1.5 text-xs sm:text-sm"
              >
                <span className="text-[#D8B779] font-medium">
                  {latestNote.label}:
                </span>
                <span className="font-serif italic text-[#F9F4F0] text-sm sm:text-base">
                  &ldquo;{latestNote.note}&rdquo;
                </span>
              </motion.div>
            ) : (
              <p className="text-xs uppercase tracking-[0.22em] text-[#C9A9B2]/75">
                Tap two cards to find a matching pair
              </p>
            )}
          </AnimatePresence>
        </div>

        {/* 12-Card Grid (3 cols on mobile, 4 cols on desktop) */}
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 sm:gap-4 max-w-2xl mx-auto">
          {cards.map((card, idx) => {
            const isMatched = matchedPairIds.includes(card.pairId);
            const isFlipped = flippedIndices.includes(idx) || isMatched;
            const Icon = ICON_MAP[card.pairId] || Heart;

            return (
              <div key={card.uid} className="perspective-1200 aspect-[4/5] sm:aspect-square">
                <button
                  type="button"
                  onClick={() => handleCardClick(idx)}
                  disabled={isMatched || isChecking}
                  aria-label={isFlipped ? card.label : "Hidden love card"}
                  className="relative w-full h-full cursor-pointer disabled:cursor-default focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B779] rounded-2xl"
                >
                  <motion.div
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                    className="preserve-3d relative w-full h-full"
                  >
                    {/* Card Back */}
                    <div className="backface-hidden absolute inset-0 rounded-2xl bg-gradient-to-br from-[#2E121F] via-[#1C0D16] to-[#120A10] border border-[#D8B779]/28 hover:border-[#D8B779]/60 transition-colors flex flex-col items-center justify-center p-2 shadow-lg">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-[#D8B779]/30 flex items-center justify-center text-[#D8B779]/75 text-xs font-serif">
                        ♥
                      </div>
                    </div>

                    {/* Card Front (Symbol Revealed) */}
                    <div
                      style={{ transform: "rotateY(180deg)" }}
                      className={`backface-hidden absolute inset-0 rounded-2xl flex flex-col items-center justify-center p-2.5 text-center border transition-colors ${
                        isMatched
                          ? "bg-gradient-to-br from-[#4D192B] via-[#2F111E] to-[#1A0D14] border-[#D8B779]/70 shadow-[0_0_24px_rgba(216,183,121,0.28)]"
                          : "bg-gradient-to-br from-[#28111C] to-[#160D13] border-[#EAB8C4]/45"
                      }`}
                    >
                      <Icon
                        className={`w-6 h-6 sm:w-7 sm:h-7 mb-2 ${
                          isMatched ? "text-[#F3E2BA]" : "text-[#EAB8C4]"
                        }`}
                      />
                      <span className="font-serif text-xs sm:text-sm text-[#F9F4F0] leading-tight">
                        {card.label}
                      </span>
                    </div>
                  </motion.div>
                </button>
              </div>
            );
          })}
        </div>

        {/* Secret Reward Banner on Win */}
        <AnimatePresence>
          {isGameWon && (
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 rounded-2xl bg-gradient-to-br from-[#3E1525]/90 to-[#1D0D15]/95 border border-[#D8B779]/45 p-6 text-center shadow-xl"
            >
              <p className="text-xs uppercase tracking-[0.24em] text-[#D8B779] mb-2">
                {birthdayContent.loveGame.winTitle} · {moves} Moves
              </p>
              <p className="font-serif italic text-lg sm:text-2xl text-[#F9F4F0] leading-relaxed">
                {birthdayContent.loveGame.winMessage}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
