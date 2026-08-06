"use client";

import { useState, useEffect, useRef, FormEvent } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useBooking } from "./BookingContext";

export default function BookingModal() {
  const { isOpen, close } = useBooking();
  const prefersReducedMotion = useReducedMotion();
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [business, setBusiness] = useState("");
  const [message, setMessage] = useState("");
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setTimeout(() => nameRef.current?.focus(), 100);
      const handleKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") close();
      };
      window.addEventListener("keydown", handleKey);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", handleKey);
      };
    } else {
      document.body.style.overflow = "";
    }
  }, [isOpen, close]);

  useEffect(() => {
    if (!isOpen) {
      const timer = setTimeout(() => {
        setSubmitted(false);
        setName("");
        setEmail("");
        setBusiness("");
        setMessage("");
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-ink/60"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
            aria-hidden="true"
          />

          {/* Centering wrapper */}
          <div className="flex min-h-full items-center justify-center p-4">
          {/* Modal */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Book a call"
            className="relative bg-cream w-full max-w-lg p-5 md:p-10 rounded-xl z-10"
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 12, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Close button */}
            <button
              onClick={close}
              className="absolute top-5 right-5 w-8 h-8 flex items-center justify-center text-ink/40 hover:text-ink transition-colors duration-200"
              aria-label="Close dialogue"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M1 1L17 17M17 1L1 17"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            {!submitted ? (
              <>
                <h2
                  className="font-display text-ink mb-2"
                  style={{ fontSize: "clamp(22px, 3vw, 30px)", fontWeight: 900 }}
                >
                  Let&rsquo;s have a chat
                </h2>
                <p className="text-ink/60 mb-5 md:mb-8">
                  Tell me a little about you and your business, and I&rsquo;ll
                  be in touch to arrange a call.
                </p>

                <form onSubmit={handleSubmit} className="space-y-3 md:space-y-5">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-sm text-ink/70 mb-1.5"
                    >
                      Your name
                    </label>
                    <input
                      ref={nameRef}
                      id="booking-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-transparent text-ink py-2.5 px-0 border-b-[1.5px] border-ink/15 focus:border-forest outline-none transition-colors duration-200 placeholder:text-ink/30"
                      placeholder="Jane Smith"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-email"
                      className="block text-sm text-ink/70 mb-1.5"
                    >
                      Email address
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-transparent text-ink py-2.5 px-0 border-b-[1.5px] border-ink/15 focus:border-forest outline-none transition-colors duration-200 placeholder:text-ink/30"
                      placeholder="jane@yourbusiness.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-business"
                      className="block text-sm text-ink/70 mb-1.5"
                    >
                      Business name{" "}
                      <span className="text-ink/30">(optional)</span>
                    </label>
                    <input
                      id="booking-business"
                      type="text"
                      value={business}
                      onChange={(e) => setBusiness(e.target.value)}
                      className="w-full bg-transparent text-ink py-2.5 px-0 border-b-[1.5px] border-ink/15 focus:border-forest outline-none transition-colors duration-200 placeholder:text-ink/30"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-message"
                      className="block text-sm text-ink/70 mb-1.5"
                    >
                      What can I help with?
                    </label>
                    <textarea
                      id="booking-message"
                      required
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-transparent text-ink py-2.5 px-0 border-b-[1.5px] border-ink/15 focus:border-forest outline-none transition-colors duration-200 placeholder:text-ink/30 resize-none"
                      placeholder="Tell me a bit about where you're at and what you're looking for..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full eyebrow bg-forest text-cream py-3.5 rounded-full hover:bg-clay transition-colors duration-200 mt-3"
                  >
                    Send enquiry
                  </button>
                </form>
              </>
            ) : (
              <div className="py-8 text-center">
                <h2
                  className="font-display text-ink mb-4"
                  style={{ fontSize: "clamp(22px, 3vw, 30px)", fontWeight: 900 }}
                >
                  Thank you, {name}!
                </h2>
                <p className="text-ink/70 mb-3 max-w-sm mx-auto">
                  I&rsquo;ve received your message and will be in touch shortly
                  to arrange a time for us to chat.
                </p>
                <p className="text-ink/70 max-w-sm mx-auto mb-8">
                  I look forward to learning more about your business and how I
                  can help.
                </p>
                <button
                  onClick={close}
                  className="eyebrow bg-forest text-cream px-8 py-3.5 rounded-full hover:bg-clay transition-colors duration-200"
                >
                  Close
                </button>
              </div>
            )}
          </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
