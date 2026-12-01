import React from "react";

interface WaveProps {
  fill: string;
  position?: "top" | "bottom";
  variant?: "convex" | "swave";
  className?: string;
}

export function WaveDivider({
  fill,
  position = "bottom",
  variant = "convex",
  className = "",
}: WaveProps) {
  if (variant === "swave") {
    return (
      <div
        className={`pointer-events-none absolute left-0 right-0 w-full overflow-hidden leading-none ${
          position === "top" ? "top-0" : "bottom-0"
        } ${className}`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className={`block w-full h-10 md:h-16 ${position === "top" ? "rotate-180" : ""}`}
        >
          <path
            d="M0,36 C360,72 1080,0 1440,36 L1440,72 L0,72 Z"
            fill={fill}
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`pointer-events-none absolute left-0 right-0 w-full overflow-hidden leading-none ${
        position === "top" ? "top-0" : "bottom-0"
      } ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 64"
        preserveAspectRatio="none"
        className={`block w-full h-8 md:h-14 ${position === "top" ? "rotate-180" : ""}`}
      >
        <path
          d="M0,64 Q720,0 1440,64 L1440,64 L0,64 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
