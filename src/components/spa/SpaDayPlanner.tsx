"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Clock,
  Plus,
  X,
  Sparkles,
  Calendar,
  Trash2,
  ArrowRight,
} from "lucide-react";
import {
  TREATMENT_CATEGORIES,
  ALL_TREATMENTS,
  DAY_PLANNER_PRESETS,
  formatDuration,
  formatPrice,
  type DayPlannerPreset,
} from "@/lib/spa-data";
import { useCurrency, formatPrice as formatPriceCurrency } from "@/lib/currency";
import { useNavigation } from "@/lib/navigation";
import { Button } from "@/components/ui/button";
import { SectionLabel } from "./SectionLabel";

/**
 * Spa Day Planner — interactive itinerary builder on the home page.
 *
 * Users can:
 * - Pick from curated presets (Quick Reset, Skin Deep, Full Day)
 * - Add/remove individual treatments to build a custom itinerary
 * - See a running total of duration and price (in selected currency)
 * - Click "Book this day" to jump to the booking page
 */
export function SpaDayPlanner() {
  const [plannedIds, setPlannedIds] = useState<string[]>([]);
  const [showAddPanel, setShowAddPanel] = useState(false);
  const navigate = useNavigation((s) => s.navigate);
  useCurrency(); // re-render on currency change

  const addTreatment = (id: string) => {
    setPlannedIds((prev) => [...prev, id]);
  };
  const removeAt = (index: number) => {
    setPlannedIds((prev) => prev.filter((_, i) => i !== index));
  };
  const applyPreset = (preset: DayPlannerPreset) => {
    setPlannedIds([...preset.treatmentIds]);
    setShowAddPanel(false);
  };
  const clearAll = () => {
    setPlannedIds([]);
    setShowAddPanel(false);
  };

  const plannedTreatments = useMemo(
    () =>
      plannedIds
        .map((id) => ALL_TREATMENTS.find((t) => t.id === id))
        .filter((t): t is NonNullable<typeof t> => Boolean(t)),
    [plannedIds]
  );

  const totalDuration = plannedTreatments.reduce(
    (sum, t) => sum + t.duration,
    0
  );
  const totalPrice = plannedTreatments.reduce((sum, t) => sum + t.price, 0);

  // Helper to estimate total hours + minutes
  const formatTotalDuration = (mins: number) => {
    if (mins === 0) return "0 min";
    if (mins < 60) return `${mins} min`;
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    if (m === 0) return `${h} hr${h > 1 ? "s" : ""}`;
    return `${h} hr${h > 1 ? "s" : ""} ${m} min`;
  };

  // Determine which preset matches the current selection (for highlight)
  const activePresetId = useMemo(() => {
    return DAY_PLANNER_PRESETS.find(
      (p) =>
        p.treatmentIds.length === plannedIds.length &&
        p.treatmentIds.every((id, i) => plannedIds[i] === id)
    )?.id;
  }, [plannedIds]);

  return (
    <section className="py-20 sm:py-28 relative overflow-hidden">
      {/* Decorative botanical watermark — top right */}
      <svg
        className="absolute -top-12 -right-12 w-64 h-64 opacity-[0.04] pointer-events-none"
        viewBox="0 0 100 100"
        fill="none"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M50 5 L50 95 M50 25 Q30 35 25 50 M50 25 Q70 35 75 50 M50 50 Q35 60 30 75 M50 50 Q65 60 70 75"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-warm-charcoal"
        />
        <circle cx="50" cy="50" r="3" className="fill-terracotta" />
      </svg>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left column: heading + presets */}
          <div className="lg:col-span-5">
            <SectionLabel
              index="04"
              label="Plan Your Day"
              tagalog="Plano ng Araw"
            />
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-warm-charcoal leading-tight mt-4 mb-6 text-balance">
              Build your own ritual.
            </h2>
            <p className="text-body leading-relaxed mb-8">
              Choose a curated preset or assemble your own sequence of treatments.
              We&apos;ll calculate the total duration and price so you know exactly
              what your day looks like — then jump straight to booking.
            </p>

            {/* Preset chips */}
            <div className="space-y-3">
              {DAY_PLANNER_PRESETS.map((preset) => {
                const isActive = activePresetId === preset.id;
                return (
                  <button
                    key={preset.id}
                    onClick={() => applyPreset(preset)}
                    className={`group block w-full text-left p-4 sm:p-5 border transition-all duration-300 ${
                      isActive
                        ? "border-terracotta bg-terracotta/5 shadow-sm"
                        : "border-border hover:border-terracotta/40 hover:bg-cream/40"
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-3 mb-1">
                      <h3 className="font-serif text-lg sm:text-xl text-warm-charcoal">
                        {preset.name}
                      </h3>
                      <span className="text-[10px] tracking-wider uppercase text-muted-foreground whitespace-nowrap">
                        {preset.durationLabel}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground italic font-serif">
                      {preset.tagalog}
                    </p>
                    <p className="text-sm text-body leading-relaxed mt-2">
                      {preset.description}
                    </p>
                    <div className="mt-3 flex items-center gap-2 text-xs tracking-wider uppercase text-terracotta-deep font-medium" style={{ color: "var(--terracotta-deep, #8a4327)" }}>
                      {isActive ? (
                        <>
                          <Sparkles className="w-3 h-3" />
                          <span>Selected</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3 h-3 transition-transform group-hover:rotate-90" />
                          <span>Use this preset</span>
                        </>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right column: itinerary builder */}
          <div className="lg:col-span-7">
            <div className="card-elevated p-5 sm:p-8 relative">
              {/* Itinerary header */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-border">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-terracotta" />
                  <h3 className="font-serif text-xl sm:text-2xl text-warm-charcoal">
                    Your Itinerary
                  </h3>
                </div>
                {plannedTreatments.length > 0 && (
                  <button
                    onClick={clearAll}
                    className="text-xs tracking-wider uppercase text-muted-foreground hover:text-terracotta transition-colors flex items-center gap-1.5 min-h-[36px] px-2"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Clear
                  </button>
                )}
              </div>

              {/* Itinerary items */}
              <div className="space-y-3 min-h-[200px]">
                <AnimatePresence mode="popLayout">
                  {plannedTreatments.length === 0 ? (
                    <motion.div
                      key="empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-center py-12 px-4"
                    >
                      <div className="w-14 h-14 mx-auto mb-4 rounded-full border border-dashed border-terracotta/30 flex items-center justify-center">
                        <Sparkles className="w-5 h-5 text-terracotta/50" />
                      </div>
                      <p className="font-serif italic text-muted-foreground mb-1">
                        Your day is empty.
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Pick a preset above, or add treatments below.
                      </p>
                    </motion.div>
                  ) : (
                    plannedTreatments.map((treatment, idx) => (
                      <motion.div
                        key={`${treatment.id}-${idx}`}
                        layout
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="group relative flex items-center gap-4 p-3 sm:p-4 border border-border bg-cream/30 hover:bg-cream/60 transition-colors"
                      >
                        {/* Step number */}
                        <div className="shrink-0 w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center font-serif text-base sm:text-lg text-terracotta border border-terracotta/30">
                          {String(idx + 1).padStart(2, "0")}
                        </div>
                        {/* Treatment info */}
                        <div className="flex-1 min-w-0">
                          <h4 className="font-serif text-base sm:text-lg text-warm-charcoal leading-tight truncate">
                            {treatment.name}
                          </h4>
                          {treatment.subtitle && (
                            <p className="text-xs text-muted-foreground italic">
                              {treatment.subtitle}
                            </p>
                          )}
                          <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {formatDuration(treatment.duration)}
                            </span>
                            <span className="text-terracotta-deep font-medium" style={{ color: "var(--terracotta-deep, #8a4327)" }}>
                              {formatPriceCurrency(treatment.price)}
                            </span>
                          </div>
                        </div>
                        {/* Remove */}
                        <button
                          onClick={() => removeAt(idx)}
                          aria-label={`Remove ${treatment.name} from itinerary`}
                          className="shrink-0 w-9 h-9 flex items-center justify-center text-muted-foreground/60 hover:text-terracotta hover:bg-terracotta/10 transition-colors min-h-[44px] min-w-[44px]"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </motion.div>
                    ))
                  )}
                </AnimatePresence>
              </div>

              {/* Add treatment button / panel */}
              {plannedTreatments.length > 0 && plannedTreatments.length < 5 && (
                <div className="mt-4">
                  {!showAddPanel ? (
                    <button
                      onClick={() => setShowAddPanel(true)}
                      className="w-full py-3 border border-dashed border-border hover:border-terracotta/50 hover:bg-cream/30 transition-colors text-sm text-muted-foreground hover:text-terracotta-deep flex items-center justify-center gap-2 min-h-[44px]" style={{ color: undefined }}
                    >
                      <Plus className="w-4 h-4" />
                      Add another treatment
                    </button>
                  ) : (
                    <AddTreatmentPanel
                      onAdd={(id) => {
                        addTreatment(id);
                        setShowAddPanel(false);
                      }}
                      onClose={() => setShowAddPanel(false)}
                      existingIds={plannedIds}
                    />
                  )}
                </div>
              )}

              {/* Totals + CTA */}
              <div className="mt-6 pt-6 border-t border-border">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm tracking-wider uppercase text-muted-foreground">
                    Total Duration
                  </span>
                  <span className="font-serif text-lg text-warm-charcoal flex items-center gap-2">
                    <Clock className="w-4 h-4 text-terracotta" />
                    {formatTotalDuration(totalDuration)}
                  </span>
                </div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-sm tracking-wider uppercase text-muted-foreground">
                    Estimated Price
                  </span>
                  <span className="font-serif text-2xl sm:text-3xl text-terracotta-deep" style={{ color: "var(--terracotta-deep, #8a4327)" }}>
                    {formatPriceCurrency(totalPrice)}
                  </span>
                </div>
                <Button
                  onClick={() => navigate("book")}
                  disabled={plannedTreatments.length === 0}
                  className="w-full bg-warm-charcoal hover:bg-warm-charcoal/90 text-cream rounded-none h-12 tracking-wider uppercase text-sm disabled:opacity-40 disabled:cursor-not-allowed group"
                >
                  Book this day
                  <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                </Button>
                <p className="text-[11px] text-muted-foreground text-center mt-3">
                  Final price depends on selected therapists, add-ons, and packages.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Internal: Add Treatment Panel ──

function AddTreatmentPanel({
  onAdd,
  onClose,
  existingIds,
}: {
  onAdd: (id: string) => void;
  onClose: () => void;
  existingIds: string[];
}) {
  const [activeCategory, setActiveCategory] = useState(
    TREATMENT_CATEGORIES[0].id
  );

  const category = TREATMENT_CATEGORIES.find((c) => c.id === activeCategory)!;

  return (
    <div className="border border-border bg-cream/40 p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs tracking-wider uppercase text-muted-foreground font-medium">
          Choose a treatment
        </span>
        <button
          onClick={onClose}
          aria-label="Close add treatment panel"
          className="w-7 h-7 flex items-center justify-center text-muted-foreground hover:text-terracotta transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      {/* Category tabs */}
      <div className="flex gap-2 mb-3 overflow-x-auto scrollbar-hide">
        {TREATMENT_CATEGORIES.map((c) => (
          <button
            key={c.id}
            onClick={() => setActiveCategory(c.id)}
            className={`whitespace-nowrap px-3 py-1.5 text-xs tracking-wider uppercase border transition-colors min-h-[36px] ${
              activeCategory === c.id
                ? "border-terracotta bg-terracotta text-white"
                : "border-border text-muted-foreground hover:border-terracotta/40"
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>
      {/* Treatments list */}
      <div className="max-h-72 overflow-y-auto anila-scroll space-y-1.5 pr-1">
        {category.treatments.map((t) => {
          const alreadyAddedCount = existingIds.filter(
            (id) => id === t.id
          ).length;
          return (
            <button
              key={t.id}
              onClick={() => onAdd(t.id)}
              className="group w-full flex items-center justify-between gap-3 p-2.5 text-left border border-transparent hover:border-terracotta/30 hover:bg-cream transition-colors min-h-[44px]"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-serif text-sm text-warm-charcoal truncate">
                    {t.name}
                  </span>
                  {alreadyAddedCount > 0 && (
                    <span className="text-[10px] tracking-wider uppercase px-1.5 py-0.5 bg-terracotta/10 text-terracotta-deep" style={{ color: "var(--terracotta-deep, #8a4327)" }}>
                      ×{alreadyAddedCount}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3 text-xs text-muted-foreground mt-0.5">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {formatDuration(t.duration)}
                  </span>
                  <span>{formatPrice(t.price)}</span>
                </div>
              </div>
              <Plus className="w-4 h-4 text-muted-foreground/60 group-hover:text-terracotta transition-colors shrink-0" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
