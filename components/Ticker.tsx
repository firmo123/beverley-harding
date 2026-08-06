"use client";

import { Fragment } from "react";
import Asterisk from "./Asterisk";
import { useStaticMode } from "./StaticModeContext";

const PROOF_POINTS = [
  "8+ years managing projects & solving problems",
  "30+ founders supported since 2023",
  "CPD Accredited Online Operations Manager",
];

export default function Ticker() {
  const items = PROOF_POINTS;
  const isStatic = useStaticMode();

  return (
    <section className="bg-forest overflow-hidden py-4 md:py-5">
      <div
        className={`ticker-track flex items-center whitespace-nowrap${isStatic ? " ticker-paused" : ""}`}
      >
        {/* Two identical copies for seamless loop */}
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="flex items-center shrink-0"
            aria-hidden={copy === 1 ? "true" : undefined}
          >
            {items.map((point, i) => (
              <Fragment key={i}>
                <Asterisk size={16} className="text-cream mx-6 md:mx-10" />
                <span className="eyebrow text-cream whitespace-nowrap">
                  {point}
                </span>
              </Fragment>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
