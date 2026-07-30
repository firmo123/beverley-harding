"use client";

import FadeIn from "./FadeIn";
import { useBooking } from "./BookingContext";

export default function Intensive() {
  const { open } = useBooking();

  return (
    <section id="intensive" className="bg-cream section-padding">
      <div className="container-wide max-w-3xl">
        <FadeIn>
          <p className="font-display italic text-lg text-mushroom mb-4">
            Not sure if you&rsquo;re ready for the full partnership?
          </p>
        </FadeIn>

        <FadeIn delay={0.05}>
          <h2 className="font-display display-md text-ink mb-8">
            Start with a Delivery Intensive &ndash; &pound;600
          </h2>
        </FadeIn>

        <FadeIn delay={0.1}>
          <p className="max-w-prose text-ink/80 mb-6">
            A focused deep-dive into your core offer: how clients move through
            it, from the moment they say yes to the moment they leave, and every
            handover in between. A pre-call questionnaire, a 60-minute
            deep-dive call, and you walk away with your pathway mapped, the gaps
            and bottlenecks identified, and prioritised recommendations for what
            to fix first.
          </p>
        </FadeIn>

        <FadeIn delay={0.15}>
          <p className="max-w-prose text-ink/80 mb-10">
            A useful standalone snapshot. And if we go on to work together within
            60 days, the full &pound;600 comes off your first month.
          </p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <button
            onClick={open}
            className="inline-block font-body text-sm tracking-[0.15em] uppercase bg-burgundy text-cream px-8 py-3.5 hover:bg-burgundy-light transition-colors duration-200"
          >
            Book an intensive
          </button>
        </FadeIn>
      </div>
    </section>
  );
}
