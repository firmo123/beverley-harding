"use client";

import FadeIn from "./FadeIn";

const FACTS = [
  "8+ years managing projects & solving problems",
  "30+ founders supported since 2023",
  "CPD Accredited Online Operations Manager",
];

export default function Credibility() {
  return (
    <section className="bg-burgundy text-cream section-padding-sm">
      <div className="container-wide">
        <FadeIn>
          <p className="eyebrow text-cream/60 text-center mb-10">
            You&rsquo;re in good hands
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-16 lg:gap-24">
            {FACTS.map((fact, i) => (
              <p
                key={i}
                className="font-display text-lg md:text-xl text-center text-cream/90 max-w-[22ch]"
              >
                {fact}
              </p>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
