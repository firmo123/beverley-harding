"use client";

import FadeIn from "./FadeIn";
import Annotation from "./Annotation";
import { useBooking } from "./BookingContext";

export default function FinalCTA() {
  const { open } = useBooking();

  return (
    <section className="bg-forest text-cream section-padding-lg">
      {/* P10: display-forest (64px), 128px padding, centred 760px */}
      <div className="max-w-[760px] mx-auto text-center">
        <FadeIn>
          <Annotation className="text-cream/50 mb-4">
            your next step
          </Annotation>
          <h2 className="display-forest text-cream mb-8">
            Ready to{" "}
            <span className="font-accent italic font-normal" style={{ letterSpacing: "normal" }}>lead</span> it
            instead of hold it?
          </h2>
        </FadeIn>

        <FadeIn delay={0.1}>
          <p className="text-cream/80 max-w-[54ch] mx-auto mb-10">
            It starts with an open conversation about where you&rsquo;re
            currently at, what&rsquo;s going on and what you&rsquo;re building
            towards. From there, we can figure out if an Ops Partnership could
            be the way to get you there.
          </p>
        </FadeIn>

        <FadeIn delay={0.15}>
          <button
            onClick={open}
            className="eyebrow bg-cream text-forest px-10 py-4 rounded-full hover:bg-cream/90 transition-colors duration-200"
          >
            Book a call &rarr;
          </button>
        </FadeIn>
      </div>
    </section>
  );
}
