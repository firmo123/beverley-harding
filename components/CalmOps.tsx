"use client";

import FadeIn from "./FadeIn";
import Annotation from "./Annotation";
import Asterisk from "./Asterisk";
import NumberedList from "./NumberedList";

const INCLUDED_FOUNDATIONS = [
  "Your business brain: one central source of truth, everything with a place, out of your head",
  "Team ownership, delegation + collaboration guidelines",
  "Client + offer delivery: mapped, systemised, automated",
  "Key workflows + recurring rhythms: defined, owned, documented",
];

const ONGOING = [
  "Weekly or bi-weekly calls",
  "Daily operations + light team coordination",
  "Project + launch management",
  "Monthly planning + reporting",
  "Quarterly planning + strategy",
  "Data tracking + monitoring",
  "Systems maintenance + evolution",
];

const PHASES = [
  {
    label: "Phase 1",
    subtitle: "Reset + Roadmap (month 1)",
    body: "Full picture first. A questionnaire and deep-dive call, then I\u2019m inside your business observing how everything really runs: where things run through you, what\u2019s held together by memory, where the strain is. From there, your 90-day roadmap, exactly what to fix, and in what order of business.",
  },
  {
    label: "Phase 2",
    subtitle: "Architect + Implement (months 2\u20133)",
    body: "Now we build what the audit surfaced: delivery systemised, work visible and owned, processes documented, so your standard stops depending on you checking everything. Built from inside the business, alongside your team. No building from a distance, or one size fits all templates.",
  },
  {
    label: "Phase 3",
    subtitle: "Embed + Evolve (month 4 onwards)",
    body: "Everything we\u2019ve built gets rolled out, refined with your team, and documented, so it\u2019s genuinely owned, not sitting in a folder. Then we plan the next 90 days: me running the day to day, the tabs in your brain finally closing, and you leading instead of holding.",
  },
];

const INVESTING_INTRO = {
  lead: "Not a project management tool and a folder of tutorials and documents",
  arrow: "the growth engine and a partner to drive it.",
};

const INVESTING_GRID = [
  {
    heading: "Hours, back on the work that grows the business.",
    body: "The checking, chasing and redoing goes to the systems, and to me. Your week goes to strategy, sales, and the work you\u2019re the best in your industry at.",
  },
  {
    heading: "Team performing.",
    body: "Same people, proper structure, and someone coordinating them day to day who isn\u2019t you.",
  },
  {
    heading: "Standards holding at scale.",
    body: "Client delivery mapped, owned and consistent, and someone watching it stay that way, so the reputation you\u2019ve built holds as you grow, without you personally catching everything.",
  },
  {
    heading: "A business primed for the growth that\u2019s already coming.",
    body: "Documented, systemised, and actively run, so the next opportunity, the bigger clienst, the launch in your drafts, finally gets a confident \u201Chell yes\u201D.",
  },
  {
    heading: "And someone shouldering it with you.",
    body: "A second brain in the business who holds you accountable to your vision, and tells you where things stand before you ask.",
  },
];

export default function CalmOps() {
  return (
    <section id="partnership">
      {/* P4: Forest — Partnership header + coloured cards */}
      <div className="bg-forest section-padding-lg">
        <div className="container-wide">
          {/* Centred heading */}
          <div className="text-center mb-12 md:mb-16">
            <FadeIn>
              <Annotation className="text-cream/50 mb-4">
                let&rsquo;s build
              </Annotation>
              <h2 className="display-forest text-cream mb-6">
                The Calm Ops{" "}
                <span className="font-accent italic font-normal" style={{ letterSpacing: "normal" }}>
                  Partnership
                </span>
              </h2>
              <p
                className="font-accent italic text-cream max-w-[760px] mx-auto"
                style={{ fontSize: "clamp(24px, 2vw + 4px, 28px)" }}
              >
                Strategic operations partnership,
                <br />
                designed around your business
              </p>
            </FadeIn>
          </div>

          {/* Centred intro text */}
          <div className="max-w-[760px] mx-auto text-center mb-16 md:mb-20">
            <FadeIn>
              <p className="text-cream/80 mb-4">
                For growing founder-led businesses with a proven offer, strong
                demand, but whose backend hasn&rsquo;t caught up yet: I bring the
                strategic oversight and hands-on implementation to get you out of
                the weeds, whether you&rsquo;re looking to step out of the day to
                day so you can ramp things up for scale, or step back from the
                business during a calmer season.
              </p>
            </FadeIn>

            <FadeIn delay={0.05}>
              <p className="italic text-lg text-cream/60">
                Coaches | Educators | Creators | Consultants | Community
                Builders &hellip;
              </p>
            </FadeIn>
          </div>

          {/* What's included */}
          <FadeIn>
            <h3 className="display-md text-cream mb-12 text-center">
              What&rsquo;s{" "}
              <span className="font-accent italic font-normal" style={{ letterSpacing: "normal" }}>Included</span>
            </h3>
          </FadeIn>

          {/* P5: Three colour cards — equal height, 40px padding, 28px headings */}
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {/* Card 1: Clay */}
            <FadeIn>
              <div className="bg-clay rounded-xl p-10 h-full">
                <Asterisk size={24} className="text-cream/40 mb-6" />
                <h4
                  className="font-display text-cream mb-3"
                  style={{ fontSize: "28px", fontWeight: 900 }}
                >
                  The Ops Reset{" "}
                  <span className="font-body text-sm font-medium text-cream/70">
                    (month 1)
                  </span>
                </h4>
                <p className="text-cream/90">
                  Full operational audit + prioritised 90-day roadmap
                </p>
              </div>
            </FadeIn>

            {/* Card 2: Butter */}
            <FadeIn delay={0.05}>
              <div className="bg-butter rounded-xl p-10 h-full">
                <Asterisk size={24} className="text-ink/30 mb-6" />
                <h4
                  className="font-display text-ink mb-3"
                  style={{ fontSize: "28px", fontWeight: 900 }}
                >
                  Your Operational Foundations{" "}
                  <span className="font-body text-sm font-medium text-ink/60">
                    (built months 2&ndash;3)
                  </span>
                </h4>
                <ul className="space-y-3">
                  {INCLUDED_FOUNDATIONS.map((item, i) => (
                    <li key={i} className="text-ink/80 pl-5 relative">
                      <span className="absolute left-0 top-[0.65em] w-1.5 h-1.5 bg-ink/30 rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>

            {/* Card 3: Lilac */}
            <FadeIn delay={0.1}>
              <div className="bg-lilac rounded-xl p-10 h-full">
                <Asterisk size={24} className="text-ink/30 mb-6" />
                <h4
                  className="font-display text-ink mb-3"
                  style={{ fontSize: "28px", fontWeight: 900 }}
                >
                  Ongoing partnership and management
                </h4>
                <ul className="space-y-3">
                  {ONGOING.map((item, i) => (
                    <li key={i} className="text-ink/80 pl-5 relative">
                      <span className="absolute left-0 top-[0.65em] w-1.5 h-1.5 bg-ink/30 rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>

      {/* Cream: Pricing, Phases, Investing, Note */}
      <div className="bg-cream section-padding">
        <div className="container-wide">
          {/* BUG FIX: Pricing — "From" restored, 24px gap, baseline-aligned */}
          <FadeIn>
            <div className="mb-20">
              <p className="eyebrow text-forest mb-6">Two tiers</p>
              <p
                className="flex items-baseline flex-wrap text-ink mb-1"
                style={{
                  fontWeight: 900,
                  lineHeight: 1.1,
                  letterSpacing: "-0.02em",
                }}
              >
                <span style={{ fontSize: "clamp(36px, 4vw, 56px)" }}>
                  From{" "}
                  <span className="line-through text-clay decoration-2">
                    &pound;2000
                  </span>
                </span>
                <span
                  className="ml-6"
                  style={{ fontSize: "clamp(48px, 6vw, 72px)" }}
                >
                  &pound;1600
                </span>
              </p>
              <p className="eyebrow text-clay mt-3 mb-4">Beta Price</p>
              <p className="text-ink/60">
                <span className="font-medium">per month</span> &middot; up to
                30 hours per month
              </p>
              <p className="text-ink/60">
                4 month minimum commitment after which it&rsquo;s a rolling
                contract
              </p>
            </div>
          </FadeIn>

          {/* P7: Phases — using shared NumberedList */}
          <FadeIn>
            <h3 className="display-md text-ink mb-10">
              Our first 4 months together
            </h3>
          </FadeIn>

          <div className="max-w-3xl mb-20">
            <NumberedList items={PHASES} />
          </div>

          {/* FIX 3: What you're actually investing in — 2-col grid */}
          <FadeIn>
            <h3 className="display-md text-ink mb-10">
              What you&rsquo;re actually investing in
            </h3>
          </FadeIn>

          {/* Intro line — full-measure at 720px */}
          <FadeIn delay={0.03}>
            <p className="max-w-[720px] text-ink/70 mb-12">
              <span className="line-through text-ink/40">
                {INVESTING_INTRO.lead}
              </span>{" "}
              <span className="italic text-forest">
                &rarr; {INVESTING_INTRO.arrow}
              </span>
            </p>
          </FadeIn>

          {/* 2-col grid matching ItLooksLike pattern */}
          <div className="grid md:grid-cols-2 gap-x-12 lg:gap-x-16 gap-y-0 mb-20">
            {INVESTING_GRID.map((item, i) => (
              <FadeIn key={i} delay={0.05 * i}>
                <article className="border-t border-ink/[0.15] pt-8 pb-12 md:pb-16">
                  <Asterisk size={20} className="text-clay mb-4" />
                  <h4 className="display-sm text-ink mb-5">
                    {item.heading}
                  </h4>
                  <p className="max-w-[54ch] text-ink/70">{item.body}</p>
                </article>
              </FadeIn>
            ))}
          </div>

          {/* A note on what this isn't — single column at 720px */}
          <FadeIn>
            <div className="max-w-[720px]">
              <h3 className="display-sm text-ink mb-6">
                A note on what this isn&rsquo;t
              </h3>
              <p className="text-ink/70">
                This isn&rsquo;t another pair of hands to do tasks, it&rsquo;s
                strategic support, coordination, implementation and management.
                It&rsquo;s not a one size fits all template - nothing gets built
                that your audit didn&rsquo;t call for. It isn&rsquo;t a folder
                of SOPs nobody ever looks and it isn&rsquo;t for everyone: you
                need a working business to build underneath, and if that&rsquo;s
                not you yet, I&rsquo;ll say so on the call.
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
