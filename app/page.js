"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import IntroScreen from "@/components/IntroScreen";
import MusicControl from "@/components/MusicControl";
import FloatingAmbience from "@/components/FloatingAmbience";
import NavigationBar from "@/components/NavigationBar";
import BirthdayHero from "@/components/BirthdayHero";
import LoveGame from "@/components/LoveGame";
import LoveLetter from "@/components/LoveLetter";
import ReasonsSection from "@/components/ReasonsSection";
import BirthdayCake from "@/components/BirthdayCake";
import FinalSurprise from "@/components/FinalSurprise";

export default function HomePage() {
  const [hasOpened, setHasOpened] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const handleOpenSurprise = () => {
    setHasOpened(true);
    setHasInteracted(true);
    setIsMusicPlaying(true);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const handleToggleMusic = () => {
    setHasInteracted(true);
    setIsMusicPlaying((prev) => !prev);
  };

  const handleReplay = () => {
    setHasOpened(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  return (
    <div className="relative min-h-screen bg-[#100D13] text-[#F9F4F0] overflow-x-hidden">
      {/* Subtle film grain texture */}
      <div className="pointer-events-none fixed inset-0 z-30 film-grain opacity-70" />

      {/* Always-accessible Ambient Music Toggle */}
      <MusicControl
        isPlaying={isMusicPlaying}
        onToggle={handleToggleMusic}
        hasInteracted={hasInteracted}
      />

      {/* Scene 1: Opening Surprise Screen */}
      <AnimatePresence mode="wait">
        {!hasOpened && <IntroScreen key="intro" onOpen={handleOpenSurprise} />}
      </AnimatePresence>

      {/* Main Experience (Scenes 2 - 7) */}
      {hasOpened && (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <FloatingAmbience showPetals />
          <NavigationBar />

          <BirthdayHero />
          <LoveGame />
          <LoveLetter />
          <ReasonsSection />
          <BirthdayCake />
          <FinalSurprise onReplay={handleReplay} />
        </motion.main>
      )}
    </div>
  );
}
