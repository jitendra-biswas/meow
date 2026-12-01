"use client";

import { motion } from "motion/react";

const SPARKLES = [
  { id: 1, left: "8%", top: "14%", size: 3, delay: 0, duration: 5.5 },
  { id: 2, left: "22%", top: "32%", size: 2, delay: 1.2, duration: 6.4 },
  { id: 3, left: "44%", top: "18%", size: 3.5, delay: 0.6, duration: 5.8 },
  { id: 4, left: "67%", top: "24%", size: 2.5, delay: 2.1, duration: 7.0 },
  { id: 5, left: "85%", top: "16%", size: 3, delay: 0.9, duration: 6.1 },
  { id: 6, left: "14%", top: "68%", size: 2, delay: 1.8, duration: 6.8 },
  { id: 7, left: "36%", top: "76%", size: 3, delay: 0.4, duration: 5.9 },
  { id: 8, left: "59%", top: "64%", size: 2.5, delay: 2.4, duration: 6.5 },
  { id: 9, left: "78%", top: "74%", size: 3.5, delay: 1.1, duration: 7.2 },
  { id: 10, left: "92%", top: "52%", size: 2, delay: 0.7, duration: 5.7 },
];

const PETALS = [
  { id: 1, left: "12%", delay: 0, duration: 15, scale: 0.85, drift: 32 },
  { id: 2, left: "28%", delay: 3.5, duration: 18, scale: 0.7, drift: -26 },
  { id: 3, left: "51%", delay: 1.8, duration: 16, scale: 0.95, drift: 24 },
  { id: 4, left: "71%", delay: 5.2, duration: 19, scale: 0.75, drift: -30 },
  { id: 5, left: "88%", delay: 2.6, duration: 17, scale: 0.8, drift: 20 },
];

export default function FloatingAmbience({ showPetals = true }) {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle ambient radial lighting */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[420px] w-[720px] rounded-full bg-[#5C1A2E]/20 blur-[130px]" />
      <div className="absolute bottom-[-120px] right-[-80px] h-[380px] w-[380px] rounded-full bg-[#D8B779]/8 blur-[120px]" />

      {/* Champagne sparkles */}
      {SPARKLES.map((s) => (
        <motion.span
          key={s.id}
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
          }}
          className="absolute rounded-full bg-[#E9D3A3]"
          animate={{
            opacity: [0.12, 0.75, 0.12],
            scale: [0.8, 1.35, 0.8],
          }}
          transition={{
            duration: s.duration,
            delay: s.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Delicate floating rose petals */}
      {showPetals &&
        PETALS.map((p) => (
          <motion.svg
            key={p.id}
            viewBox="0 0 24 24"
            style={{ left: p.left, top: "-6%" }}
            className="absolute w-4 h-4 sm:w-5 sm:h-5 opacity-40"
            animate={{
              y: ["0vh", "112vh"],
              x: [0, p.drift, -p.drift * 0.5, p.drift * 0.4],
              rotate: [0, 95, 190, 290],
              opacity: [0, 0.45, 0.38, 0],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <path
              d="M12 2C8 5 5 9.5 5 14C5 18.2 8.2 21.5 12 22C15.8 21.5 19 18.2 19 14C19 9.5 16 5 12 2Z"
              fill="url(#petalGrad)"
              transform={`scale(${p.scale})`}
            />
            <defs>
              <linearGradient id="petalGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#EAB8C4" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#6E1E36" stopOpacity="0.7" />
              </linearGradient>
            </defs>
          </motion.svg>
        ))}
    </div>
  );
}
