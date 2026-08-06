"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { NAV_LINKS } from "@/lib/constants";
import { useBooking } from "./BookingContext";
import Wordmark from "./Wordmark";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { open } = useBooking();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 200);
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
    <>
      {/* Fixed sticky bar — slides in on scroll */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 bg-cream/95 backdrop-blur-sm transition-transform duration-300 ${
          scrolled
            ? "translate-y-0 shadow-[0_1px_0_rgba(28,27,23,0.08)]"
            : "-translate-y-full"
        }`}
      >
        <nav className="max-w-content mx-auto flex items-center justify-between px-5 md:px-12 h-14 md:h-16">
          <a
            href="#"
            className="font-display font-black uppercase text-ink tracking-tight text-base md:text-lg"
            style={{ letterSpacing: "-0.03em" }}
          >
            Beverley Harding
          </a>

          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="eyebrow text-ink/70 hover:text-ink transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={open}
              className="eyebrow bg-forest text-cream px-6 py-2.5 rounded-full hover:bg-clay transition-colors duration-200"
            >
              Book a call
            </button>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden relative w-8 h-8 flex items-center justify-center"
            aria-label="Open navigation menu"
          >
            <span className="sr-only">Menu</span>
            <span className="block absolute h-[1.5px] w-6 bg-ink -translate-y-1.5" />
            <span className="block absolute h-[1.5px] w-6 bg-ink" />
            <span className="block absolute h-[1.5px] w-6 bg-ink translate-y-1.5" />
          </button>
        </nav>
      </header>

      {/* Static top area — nav + wordmark, in page flow */}
      <div className="bg-cream px-5 md:px-12 pt-6">
        <div className="max-w-content mx-auto">
          {/* Nav row */}
          <div className="flex items-center justify-end gap-4 md:gap-8 mb-4 md:mb-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hidden md:block eyebrow text-ink/70 hover:text-ink transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={open}
              className="eyebrow bg-forest text-cream px-6 py-2.5 rounded-full hover:bg-clay transition-colors duration-200"
            >
              Book a call
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden relative w-8 h-8 flex items-center justify-center"
              aria-label="Open navigation menu"
            >
              <span className="sr-only">Menu</span>
              <span className="block absolute h-[1.5px] w-6 bg-ink -translate-y-1.5" />
              <span className="block absolute h-[1.5px] w-6 bg-ink" />
              <span className="block absolute h-[1.5px] w-6 bg-ink translate-y-1.5" />
            </button>
          </div>

          {/* P1: Giant wordmark — fills container width */}
          <Wordmark />
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden fixed inset-0 bg-cream z-[60]"
          >
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-6 right-5 w-8 h-8 flex items-center justify-center"
              aria-label="Close menu"
            >
              <span className="block absolute h-[1.5px] w-6 bg-ink rotate-45" />
              <span className="block absolute h-[1.5px] w-6 bg-ink -rotate-45" />
            </button>
            <div className="flex flex-col items-center justify-center h-full gap-10">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-display font-black text-2xl uppercase text-ink"
                >
                  {link.label}
                </a>
              ))}
              <button
                onClick={() => {
                  setMobileOpen(false);
                  open();
                }}
                className="eyebrow bg-forest text-cream px-8 py-3 rounded-full mt-4 hover:bg-clay transition-colors duration-200"
              >
                Book a call
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
