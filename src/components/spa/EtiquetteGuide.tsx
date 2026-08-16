"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Clock,
  Shirt,
  Hand,
  Coffee,
  X,
  BookOpen,
  ChevronRight,
} from "lucide-react";
import { ETIQUETTE_GUIDE } from "@/lib/spa-data";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Clock,
  Shirt,
  Hand,
  Coffee,
};

/**
 * Etiquette & Preparation Guide — a modal accessible from the booking page.
 *
 * Educates first-time guests on what to expect before, during, and after their
 * spa visit. This addresses a real barrier for first-time spa guests in the PH
 * market (concerns about attire, arrival time, etc.).
 */
export function EtiquetteGuide() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(
    ETIQUETTE_GUIDE[0].id
  );

  const section =
    ETIQUETTE_GUIDE.find((s) => s.id === activeSection) ?? ETIQUETTE_GUIDE[0];

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 text-xs tracking-wider uppercase text-terracotta-deep hover:text-terracotta transition-colors border-b border-terracotta/40 hover:border-terracotta pb-0.5 min-h-[36px]"
        style={{ color: "var(--terracotta-deep, #8a4327)" }}
      >
        <BookOpen className="w-3.5 h-3.5" />
        First time? Read our etiquette guide
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-warm-charcoal/70 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="etiquette-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-background w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl border border-border"
            >
              {/* Header */}
              <div className="px-6 py-5 border-b border-border bg-cream/30 flex items-center justify-between">
                <div>
                  <p
                    className="text-[10px] tracking-[0.2em] uppercase font-semibold mb-1"
                    style={{ color: "var(--terracotta-deep, #8a4327)" }}
                  >
                    First Time at ANILA
                  </p>
                  <h2
                    id="etiquette-title"
                    className="font-serif text-2xl sm:text-3xl text-warm-charcoal"
                  >
                    Your visit, explained.
                  </h2>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close etiquette guide"
                  className="w-10 h-10 flex items-center justify-center text-muted-foreground hover:text-terracotta hover:bg-terracotta/10 transition-colors shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Body: section nav + content */}
              <div className="flex-1 overflow-hidden flex flex-col md:flex-row">
                {/* Section nav (vertical on desktop, horizontal scroll on mobile) */}
                <nav
                  className="md:w-52 shrink-0 border-b md:border-b-0 md:border-r border-border bg-cream/20 overflow-x-auto md:overflow-x-visible scrollbar-hide"
                  aria-label="Etiquette guide sections"
                >
                  <ul className="flex md:flex-col p-2 gap-1 min-w-max md:min-w-0">
                    {ETIQUETTE_GUIDE.map((s) => {
                      const Icon = ICONS[s.icon] ?? BookOpen;
                      const isActive = activeSection === s.id;
                      return (
                        <li key={s.id}>
                          <button
                            onClick={() => setActiveSection(s.id)}
                            className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm transition-colors min-h-[44px] ${
                              isActive
                                ? "bg-terracotta text-white"
                                : "text-warm-charcoal hover:bg-cream/60"
                            }`}
                          >
                            <Icon className="w-4 h-4 shrink-0" />
                            <span className="font-medium whitespace-nowrap md:whitespace-normal">
                              {s.title}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </nav>

                {/* Section content */}
                <div className="flex-1 overflow-y-auto anila-scroll p-6 sm:p-8">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={section.id}
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{ duration: 0.25 }}
                    >
                      <h3 className="font-serif text-xl sm:text-2xl text-warm-charcoal mb-1">
                        {section.title}
                      </h3>
                      <div className="w-10 h-px bg-terracotta mb-6" />
                      <ul className="space-y-5">
                        {section.items.map((item, idx) => (
                          <li key={idx} className="flex gap-4">
                            <span
                              className="font-serif text-2xl text-terracotta/40 shrink-0 leading-none"
                              aria-hidden="true"
                            >
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <div>
                              <h4 className="font-serif text-base sm:text-lg text-warm-charcoal mb-1.5">
                                {item.heading}
                              </h4>
                              <p className="text-body leading-relaxed text-sm sm:text-base">
                                {item.body}
                              </p>
                            </div>
                          </li>
                        ))}
                      </ul>

                      {/* Next section link */}
                      {(() => {
                        const idx = ETIQUETTE_GUIDE.findIndex(
                          (s) => s.id === section.id
                        );
                        const next = ETIQUETTE_GUIDE[idx + 1];
                        if (!next) return null;
                        return (
                          <button
                            onClick={() => setActiveSection(next.id)}
                            className="mt-8 inline-flex items-center gap-2 text-xs tracking-wider uppercase text-terracotta-deep hover:text-terracotta transition-colors min-h-[36px]"
                            style={{ color: "var(--terracotta-deep, #8a4327)" }}
                          >
                            Next: {next.title}
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        );
                      })()}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
