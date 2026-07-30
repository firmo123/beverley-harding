"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { NAV_LINKS } from "@/lib/constants";
import { useBooking } from "./BookingContext";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { open } = useBooking();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cream/95 backdrop-blur-sm shadow-[0_1px_0_rgba(22,18,15,0.08)]"
          : "bg-transparent"
      }`}
    >
      <nav className="container-wide mx-auto flex items-center justify-between px-6 md:px-12 lg:px-20 h-16 md:h-20">
        <a
          href="#"
          className="font-display text-xl md:text-2xl text-ink tracking-tight"
        >
          Beverley Harding
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-body text-sm tracking-wide text-ink/70 hover:text-ink transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={open}
            className="font-body text-sm tracking-[0.15em] uppercase bg-burgundy text-cream px-6 py-2.5 hover:bg-burgundy-light transition-colors duration-200"
          >
            Book a call
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden relative w-8 h-8 flex items-center justify-center"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
        >
          <span className="sr-only">Menu</span>
          <span
            className={`block absolute h-[1.5px] w-6 bg-ink transition-all duration-300 ${
              mobileOpen ? "rotate-45" : "-translate-y-1.5"
            }`}
          />
          <span
            className={`block absolute h-[1.5px] w-6 bg-ink transition-all duration-300 ${
              mobileOpen ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`block absolute h-[1.5px] w-6 bg-ink transition-all duration-300 ${
              mobileOpen ? "-rotate-45" : "translate-y-1.5"
            }`}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden fixed inset-0 top-16 bg-cream z-40"
          >
            <div className="flex flex-col items-center justify-center h-full gap-10 -mt-16">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-display text-2xl text-ink"
                >
                  {link.label}
                </a>
              ))}
              <button
                onClick={() => { setMobileOpen(false); open(); }}
                className="font-body text-sm tracking-[0.15em] uppercase bg-burgundy text-cream px-8 py-3 mt-4"
              >
                Book a call
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
