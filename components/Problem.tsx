"use client";

import FadeIn from "./FadeIn";
import Annotation from "./Annotation";

const PAIN_POINTS = [
  "Multiplying your team multiplied your time: fielding questions and redoing things because there\u2019s no central source of truth or documented standard to follow",
  "You\u2019re constantly chasing for updates and pushing work that\u2019s stalled, because there\u2019s little visibility or clearly defined ownership",
  "You\u2019re increasingly micromanaging every detail as operations start to strain and things slip with key details scattered between your head, random messages and docs",
  "You feel guilty as opportunities and big moves sit on the backburner because decisions are capped by your current capacity",
  "You never really clock off because when you stop your entire business stops",
];

export default function Problem() {
  return (
    <section id="approach" className="section-padding">
      <div className="container-wide">
        <div className="max-w-4xl">
          <FadeIn>
            <h2 className="font-display display-lg text-ink mb-8">
              Sustainable businesses are built on structure and systems not
              stamina, which one is yours running on?
            </h2>
          </FadeIn>

          <FadeIn delay={0.05}>
            <p className="max-w-prose text-ink/80 mb-6">
              Being scrappy, resourceful, figuring it out and doing it all
              yourself, got you this far, and it worked - you&rsquo;re the name
              people recommend, offers are selling, revenue is up, and dream
              clients and opportunities are seeking you out.
            </p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <Annotation className="mb-2" withUnderline>
              sound familiar?
            </Annotation>
            <p className="max-w-prose text-ink/80 mb-14">
              It&rsquo;s also the most stretched you&rsquo;ve ever been because:
            </p>
          </FadeIn>
        </div>

        <div className="max-w-4xl space-y-10 md:space-y-12 mb-20">
          {PAIN_POINTS.map((point, i) => (
            <FadeIn key={i} delay={0.05 * i}>
              <div className="flex gap-6 md:gap-10">
                <span className="font-display text-3xl md:text-4xl lg:text-5xl text-burgundy/40 shrink-0 leading-none pt-1 tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="max-w-prose text-ink/80 pt-2">{point}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn>
          <blockquote className="max-w-3xl">
            <p className="font-display italic display-md text-burgundy leading-snug">
              Congratulations you&rsquo;ve reached a turning point because your
              business has outgrown what you can personally hold.
            </p>
          </blockquote>
        </FadeIn>
      </div>
    </section>
  );
}
