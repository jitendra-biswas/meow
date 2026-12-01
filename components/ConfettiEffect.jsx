"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";

const LUXURY_COLORS = ["#D8B779", "#F3E2BA", "#EAB8C4", "#F9F4F0", "#8A2A46"];

export function fireLuxuryConfetti() {
  if (typeof window === "undefined") return;

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (prefersReduced) return;

  confetti({
    particleCount: 55,
    angle: 60,
    spread: 62,
    origin: { x: 0.08, y: 0.68 },
    colors: LUXURY_COLORS,
    ticks: 220,
    gravity: 0.85,
    scalar: 0.95,
  });

  confetti({
    particleCount: 55,
    angle: 120,
    spread: 62,
    origin: { x: 0.92, y: 0.68 },
    colors: LUXURY_COLORS,
    ticks: 220,
    gravity: 0.85,
    scalar: 0.95,
  });

  window.setTimeout(() => {
    confetti({
      particleCount: 45,
      spread: 95,
      origin: { x: 0.5, y: 0.55 },
      colors: LUXURY_COLORS,
      ticks: 240,
      gravity: 0.78,
      scalar: 1.05,
    });
  }, 220);
}

export default function ConfettiEffect({ triggerCount }) {
  useEffect(() => {
    if (triggerCount > 0) {
      fireLuxuryConfetti();
    }
  }, [triggerCount]);

  return null;
}
