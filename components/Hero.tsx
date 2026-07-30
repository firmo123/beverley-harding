"use client";

import FadeIn from "./FadeIn";
import Annotation from "./Annotation";
import { useBooking } from "./BookingContext";

export default function Hero() {
  const { open } = useBooking();

  return (
    <section className="section-padding pt-32 md:pt-40 lg:pt-48">
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <FadeIn>
              <Annotation className="mb-4" withUnderline>
                the mission
              </Annotation>
            </FadeIn>

            <FadeIn delay={0.05}>
              <p className="eyebrow text-burgundy mb-6">
                Operations partner for growing founder-led businesses
              </p>
            </FadeIn>

            <FadeIn delay={0.1}>
              <h1 className="font-display display-xl text-ink mb-8">
                Building the operational backbone your business needs to grow
                beyond you
              </h1>
            </FadeIn>

            <FadeIn delay={0.15}>
              <p className="max-w-prose text-ink/80 mb-10">
                Go from scrappy and founder-dependent to a calmer, smoother
                founder-led operation &ndash; by redesigning your messy and
                overly manual workflows, interconnecting tools and team so you
                can move faster and grow with less friction.
              </p>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={open}
                  className="inline-block font-body text-sm tracking-[0.15em] uppercase bg-burgundy text-cream px-8 py-3.5 hover:bg-burgundy-light transition-colors duration-200"
                >
                  Book a call
                </button>
                <a
                  href="#approach"
                  className="inline-block font-body text-sm tracking-[0.15em] uppercase bg-transparent text-ink px-8 py-3.5 ring-2 ring-ink/20 ring-inset hover:ring-ink/40 transition-all duration-200"
                >
                  Explore solutions
                </a>
              </div>
            </FadeIn>
          </div>

          {/* Brand photo placeholder — replace with Beverley's hero portrait */}
          <FadeIn delay={0.15}>
            <div
              className="aspect-[3/4] lg:aspect-[4/5] bg-[#C8C0B4] w-full max-w-lg lg:max-w-none mx-auto"
              role="img"
              aria-label="Portrait of Beverley Harding"
            >
              {/* Hero photo goes here */}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
