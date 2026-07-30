"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import FadeIn from "./FadeIn";

const PHASES = [
  {
    label: "Phase 1",
    title: "Reset + Roadmap",
    period: "month 1",
    body: "Full picture first. A questionnaire and deep-dive call, then I\u2019m inside your business observing how everything really runs: where things run through you, what\u2019s held together by memory, where the strain is. From there, your 90-day roadmap, exactly what to fix, and in what order of business.",
  },
  {
    label: "Phase 2",
    title: "Architect + Implement",
    period: "months 2\u20133",
    body: "Now we build what the audit surfaced: delivery systemised, work visible and owned, processes documented, so your standard stops depending on you checking everything. Built from inside the business, alongside your team. No building from a distance, or one size fits all templates.",
  },
  {
    label: "Phase 3",
    title: "Embed + Evolve",
    period: "month 4 onwards",
    body: "Everything we\u2019ve built gets rolled out, refined with your team, and documented, so it\u2019s genuinely owned, not sitting in a folder. Then we plan the next 90 days: me running the day to day, the tabs in your brain finally closing, and you leading instead of holding.",
  },
];

export default function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.6"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={containerRef} className="relative max-w-3xl mb-8">
      {/* Vertical progress line */}
      <div className="absolute left-3 md:left-4 top-2 bottom-2 w-[2px] bg-burgundy/10">
        {!prefersReducedMotion && (
          <motion.div
            className="w-full bg-burgundy/50 origin-top"
            style={{ height: lineHeight }}
          />
        )}
      </div>

      <div className="space-y-14 md:space-y-16">
        {PHASES.map((phase, i) => (
          <FadeIn key={i} delay={0.05 * i}>
            <div className="pl-10 md:pl-14 relative">
              {/* Dot on timeline */}
              <span className="absolute left-1.5 md:left-2 top-2 w-[10px] h-[10px] bg-burgundy rounded-full" />

              <p className="eyebrow text-burgundy mb-2">
                {phase.label} &middot;{" "}
                <span className="normal-case tracking-normal font-display italic text-sm text-mushroom">
                  {phase.title} ({phase.period})
                </span>
              </p>
              <p className="text-ink/80 max-w-prose">{phase.body}</p>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
