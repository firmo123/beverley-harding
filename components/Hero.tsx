"use client";

import Image from "next/image";
import FadeIn from "./FadeIn";
import Annotation from "./Annotation";
import { useBooking } from "./BookingContext";

export default function Hero() {
  const { open } = useBooking();

  return (
    <section className="px-5 md:px-12 pt-12 pb-16 md:pb-28">
      <div className="container-wide">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8 lg:gap-0 items-center">
          {/* Text column — overlaps photo by 48px on desktop */}
          <div className="relative z-10 lg:-mr-12">
            <FadeIn>
              <Annotation className="mb-4" withUnderline>
                the mission
              </Annotation>
            </FadeIn>

            <FadeIn delay={0.05}>
              <p className="eyebrow text-forest mb-6">
                Operations partner for growing founder-led businesses
              </p>
            </FadeIn>

            <FadeIn delay={0.1}>
              <h1 className="display-lg text-ink mb-10">
                Building the operational{" "}
                <span className="font-accent italic font-normal" style={{ letterSpacing: "normal" }}>
                  backbone
                </span>{" "}
                your business needs to grow beyond you
              </h1>
            </FadeIn>

            <FadeIn delay={0.15}>
              <p className="max-w-[54ch] text-ink/70 mb-10">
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
                  className="eyebrow bg-forest text-cream px-8 py-3.5 rounded-full hover:bg-clay transition-colors duration-200"
                >
                  Book a call
                </button>
                <a
                  href="#approach"
                  className="eyebrow bg-transparent text-ink px-8 py-3.5 rounded-full border-[1.5px] border-ink hover:bg-ink hover:text-cream transition-all duration-200"
                >
                  Explore solutions
                </a>
              </div>
            </FadeIn>
          </div>

          {/* Photo column */}
          <FadeIn delay={0.15}>
            <div className="w-full rounded-xl overflow-hidden relative" style={{ minHeight: "560px" }}>
              <Image
                src="/Images/Bev-laptop.jpeg"
                alt="Beverley Harding sitting cross-legged working on her laptop"
                fill
                priority
                className="object-cover"
                style={{ objectPosition: "center 70%" }}
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
