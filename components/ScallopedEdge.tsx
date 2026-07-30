interface ScallopedEdgeProps {
  position: "top" | "bottom";
  fillColour: string;
  className?: string;
}

export default function ScallopedEdge({
  position,
  fillColour,
  className = "",
}: ScallopedEdgeProps) {
  const isTop = position === "top";

  return (
    <svg
      className={`block w-full ${className}`}
      viewBox="0 0 1200 24"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{
        height: "24px",
        transform: isTop ? "scaleY(-1)" : undefined,
      }}
    >
      <path
        d={`M0 24 ${Array.from({ length: 40 }, (_, i) => {
          const x1 = i * 30;
          const x2 = x1 + 15;
          const x3 = x1 + 30;
          return `C${x1} 24 ${x1 + 4} 0 ${x2} 0 C${x2 + 11} 0 ${x3} 24 ${x3} 24`;
        }).join(" ")} V24 H0 Z`}
        fill={fillColour}
      />
    </svg>
  );
}
