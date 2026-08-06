"use client";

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
  return (
    <div className="max-w-3xl mb-8">
      {PHASES.map((phase, i) => (
        <FadeIn key={i} delay={0.05 * i}>
          <div
            className={`flex gap-6 md:gap-10 py-8 md:py-10 ${
              i < PHASES.length - 1 ? "border-b border-ink/[0.15]" : ""
            }`}
          >
            <span
              className="font-display text-clay shrink-0 leading-none tabular-nums"
              style={{ fontSize: "48px", fontWeight: 900 }}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="pt-2">
              <p className="eyebrow text-forest mb-2">
                {phase.label} &middot;{" "}
                <span className="normal-case tracking-normal font-accent italic text-sm text-ink/50">
                  {phase.title} ({phase.period})
                </span>
              </p>
              <p className="text-ink/70 max-w-[54ch]">{phase.body}</p>
            </div>
          </div>
        </FadeIn>
      ))}
    </div>
  );
}
