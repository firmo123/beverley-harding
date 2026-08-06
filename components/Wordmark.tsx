"use client";

import { useRef, useState, useEffect } from "react";

interface WordmarkProps {
  className?: string;
  textColor?: string;
}

export default function Wordmark({
  className = "",
  textColor = "text-ink",
}: WordmarkProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  const [fontSize, setFontSize] = useState(0);

  useEffect(() => {
    function calculate() {
      if (!containerRef.current || !measureRef.current) return;
      const containerWidth = containerRef.current.clientWidth;
      const textWidth = measureRef.current.offsetWidth;
      if (textWidth > 0) {
        setFontSize((containerWidth / textWidth) * 100);
      }
    }

    calculate();

    const observer = new ResizeObserver(calculate);
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      {/* Hidden measurement span at 100px */}
      <span
        ref={measureRef}
        className="font-display font-black uppercase leading-none whitespace-nowrap absolute top-0 left-0 invisible pointer-events-none"
        style={{ fontSize: "100px", letterSpacing: "-0.03em" }}
        aria-hidden="true"
      >
        Beverley Harding
      </span>
      {/* Visible wordmark */}
      <span
        className={`font-display font-black uppercase leading-none block whitespace-nowrap transition-opacity duration-150 ${textColor} ${
          fontSize > 0 ? "opacity-100" : "opacity-0"
        }`}
        style={{
          fontSize: fontSize > 0 ? `${fontSize}px` : "10px",
          letterSpacing: "-0.03em",
        }}
      >
        Beverley Harding
      </span>
    </div>
  );
}
