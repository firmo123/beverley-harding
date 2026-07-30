"use client";

import FadeIn from "./FadeIn";
import Annotation from "./Annotation";
import { useBooking } from "./BookingContext";

export default function FinalCTA() {
  const { open } = useBooking();

  return (
    <section className="bg-burgundy text-cream section-padding">
      <div className="container-wide max-w-3xl text-center">
        <FadeIn>
          <Annotation className="text-cream/50 mb-4">
            your next step
          </Annotation>
          <h2 className="font-display display-lg text-cream mb-8">
            Ready to lead it instead of hold it?
          </h2>
        </FadeIn>

        <FadeIn delay={0.1}>
          <p className="text-cream/80 max-w-prose mx-auto mb-10">
            It starts with an open conversation about where you&rsquo;re
            currently at, what&rsquo;s going on and what you&rsquo;re building
            towards. From there, we can figure out if an Ops Partnership could
            be the way to get you there.
          </p>
        </FadeIn>

        <FadeIn delay={0.15}>
          <button
            onClick={open}
            className="inline-block font-body text-sm tracking-[0.15em] uppercase bg-cream text-burgundy px-10 py-4 hover:bg-cream/90 transition-colors duration-200"
          >
            Book a call &rarr;
          </button>
        </FadeIn>
      </div>
    </section>
  );
}
