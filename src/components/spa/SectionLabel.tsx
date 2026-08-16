"use client";

import { motion } from "framer-motion";

type SectionLabelProps = {
  /** Two-digit section index, e.g. "01" */
  index?: string;
  /** Small uppercase label, e.g. "Our Philosophy" */
  label: string;
  /** Optional Tagalog translation shown in italic */
  tagalog?: string;
  /** Visual alignment */
  align?: "left" | "center";
  /** Light variant for dark backgrounds */
  light?: boolean;
  className?: string;
};

/**
 * Editorial section label — small uppercase tracked text with a section
 * number ("01 / Our Philosophy") and an optional Tagalog translation.
 * Replaces the basic eyebrow label for stronger editorial rhythm.
 */
export function SectionLabel({
  index,
  label,
  tagalog,
  align = "left",
  light = false,
  className = "",
}: SectionLabelProps) {
  const isCenter = align === "center";
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6 }}
      className={`flex items-center gap-3 ${
        isCenter ? "justify-center" : ""
      } ${className}`}
    >
      {index && (
        <span
          className={`font-serif text-sm tracking-wider ${
            light ? "text-cream/50" : "text-terracotta/60"
          }`}
          aria-hidden="true"
        >
          {index}
        </span>
      )}
      {index && (
        <span
          className={`h-px w-8 ${light ? "bg-cream/30" : "bg-terracotta/40"}`}
          aria-hidden="true"
        />
      )}
      <span
        className={`text-xs tracking-[0.2em] uppercase font-semibold ${
          light ? "text-cream/90" : "text-terracotta-deep"
        }`}
        style={light ? undefined : { color: "var(--terracotta-deep, #8a4327)" }}
      >
        {label}
      </span>
      {tagalog && (
        <span
          className={`font-serif italic text-sm ${
            light ? "text-cream/60" : "text-muted-foreground"
          }`}
        >
          {tagalog}
        </span>
      )}
    </motion.div>
  );
}
