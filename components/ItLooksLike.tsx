"use client";

import FadeIn from "./FadeIn";

const OUTCOMES = [
  {
    heading: "A bird\u2019s-eye view of your business.",
    body: "No waking up in the night wondering, \u201CWait\u2026 did I send that contract?\u201D or wishing your team could read your mind. Everything has a place, everyone knows what\u2019s happening, and your over-functioning brain is no longer the system holding the business together.",
  },
  {
    heading: "Smooth, step-by-step workflows.",
    body: "Preparing to onboard a new client or brief your team shouldn\u2019t be yet another one of those jobs you keep putting off until you \u201Cget a moment.\u201D Together, we\u2019ll map the path of least resistance so the next step is always obvious and automatic for you and your team.",
  },
  {
    heading: "A team that works like a team.",
    body: [
      "Maybe you hired someone to take the weight off, but it turns out \u201Cmanaging\u201D is another time-sucking job in itself.",
      "Let\u2019s change that. Give people clarity over what they own, how they collaborate and what\u2019s expected of them, and suddenly everything clicks into place. Less \u201CWhere are you at with this?\u201D from you. More \u201CHey, here\u2019s an update\u201D from them.",
    ],
  },
  {
    heading: "A true partner in your business.",
    body: "\u201CIt all falls on my shoulders\u201D is a heavy load to carry, but it doesn\u2019t have to be. I\u2019ll keep you focused on the bigger vision, manage the day-to-day, and coordinate your team so you\u2019re no longer carrying the business alone, and finally have the space to lead it forward.",
  },
];

export default function ItLooksLike() {
  return (
    <section className="bg-cream section-padding">
      <div className="container-wide">
        <FadeIn>
          <p className="max-w-prose text-ink/80 mb-6">
            That&rsquo;s why it&rsquo;s time to build solid operational
            foundations that will let your business run without it all running
            through you.
          </p>
        </FadeIn>

        <FadeIn delay={0.05}>
          <h2 className="font-display display-lg text-ink mb-16 md:mb-20">
            It looks like:
          </h2>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-x-16 lg:gap-x-24 gap-y-16 md:gap-y-20 mb-20">
          {OUTCOMES.map((item, i) => (
            <FadeIn key={i} delay={0.05 * i}>
              <article>
                <h3 className="font-display display-sm text-ink mb-5">
                  {item.heading}
                </h3>
                {Array.isArray(item.body) ? (
                  item.body.map((p, j) => (
                    <p key={j} className="max-w-prose text-ink/80 mb-4 last:mb-0">
                      {p}
                    </p>
                  ))
                ) : (
                  <p className="max-w-prose text-ink/80">{item.body}</p>
                )}
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn>
          <div className="max-w-3xl">
            <p className="body-lg text-ink/80 mb-4">
              When these are in place, growth starts feeling easier instead of
              heavier, and the moves you&rsquo;ve been postponing stop waiting
              for capacity you don&rsquo;t have.
            </p>
            <p className="font-display italic text-lg text-mushroom">
              (And you get to enjoy the success you&rsquo;ve built. Isn&rsquo;t
              that the whole point?)
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
