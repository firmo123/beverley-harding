"use client";

import FadeIn from "./FadeIn";

interface NumberedItem {
  body: string;
  label?: string;
  subtitle?: string;
}

interface NumberedListProps {
  items: NumberedItem[];
}

export default function NumberedList({ items }: NumberedListProps) {
  return (
    <div>
      {items.map((item, i) => (
        <FadeIn key={i} delay={0.05 * i}>
          <div
            className={`flex gap-6 md:gap-10 py-4 ${
              i < items.length - 1 ? "border-b border-ink/[0.15]" : ""
            }`}
          >
            <span
              className="font-display text-clay shrink-0 leading-none tabular-nums"
              style={{ fontSize: "48px", fontWeight: 900 }}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="pt-1">
              {item.label && (
                <p className="eyebrow text-forest mb-2">
                  {item.label}
                  {item.subtitle && (
                    <>
                      {" "}&middot;{" "}
                      <span className="normal-case tracking-normal italic text-sm text-ink/50">
                        {item.subtitle}
                      </span>
                    </>
                  )}
                </p>
              )}
              <p className="text-ink/70 max-w-[54ch]">{item.body}</p>
            </div>
          </div>
        </FadeIn>
      ))}
    </div>
  );
}
