"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUp, Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { id: "hero", label: "Birthday" },
  { id: "game", label: "Love Game" },
  { id: "letter", label: "Letter" },
  { id: "reasons", label: "Reasons" },
  { id: "celebration", label: "Cake & Wish" },
  { id: "finale", label: "Finale" },
];

export default function NavigationBar() {
  const [activeId, setActiveId] = useState("hero");
  const [showBackTop, setShowBackTop] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackTop(window.scrollY > 420);

      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Desktop floating editorial pill */}
      <motion.nav
        aria-label="Section navigation"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="hidden md:flex fixed top-6 left-1/2 -translate-x-1/2 z-40 items-center gap-1 rounded-full glass-luxury px-2.5 py-1.5"
      >
        {NAV_ITEMS.map((item) => {
          const active = activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className={`relative px-3.5 py-1.5 text-xs tracking-wider uppercase rounded-full transition-colors cursor-pointer ${
                active
                  ? "text-[#100D13] font-medium"
                  : "text-[#C9A9B2] hover:text-[#F9F4F0]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="activeNavPill"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-[#E9D3A3] to-[#D8B779]"
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          );
        })}
      </motion.nav>

      {/* Mobile compact navigation button (top-left) */}
      <div className="md:hidden fixed top-4 left-4 z-50">
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-full glass-luxury text-[#D8B779] cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -8 }}
              transition={{ duration: 0.22 }}
              className="mt-2.5 w-52 rounded-2xl glass-luxury p-2 shadow-2xl"
            >
              <div className="px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-[#D8B779]/80">
                Chapters
              </div>
              {NAV_ITEMS.map((item) => {
                const active = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-xl text-sm transition-colors flex items-center justify-between cursor-pointer ${
                      active
                        ? "bg-[#D8B779]/15 text-[#E9D3A3] font-medium"
                        : "text-[#F9F4F0]/80 hover:bg-white/5"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#D8B779]" />
                    )}
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Back to top floating button */}
      <AnimatePresence>
        {showBackTop && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            initial={{ opacity: 0, scale: 0.85, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 16 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-5 right-4 sm:bottom-7 sm:right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full glass-luxury text-[#D8B779] hover:border-[#D8B779]/60 hover:bg-[#D8B779]/15 transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
