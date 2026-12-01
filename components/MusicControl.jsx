"use client";

import { useEffect, useRef } from "react";
import { Volume2, VolumeX, Music } from "lucide-react";
import { motion } from "motion/react";
import { birthdayContent } from "@/data/birthdayContent";

// Note frequencies in Hz (F major, warm register)
const NOTES = {
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  Bb3: 233.08,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  Bb4: 466.16,
  C5: 523.25,
};

// "Happy Birthday to You" melody in beats (at ~86 BPM -> 1 beat = ~0.698s)
// Each entry: [melodyFreq, beatsDuration, optionalBassFreq]
const HAPPY_BIRTHDAY_SCORE = [
  // "Hap-py birth-day to you"
  [NOTES.C4, 0.72, null],
  [NOTES.C4, 0.28, null],
  [NOTES.D4, 1.0, NOTES.F3],
  [NOTES.C4, 1.0, NOTES.A3],
  [NOTES.F4, 1.0, NOTES.C4],
  [NOTES.E4, 2.0, NOTES.G3],

  // "Hap-py birth-day to you"
  [NOTES.C4, 0.72, null],
  [NOTES.C4, 0.28, null],
  [NOTES.D4, 1.0, NOTES.G3],
  [NOTES.C4, 1.0, NOTES.Bb3],
  [NOTES.G4, 1.0, NOTES.C4],
  [NOTES.F4, 2.0, NOTES.F3],

  // "Hap-py birth-day dear Love"
  [NOTES.C4, 0.72, null],
  [NOTES.C4, 0.28, null],
  [NOTES.C5, 1.0, NOTES.F3],
  [NOTES.A4, 1.0, NOTES.A3],
  [NOTES.F4, 1.0, NOTES.Bb3],
  [NOTES.E4, 1.0, NOTES.A3],
  [NOTES.D4, 2.0, NOTES.G3],

  // "Hap-py birth-day to you"
  [NOTES.Bb4, 0.72, null],
  [NOTES.Bb4, 0.28, null],
  [NOTES.A4, 1.0, NOTES.C4],
  [NOTES.F4, 1.0, NOTES.A3],
  [NOTES.G4, 1.0, NOTES.C4],
  [NOTES.F4, 3.0, NOTES.F3],
];

/**
 * Romantic Music-Box & Soft Felt-Piano "Happy Birthday to You" Synthesizer.
 * Plays gently when no custom MP3 path is configured in birthdayContent.js.
 */
function createBirthdayTuneSynth() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;

  const ctx = new AudioCtx();
  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);

  // Warm low-pass filter so chimes sound delicate and intimate
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(1750, ctx.currentTime);
  filter.Q.setValueAtTime(0.6, ctx.currentTime);

  // Soft spatial echo
  const delay = ctx.createDelay(1.0);
  delay.delayTime.setValueAtTime(0.32, ctx.currentTime);
  const delayFeedback = ctx.createGain();
  delayFeedback.gain.setValueAtTime(0.24, ctx.currentTime);
  const delayWet = ctx.createGain();
  delayWet.gain.setValueAtTime(0.22, ctx.currentTime);

  filter.connect(masterGain);
  filter.connect(delay);
  delay.connect(delayFeedback);
  delayFeedback.connect(delay);
  delay.connect(delayWet);
  delayWet.connect(masterGain);
  masterGain.connect(ctx.destination);

  const BEAT_SECONDS = 0.68;
  let timerId = null;
  let isRunning = false;

  const triggerBellNote = (freq, startTime, durationSec, volume = 0.13) => {
    // Fundamental sine for warmth
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(volume * 0.32, startTime + durationSec * 0.55);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec + 0.35);

    osc.connect(gain);
    gain.connect(filter);
    osc.start(startTime);
    osc.stop(startTime + durationSec + 0.4);

    // Subtle octave shimmer overtone for music-box sparkle
    const shimmer = ctx.createOscillator();
    const shimmerGain = ctx.createGain();
    shimmer.type = "triangle";
    shimmer.frequency.setValueAtTime(freq * 2, startTime);

    shimmerGain.gain.setValueAtTime(0.0001, startTime);
    shimmerGain.gain.linearRampToValueAtTime(volume * 0.22, startTime + 0.02);
    shimmerGain.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.min(durationSec, 0.9));

    shimmer.connect(shimmerGain);
    shimmerGain.connect(filter);
    shimmer.start(startTime);
    shimmer.stop(startTime + Math.min(durationSec, 0.95) + 0.05);
  };

  const triggerBassNote = (freq, startTime, durationSec) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(0.06, startTime + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec + 0.5);

    osc.connect(gain);
    gain.connect(filter);
    osc.start(startTime);
    osc.stop(startTime + durationSec + 0.55);
  };

  const scheduleMelodyLoop = () => {
    if (!isRunning) return;

    let offset = 0.08;
    const baseTime = ctx.currentTime;

    HAPPY_BIRTHDAY_SCORE.forEach(([melodyFreq, beats, bassFreq]) => {
      const dur = beats * BEAT_SECONDS;
      triggerBellNote(melodyFreq, baseTime + offset, dur);
      if (bassFreq) {
        triggerBassNote(bassFreq, baseTime + offset, Math.max(dur * 1.4, 1.1));
      }
      offset += dur;
    });

    // Gentle breath before repeating the melody
    const loopMs = (offset + 1.1) * 1000;
    timerId = window.setTimeout(scheduleMelodyLoop, loopMs);
  };

  return {
    start: async () => {
      if (ctx.state === "suspended") {
        await ctx.resume();
      }
      masterGain.gain.cancelScheduledValues(ctx.currentTime);
      masterGain.gain.setTargetAtTime(0.75, ctx.currentTime, 0.35);
      if (!isRunning) {
        isRunning = true;
        scheduleMelodyLoop();
      }
    },
    pause: () => {
      masterGain.gain.cancelScheduledValues(ctx.currentTime);
      masterGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.2);
      isRunning = false;
      if (timerId) {
        clearTimeout(timerId);
        timerId = null;
      }
    },
    destroy: () => {
      isRunning = false;
      if (timerId) clearTimeout(timerId);
      if (ctx.state !== "closed") {
        ctx.close().catch(() => {});
      }
    },
  };
}

export default function MusicControl({ isPlaying, onToggle, hasInteracted }) {
  const audioRef = useRef(null);
  const synthRef = useRef(null);
  const usingCustomFile = Boolean(birthdayContent.music.backgroundMusicPath);

  useEffect(() => {
    if (usingCustomFile) {
      const audio = new Audio(birthdayContent.music.backgroundMusicPath);
      audio.loop = true;
      audio.volume = 0.45;
      audioRef.current = audio;

      const handleError = () => {
        audioRef.current = null;
        if (!synthRef.current) {
          synthRef.current = createBirthdayTuneSynth();
        }
      };

      audio.addEventListener("error", handleError);
      return () => {
        audio.removeEventListener("error", handleError);
        audio.pause();
        audio.src = "";
      };
    }

    return () => {
      if (synthRef.current) {
        synthRef.current.destroy();
        synthRef.current = null;
      }
    };
  }, [usingCustomFile]);

  useEffect(() => {
    if (!hasInteracted) return;

    if (isPlaying) {
      if (audioRef.current) {
        audioRef.current.play().catch(() => {
          if (!synthRef.current) {
            synthRef.current = createBirthdayTuneSynth();
          }
          synthRef.current?.start();
        });
      } else {
        if (!synthRef.current) {
          synthRef.current = createBirthdayTuneSynth();
        }
        synthRef.current?.start();
      }
    } else {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      synthRef.current?.pause();
    }
  }, [isPlaying, hasInteracted]);

  return (
    <motion.button
      type="button"
      onClick={onToggle}
      aria-label={isPlaying ? "Mute birthday music" : "Unmute birthday music"}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="fixed top-4 right-4 sm:top-6 sm:right-6 z-50 flex items-center gap-2.5 rounded-full glass-luxury px-3.5 py-2 text-xs sm:text-sm text-[#F9F4F0] hover:border-[#D8B779]/50 transition-colors cursor-pointer group"
    >
      <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-[#D8B779]/15 text-[#D8B779]">
        {isPlaying ? (
          <Volume2 className="w-3.5 h-3.5" />
        ) : (
          <VolumeX className="w-3.5 h-3.5 text-[#C9A9B2]" />
        )}
      </span>

      <div className="flex items-center gap-2">
        <span className="hidden sm:inline font-medium tracking-wide text-[#F9F4F0]/90">
          {birthdayContent.music.trackTitle}
        </span>
        <span className="sm:hidden font-medium text-[#F9F4F0]/90">
          {isPlaying ? "Sound On" : "Muted"}
        </span>

        {/* Animated equalizer bars */}
        <span className="flex items-end gap-[2px] h-3 w-3.5" aria-hidden="true">
          {[0.55, 1, 0.7].map((height, idx) => (
            <motion.span
              key={idx}
              className="w-[2px] rounded-full bg-[#D8B779]"
              animate={
                isPlaying
                  ? {
                      height: ["25%", `${height * 100}%`, "35%", "90%", "30%"],
                    }
                  : { height: "25%" }
              }
              transition={
                isPlaying
                  ? {
                      duration: 1.1 + idx * 0.22,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
                  : { duration: 0.2 }
              }
            />
          ))}
        </span>
      </div>
      <Music className="sr-only" />
    </motion.button>
  );
}
