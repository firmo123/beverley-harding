"use client";

import FadeIn from "./FadeIn";
import Annotation from "./Annotation";

export default function About() {
  return (
    <section id="about" className="bg-[#F2EDE4] section-padding">
      <div className="container-wide">
        <FadeIn>
          <p className="eyebrow text-burgundy mb-6">Your partner in growth</p>
        </FadeIn>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Brand photo placeholder — replace with Beverley's portrait */}
          <FadeIn>
            <div
              className="aspect-[4/5] bg-[#C8C0B4] w-full max-w-md lg:max-w-none"
              role="img"
              aria-label="Beverley Harding portrait"
            >
              {/* About photo goes here */}
            </div>
          </FadeIn>

          <div>
            <FadeIn>
              <h2 className="font-display display-lg text-ink mb-8">
                Hi, I&rsquo;m Beverley.
              </h2>
            </FadeIn>

            <FadeIn delay={0.05}>
              <p className="max-w-prose text-ink/80 mb-5">
                I build calm operations for founders who&rsquo;d rather lead
                than hold it all.
              </p>
            </FadeIn>

            <FadeIn delay={0.1}>
              <p className="max-w-prose text-ink/80 mb-5">
                Let&rsquo;s be honest: running a business is not for the faint
                of heart. I&rsquo;ve watched too many brilliant founders,
                outwardly killing it, quietly overwhelmed by the operational
                side, too deep in the day to day to untangle it themselves.
                I&rsquo;ve heard &ldquo;I just can&rsquo;t find good
                people&rdquo; more times than I can count, and watched founders
                invest in systems they couldn&rsquo;t manage or quickly outgrew.
                The thing is, it&rsquo;s rarely the people or the tools.
                It&rsquo;s almost always the missing structure underneath them.
              </p>
            </FadeIn>

            <FadeIn delay={0.15}>
              <p className="max-w-prose text-ink/80 mb-5">
                That&rsquo;s the problem I solve. Five years in market research
                taught me to find the cause before touching the symptom, and
                three years as a Tech VA on the other side of the handover showed
                me first-hand how even great support gets set up to fail without
                structure underneath it. So I build the structure I wish I&rsquo;d
                had, and I&rsquo;m obsessed with simplicity, so it&rsquo;ll
                never be clever but too complicated to manage.
              </p>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="max-w-prose text-ink/80 mb-5">
                I&rsquo;m in business because I&rsquo;m in the business of
                having a good time, seriously. Busy seasons should be seasons,
                and I believe your business should support your life.
                That&rsquo;s the whole point of having your operations in check.
              </p>
            </FadeIn>

            <FadeIn delay={0.25}>
              <div className="mt-8">
                <Annotation withUnderline>yes, really</Annotation>
                <p className="font-display italic text-lg text-ink/70 mt-2 max-w-prose">
                  (FYI: I was the kid who tidied her friends&rsquo; bedrooms for
                  fun. Rest assured, that energy is coming for your operations
                  too.)
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
