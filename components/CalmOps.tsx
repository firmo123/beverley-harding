"use client";

import FadeIn from "./FadeIn";
import Annotation from "./Annotation";
import ScallopedEdge from "./ScallopedEdge";
import Timeline from "./Timeline";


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

const INVESTING_IN = [
  {
    lead: "Not a project management tool and a folder of tutorials and documents",
    arrow: "the growth engine and a partner to drive it.",
  },
  {
    text: "Hours, back on the work that grows the business. The checking, chasing and redoing goes to the systems, and to me. Your week goes to strategy, sales, and the work you\u2019re the best in your industry at.",
  },
  {
    text: "Team performing. Same people, proper structure, and someone coordinating them day to day who isn\u2019t you.",
  },
  {
    text: "Standards holding at scale. Client delivery mapped, owned and consistent, and someone watching it stay that way, so the reputation you\u2019ve built holds as you grow, without you personally catching everything.",
  },
  {
    text: "A business primed for the growth that\u2019s already coming. Documented, systemised, and actively run, so the next opportunity, the bigger clienst, the launch in your drafts, finally gets a confident \u201Chell yes\u201D.",
  },
  {
    text: "And someone shouldering it with you. A second brain in the business who holds you accountable to your vision, and tells you where things stand before you ask.",
  },
];

export default function CalmOps() {
  return (
    <section id="partnership" className="bg-burgundy">
      <div className="section-padding pb-0">
        <div className="container-wide text-center mb-16">
          <FadeIn>
            <Annotation className="text-cream/50 mb-4">
              let&rsquo;s build
            </Annotation>
            <h2 className="font-display display-lg text-cream mb-6">
              The Calm Ops Partnership
            </h2>
            <p className="font-display italic display-sm text-cream/80 max-w-2xl mx-auto">
              Strategic operations partnership,
              <br />
              designed around your business
            </p>
          </FadeIn>
        </div>
      </div>

      {/* Scalloped cream panel */}
      <div className="relative">
        <ScallopedEdge position="top" fillColour="#F7F2E9" />

        <div className="bg-cream text-ink px-6 md:px-12 lg:px-20 py-16 md:py-24">
          <div className="container-wide">
            {/* Intro */}
            <FadeIn>
              <p className="max-w-prose text-ink/80 mb-6">
                For growing founder-led businesses with a proven offer, strong
                demand, but whose backend hasn&rsquo;t caught up yet: I bring
                the strategic oversight and hands-on implementation to get you
                out of the weeds, whether you&rsquo;re looking to step out of
                the day to day so you can ramp things up for scale, or step back
                from the business during a calmer season.
              </p>
            </FadeIn>

            <FadeIn delay={0.05}>
              <p className="font-display italic text-lg text-mushroom mb-16">
                Coaches | Educators | Creators | Consultants | Community Builders
                &hellip;
              </p>
            </FadeIn>

            {/* What's Included */}
            <FadeIn>
              <h3 className="font-display display-md text-ink mb-12">
                What&rsquo;s Included
              </h3>
            </FadeIn>

            <div className="grid md:grid-cols-3 gap-12 md:gap-16 mb-20">
              <FadeIn>
                <div>
                  <h4 className="font-display text-xl mb-2">
                    The Ops Reset{" "}
                    <span className="text-mushroom font-body text-sm">
                      (month 1)
                    </span>
                  </h4>
                  <p className="text-ink/80">
                    Full operational audit + prioritised 90-day roadmap
                  </p>
                </div>
              </FadeIn>

              <FadeIn delay={0.05}>
                <div>
                  <h4 className="font-display text-xl mb-2">
                    Your Operational Foundations{" "}
                    <span className="text-mushroom font-body text-sm">
                      (built months 2&ndash;3)
                    </span>
                  </h4>
                  <ul className="space-y-3">
                    {INCLUDED_FOUNDATIONS.map((item, i) => (
                      <li key={i} className="text-ink/80 pl-5 relative">
                        <span className="absolute left-0 top-[0.7em] w-1.5 h-1.5 bg-burgundy/40 rounded-full" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>

              <FadeIn delay={0.1}>
                <div>
                  <h4 className="font-display text-xl mb-2">
                    Ongoing partnership and management
                  </h4>
                  <ul className="space-y-3">
                    {ONGOING.map((item, i) => (
                      <li key={i} className="text-ink/80 pl-5 relative">
                        <span className="absolute left-0 top-[0.7em] w-1.5 h-1.5 bg-burgundy/40 rounded-full" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            </div>

            {/* Pricing */}
            <FadeIn>
              <div className="mb-20">
                <p className="eyebrow text-burgundy mb-6">Two tiers</p>
                <p className="display-md font-display text-ink mb-3">
                  From{" "}
                  <span className="line-through text-ink/40 decoration-2">
                    &pound;2000
                  </span>{" "}
                  <span className="text-burgundy">&pound;1600</span>{" "}
                  <span className="font-display italic text-burgundy/70 text-xl md:text-2xl">
                    (Beta Price)
                  </span>{" "}
                  <span className="font-body text-ink/60 text-base">
                    per month
                  </span>
                </p>
                <p className="text-ink/70">
                  up to 30 hours per month
                </p>
                <p className="text-ink/70">
                  4 month minimum commitment after which it&rsquo;s a rolling
                  contract
                </p>
              </div>
            </FadeIn>

            {/* Timeline */}
            <FadeIn>
              <h3 className="font-display display-md text-ink mb-12">
                Our first 4 months together
              </h3>
            </FadeIn>

            <Timeline />

            {/* What you're actually investing in */}
            <FadeIn>
              <h3 className="font-display display-md text-ink mb-10 mt-20">
                What you&rsquo;re actually investing in
              </h3>
            </FadeIn>

            <div className="max-w-3xl space-y-6 mb-20">
              {INVESTING_IN.map((item, i) => (
                <FadeIn key={i} delay={0.03 * i}>
                  {"lead" in item ? (
                    <p className="text-ink/80">
                      <span className="line-through text-ink/40">
                        {item.lead}
                      </span>{" "}
                      <span className="font-display italic text-burgundy">
                        &rarr; {item.arrow}
                      </span>
                    </p>
                  ) : (
                    <p className="text-ink/80">{item.text}</p>
                  )}
                </FadeIn>
              ))}
            </div>

            {/* A note on what this isn't */}
            <FadeIn>
              <div className="max-w-3xl">
                <h3 className="font-display display-sm text-ink mb-6">
                  A note on what this isn&rsquo;t
                </h3>
                <p className="text-ink/80">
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

        <ScallopedEdge position="bottom" fillColour="#F7F2E9" />
      </div>

      {/* Remaining burgundy space after scalloped panel */}
      <div className="h-16 md:h-24" />
    </section>
  );
}
