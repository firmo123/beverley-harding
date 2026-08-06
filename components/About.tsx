"use client";

import Image from "next/image";
import FadeIn from "./FadeIn";
import Annotation from "./Annotation";

export default function About() {
  return (
    <section id="about" className="bg-cream section-padding">
      <div className="container-wide">
        {/* R2: Editorial grid */}
        <div className="grid lg:grid-cols-[200px_1fr] gap-8 lg:gap-16">
          {/* R2: Sticky label */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <FadeIn>
              <p className="eyebrow text-forest">Your partner in growth</p>
            </FadeIn>
          </div>

          {/* R2: Content — photo + text layout */}
          <div>
            <div className="grid md:grid-cols-[minmax(0,440px)_1fr] gap-10 lg:gap-12 items-start">
              {/* Photo column: sticky on desktop */}
              <FadeIn>
                <div className="md:sticky md:top-[120px] md:self-start">
                  <div className="aspect-[4/5] w-full max-w-[440px] rounded-xl overflow-hidden relative">
                    <Image
                      src="/Images/Bev-portrait.jpeg"
                      alt="Beverley Harding smiling portrait"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 440px"
                    />
                  </div>
                </div>
              </FadeIn>

              {/* Text column: widened to 640px */}
              <div className="max-w-[640px]">
                <FadeIn>
                  <h2 className="display-lg text-ink mb-8">
                    Hi, I&rsquo;m{" "}
                    <span className="font-accent italic font-normal" style={{ letterSpacing: "normal" }}>
                      Beverley.
                    </span>
                  </h2>
                </FadeIn>

                <FadeIn delay={0.05}>
                  <p className="text-ink/70 mb-5">
                    I build calm operations for founders who&rsquo;d rather lead
                    than hold it all.
                  </p>
                </FadeIn>

                <FadeIn delay={0.1}>
                  <p className="text-ink/70 mb-5">
                    Let&rsquo;s be honest: running a business is not for the
                    faint of heart. I&rsquo;ve watched too many brilliant
                    founders, outwardly killing it, quietly overwhelmed by the
                    operational side, too deep in the day to day to untangle it
                    themselves. I&rsquo;ve heard &ldquo;I just can&rsquo;t find
                    good people&rdquo; more times than I can count, and watched
                    founders invest in systems they couldn&rsquo;t manage or
                    quickly outgrew. The thing is, it&rsquo;s rarely the people
                    or the tools. It&rsquo;s almost always the missing structure
                    underneath them.
                  </p>
                </FadeIn>

                <FadeIn delay={0.15}>
                  <p className="text-ink/70 mb-5">
                    That&rsquo;s the problem I solve. Five years in market
                    research taught me to find the cause before touching the
                    symptom, and three years as a Tech VA on the other side of
                    the handover showed me first-hand how even great support gets
                    set up to fail without structure underneath it. So I build
                    the structure I wish I&rsquo;d had, and I&rsquo;m obsessed
                    with simplicity, so it&rsquo;ll never be clever but too
                    complicated to manage.
                  </p>
                </FadeIn>

                <FadeIn delay={0.2}>
                  <p className="text-ink/70 mb-5">
                    I&rsquo;m in business because I&rsquo;m in the business of
                    having a good time, seriously. Busy seasons should be
                    seasons, and I believe your business should support your
                    life. That&rsquo;s the whole point of having your operations
                    in check.
                  </p>
                </FadeIn>

                <FadeIn delay={0.25}>
                  <div className="mt-8">
                    <Annotation withUnderline>yes, really</Annotation>
                    <p className="italic text-lg text-ink/50 mt-2">
                      (FYI: I was the kid who tidied her friends&rsquo; bedrooms
                      for fun. Rest assured, that energy is coming for your
                      operations too.)
                    </p>
                  </div>
                </FadeIn>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
