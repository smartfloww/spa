"use client";

import { motion } from "framer-motion";

type WaveDividerProps = {
  variant?: "wave" | "curve" | "peaks" | "valley";
  flip?: boolean;
  className?: string;
  color?: "cream" | "terracotta" | "charcoal" | "secondary" | "transparent";
  height?: number;
};

const COLOR_MAP: Record<NonNullable<WaveDividerProps["color"]>, string> = {
  cream: "#faf7f2",
  terracotta: "#b85c38",
  charcoal: "#1a1714",
  secondary: "#f3ede4",
  transparent: "transparent",
};

/**
 * Decorative SVG section divider — replaces the simple `SectionDivider`
 * line+diamond with an elegant editorial curve. Used between major sections
 * on home / about / packages for a more luxurious rhythm.
 */
export function WaveDivider({
  variant = "wave",
  flip = false,
  className = "",
  color = "cream",
  height = 60,
}: WaveDividerProps) {
  const fill = COLOR_MAP[color];

  // Each path is a 1440x100 viewBox. preserveAspectRatio="none" lets it stretch.
  const paths: Record<NonNullable<WaveDividerProps["variant"]>, string> = {
    wave:
      "M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,100 L0,100 Z",
    curve:
      "M0,60 C360,20 1080,20 1440,60 L1440,100 L0,100 Z",
    peaks:
      "M0,50 L180,20 L360,50 L540,15 L720,50 L900,20 L1080,50 L1260,15 L1440,50 L1440,100 L0,100 Z",
    valley:
      "M0,20 C360,80 1080,80 1440,20 L1440,100 L0,100 Z",
  };

  return (
    <div
      className={`relative w-full overflow-hidden ${flip ? "rotate-180" : ""} ${className}`}
      style={{ height: `${height}px`, lineHeight: 0 }}
      aria-hidden="true"
    >
      <motion.svg
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-20px" }}
        transition={{ duration: 0.8 }}
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
      >
        <path d={paths[variant]} fill={fill} />
      </motion.svg>
    </div>
  );
}
