"use client";

import FadeIn from "./FadeIn";
import Annotation from "./Annotation";
import Asterisk from "./Asterisk";
import NumberedList from "./NumberedList";

const PAIN_POINTS = [
  {
    body: "Multiplying your team multiplied your time: fielding questions and redoing things because there\u2019s no central source of truth or documented standard to follow",
  },
  {
    body: "You\u2019re constantly chasing for updates and pushing work that\u2019s stalled, because there\u2019s little visibility or clearly defined ownership",
  },
  {
    body: "You\u2019re increasingly micromanaging every detail as operations start to strain and things slip with key details scattered between your head, random messages and docs",
  },
  {
    body: "You feel guilty as opportunities and big moves sit on the backburner because decisions are capped by your current capacity",
  },
  {
    body: "You never really clock off because when you stop your entire business stops",
  },
];

export default function Problem() {
  return (
    <section id="approach">
      {/* Main content on cream — R2 editorial grid */}
      <div className="bg-cream section-padding">
        <div className="container-wide">
          <div className="grid lg:grid-cols-[200px_1fr] gap-8 lg:gap-16">
            {/* R2: Sticky label */}
            <div className="lg:sticky lg:top-24 lg:self-start">
              <FadeIn>
                <Annotation withUnderline>the problem</Annotation>
              </FadeIn>
            </div>

            {/* R2: Content */}
            <div className="max-w-[720px]">
              <FadeIn>
                <h2 className="display-lg text-ink mb-10">
                  Sustainable businesses are built on structure and systems not{" "}
                  <span className="font-accent italic font-normal" style={{ letterSpacing: "normal" }}>
                    stamina
                  </span>
                  , which one is yours running on?
                </h2>
              </FadeIn>

              <FadeIn delay={0.05}>
                <p className="max-w-[54ch] text-ink/70 mb-6">
                  Being scrappy, resourceful, figuring it out and doing it all
                  yourself, got you this far, and it worked - you&rsquo;re the
                  name people recommend, offers are selling, revenue is up, and
                  dream clients and opportunities are seeking you out.
                </p>
              </FadeIn>

              <FadeIn delay={0.1}>
                <Annotation className="mb-2" withUnderline>
                  sound familiar?
                </Annotation>
                <p className="max-w-[54ch] text-ink/70 mb-10">
                  It&rsquo;s also the most stretched you&rsquo;ve ever been
                  because:
                </p>
              </FadeIn>

              <NumberedList items={PAIN_POINTS} />
            </div>
          </div>
        </div>
      </div>

      {/* P3: Pull quote — full-bleed Butter block, centred 760px */}
      <div className="bg-butter section-padding">
        <div className="max-w-[760px] mx-auto text-center">
          <FadeIn>
            <Asterisk size={28} className="text-ink mx-auto mb-8" />
            <blockquote>
              <p
                className="font-accent italic text-ink"
                style={{
                  fontSize: "clamp(26px, 3vw + 4px, 36px)",
                  lineHeight: 1.3,
                }}
              >
                Congratulations you&rsquo;ve reached a turning point because
                your business has outgrown what you can personally hold.
              </p>
            </blockquote>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
