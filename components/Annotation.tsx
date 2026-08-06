"use client";

import { motion, useReducedMotion, useInView } from "framer-motion";
import { useRef } from "react";
import { useStaticMode } from "./StaticModeContext";

interface AnnotationProps {
  children: string;
  className?: string;
  withUnderline?: boolean;
}

export default function Annotation({
  children,
  className = "",
  withUnderline = false,
}: AnnotationProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const prefersReducedMotion = useReducedMotion();
  const isStatic = useStaticMode();

  return (
    <span
      ref={ref}
      className={`inline-block italic text-sm md:text-base text-clay ${className}`}
    >
      {children}
      {withUnderline && (
        <svg
          className="block w-full mt-0.5 text-clay"
          viewBox="0 0 120 8"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          preserveAspectRatio="none"
          style={{ height: "6px" }}
        >
          <motion.path
            d="M2 5.5C12 3 22 6 32 4.5C42 3 52 5.5 62 4C72 2.5 82 5.5 92 4C102 2.5 112 5 118 3.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            initial={isStatic ? { pathLength: 1 } : { pathLength: 0 }}
            animate={
              isStatic || prefersReducedMotion
                ? { pathLength: 1 }
                : isInView
                  ? { pathLength: 1 }
                  : { pathLength: 0 }
            }
            transition={isStatic ? { duration: 0 } : { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          />
        </svg>
      )}
    </span>
  );
}
