"use client";

import {
  TREATMENT_CATEGORIES,
  ALL_TREATMENTS,
  formatDuration,
  type Treatment,
} from "@/lib/spa-data";
import { formatPrice, useCurrency } from "@/lib/currency";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Check,
  Minus,
  Plus,
  ChevronDown,
  ArrowRight,
  Clock,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect, useMemo, useRef } from "react";

// ── Types ──

interface TreatmentComparisonProps {
  isOpen: boolean;
  onClose: () => void;
  onBook: (treatment: Treatment) => void;
  /** Pre-selected treatments to start comparing */
  initialTreatments?: Treatment[];
}

// ── Collect all unique benefits across all treatments ──

function getAllUniqueBenefits(): string[] {
  const set = new Set<string>();
  for (const cat of TREATMENT_CATEGORIES) {
    for (const t of cat.treatments) {
      if (t.benefits) {
        for (const b of t.benefits) set.add(b);
      }
    }
  }
  return Array.from(set).sort();
}

const ALL_BENEFITS = getAllUniqueBenefits();

// ── Get category name for a treatment ──

function getCategoryForTreatment(treatment: Treatment): string {
  for (const cat of TREATMENT_CATEGORIES) {
    if (cat.treatments.some((t) => t.id === treatment.id)) {
      return cat.name;
    }
  }
  return "";
}

// ── Main Component ──

export function TreatmentComparison({
  isOpen,
  onClose,
  onBook,
  initialTreatments = [],
}: TreatmentComparisonProps) {
  // Subscribe so prices re-render when currency changes
  useCurrency();
  const [selected, setSelected] = useState<Treatment[]>([]);
  const [showAddDropdown, setShowAddDropdown] = useState(false);
  const [addSearch, setAddSearch] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const MAX_COMPARE = 3;

  // Lock body scroll & handle Escape
  useEffect(() => {
    if (isOpen) {
      const original = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") onClose();
      };
      window.addEventListener("keydown", onKey);
      return () => {
        document.body.style.overflow = original;
        window.removeEventListener("keydown", onKey);
      };
    }
  }, [isOpen, onClose]);

  // Close dropdown on outside click
  useEffect(() => {
    if (!showAddDropdown) return;
    const handler = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setShowAddDropdown(false);
        setAddSearch("");
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [showAddDropdown]);

  const addTreatment = (t: Treatment) => {
    if (selected.length >= MAX_COMPARE) return;
    if (selected.some((s) => s.id === t.id)) return;
    setSelected((prev) => [...prev, t]);
    setShowAddDropdown(false);
    setAddSearch("");
  };

  const removeTreatment = (id: string) => {
    setSelected((prev) => prev.filter((t) => t.id !== id));
  };

  // Available treatments for the add dropdown (not already selected)
  const availableTreatments = useMemo(() => {
    const filtered = ALL_TREATMENTS.filter(
      (t) => !selected.some((s) => s.id === t.id)
    );
    if (addSearch.trim() === "") return filtered;
    const q = addSearch.toLowerCase();
    return filtered.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        getCategoryForTreatment(t).toLowerCase().includes(q)
    );
  }, [selected, addSearch]);

  // Collect benefits that exist in at least one selected treatment
  const relevantBenefits = useMemo(() => {
    if (selected.length === 0) return [];
    const set = new Set<string>();
    for (const t of selected) {
      if (t.benefits) {
        for (const b of t.benefits) set.add(b);
      }
    }
    return Array.from(set).sort();
  }, [selected]);

  const hasTreatments = selected.length > 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-start sm:items-center justify-center">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-warm-charcoal/70 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal panel */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative bg-background w-full sm:max-w-4xl max-h-[92vh] sm:max-h-[88vh] overflow-y-auto shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-label="Compare treatments"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-11 h-11 flex items-center justify-center bg-background/80 backdrop-blur-sm hover:bg-background text-warm-charcoal transition-colors"
              aria-label="Close comparison"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="p-6 sm:p-8 pb-0 sm:pb-0">
              <p className="text-terracotta text-[10px] tracking-[0.2em] uppercase mb-2 font-medium">
                Side by side
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl text-warm-charcoal leading-tight mb-2">
                Compare Treatments
              </h2>
              <p className="text-muted-foreground text-sm">
                Select up to {MAX_COMPARE} treatments to compare details, pricing,
                and benefits.
              </p>
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8">
              {/* Add treatment dropdown */}
              {selected.length < MAX_COMPARE && (
                <div className="relative mb-6" ref={dropdownRef}>
                  <button
                    onClick={() => setShowAddDropdown(!showAddDropdown)}
                    className="flex items-center gap-2 border border-terracotta/40 text-terracotta hover:bg-terracotta hover:text-white transition-colors px-4 py-2.5 text-xs tracking-wider uppercase min-h-[44px]"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add Treatment
                    {selected.length > 0 && (
                      <span className="text-[10px] opacity-70 normal-case tracking-normal">
                        ({selected.length}/{MAX_COMPARE})
                      </span>
                    )}
                  </button>

                  <AnimatePresence>
                    {showAddDropdown && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 mt-2 bg-background border border-border shadow-xl z-20 w-72 max-h-80 overflow-hidden"
                      >
                        {/* Search */}
                        <div className="p-3 border-b border-border">
                          <input
                            type="text"
                            value={addSearch}
                            onChange={(e) => setAddSearch(e.target.value)}
                            placeholder="Search treatments…"
                            className="w-full px-3 py-2 text-sm bg-secondary/50 border border-border focus:border-terracotta focus:outline-none min-h-[36px]"
                            autoFocus
                          />
                        </div>
                        {/* Treatment list */}
                        <div className="overflow-y-auto max-h-56">
                          {availableTreatments.length === 0 ? (
                            <p className="p-4 text-xs text-muted-foreground text-center">
                              No treatments available
                            </p>
                          ) : (
                            availableTreatments.map((t) => (
                              <button
                                key={t.id}
                                onClick={() => addTreatment(t)}
                                className="w-full text-left px-4 py-3 hover:bg-secondary/70 transition-colors border-b border-border/50 last:border-0 flex items-center justify-between gap-2 min-h-[44px]"
                              >
                                <span className="min-w-0">
                                  <span className="text-sm text-warm-charcoal block truncate">
                                    {t.name}
                                    {t.subtitle && (
                                      <span className="text-[10px] text-terracotta ml-1.5 uppercase tracking-wider">
                                        {t.subtitle}
                                      </span>
                                    )}
                                  </span>
                                  <span className="text-[10px] text-muted-foreground uppercase tracking-wider">
                                    {getCategoryForTreatment(t)}
                                  </span>
                                </span>
                                <span className="font-serif text-sm text-warm-charcoal whitespace-nowrap">
                                  {formatPrice(t.price)}
                                </span>
                              </button>
                            ))
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {/* Empty state */}
              {!hasTreatments && (
                <div className="text-center py-16 border border-dashed border-border">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-secondary/50 flex items-center justify-center">
                    <Plus className="w-6 h-6 text-muted-foreground" />
                  </div>
                  <p className="font-serif text-lg text-warm-charcoal mb-2">
                    No treatments selected
                  </p>
                  <p className="text-muted-foreground text-sm mb-6 max-w-xs mx-auto">
                    Click &ldquo;Add Treatment&rdquo; above to select treatments
                    to compare.
                  </p>
                </div>
              )}

              {/* ── DESKTOP: Side-by-side table (sm and up) ── */}
              {hasTreatments && (
                <div className="hidden sm:block">
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr>
                          <th className="w-36 p-4 text-left text-[10px] tracking-[0.15em] uppercase text-muted-foreground font-medium border-b border-border">
                            &nbsp;
                          </th>
                          {selected.map((t) => (
                            <th
                              key={t.id}
                              className="p-4 text-left border-b border-border min-w-[180px]"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div className="min-w-0">
                                  <div className="flex items-center gap-1.5">
                                    <span className="font-serif text-base text-warm-charcoal truncate">
                                      {t.name}
                                    </span>
                                    {t.isSignature && (
                                      <Sparkles className="w-3 h-3 text-terracotta shrink-0" />
                                    )}
                                  </div>
                                  {t.subtitle && (
                                    <span className="text-[10px] text-terracotta uppercase tracking-wider">
                                      {t.subtitle}
                                    </span>
                                  )}
                                  <span className="text-[10px] text-muted-foreground uppercase tracking-wider block mt-0.5">
                                    {getCategoryForTreatment(t)}
                                  </span>
                                </div>
                                <button
                                  onClick={() => removeTreatment(t.id)}
                                  className="w-7 h-7 flex items-center justify-center text-muted-foreground hover:text-warm-charcoal hover:bg-secondary transition-colors shrink-0"
                                  aria-label={`Remove ${t.name}`}
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </th>
                          ))}
                          {/* Empty column placeholder if < 3 */}
                          {selected.length < MAX_COMPARE &&
                            Array.from({
                              length: MAX_COMPARE - selected.length,
                            }).map((_, i) => (
                              <th
                                key={`empty-${i}`}
                                className="p-4 border-b border-border min-w-[180px]"
                              >
                                <div className="flex items-center justify-center h-16 border border-dashed border-border/60 text-muted-foreground">
                                  <Plus className="w-4 h-4" />
                                </div>
                              </th>
                            ))}
                        </tr>
                      </thead>
                      <tbody>
                        {/* Price row */}
                        <tr className="bg-terracotta/5">
                          <td className="p-4 text-xs tracking-wider uppercase text-muted-foreground font-medium border-b border-border/60">
                            Price
                          </td>
                          {selected.map((t) => (
                            <td
                              key={t.id}
                              className="p-4 border-b border-border/60"
                            >
                              <span className="font-serif text-xl text-warm-charcoal">
                                {formatPrice(t.price)}
                              </span>
                            </td>
                          ))}
                          {selected.length < MAX_COMPARE &&
                            Array.from({
                              length: MAX_COMPARE - selected.length,
                            }).map((_, i) => (
                              <td
                                key={`empty-price-${i}`}
                                className="p-4 border-b border-border/60"
                              />
                            ))}
                        </tr>
                        {/* Duration row */}
                        <tr>
                          <td className="p-4 text-xs tracking-wider uppercase text-muted-foreground font-medium border-b border-border/60">
                            Duration
                          </td>
                          {selected.map((t) => (
                            <td
                              key={t.id}
                              className="p-4 text-sm text-warm-charcoal border-b border-border/60"
                            >
                              <span className="flex items-center gap-2">
                                <Clock className="w-3.5 h-3.5 text-terracotta" />
                                {formatDuration(t.duration)}
                              </span>
                            </td>
                          ))}
                          {selected.length < MAX_COMPARE &&
                            Array.from({
                              length: MAX_COMPARE - selected.length,
                            }).map((_, i) => (
                              <td
                                key={`empty-dur-${i}`}
                                className="p-4 border-b border-border/60"
                              />
                            ))}
                        </tr>
                        {/* Category row */}
                        <tr className="bg-secondary/30">
                          <td className="p-4 text-xs tracking-wider uppercase text-muted-foreground font-medium border-b border-border/60">
                            Category
                          </td>
                          {selected.map((t) => (
                            <td
                              key={t.id}
                              className="p-4 text-sm text-warm-charcoal border-b border-border/60"
                            >
                              {getCategoryForTreatment(t)}
                            </td>
                          ))}
                          {selected.length < MAX_COMPARE &&
                            Array.from({
                              length: MAX_COMPARE - selected.length,
                            }).map((_, i) => (
                              <td
                                key={`empty-cat-${i}`}
                                className="p-4 border-b border-border/60"
                              />
                            ))}
                        </tr>
                        {/* Signature row */}
                        <tr>
                          <td className="p-4 text-xs tracking-wider uppercase text-muted-foreground font-medium border-b border-border/60">
                            Signature
                          </td>
                          {selected.map((t) => (
                            <td
                              key={t.id}
                              className="p-4 border-b border-border/60"
                            >
                              {t.isSignature ? (
                                <span className="inline-flex items-center gap-1 text-xs text-terracotta font-medium tracking-wider uppercase">
                                  <Sparkles className="w-3 h-3" />
                                  Signature
                                </span>
                              ) : (
                                <span className="text-muted-foreground text-xs">
                                  —
                                </span>
                              )}
                            </td>
                          ))}
                          {selected.length < MAX_COMPARE &&
                            Array.from({
                              length: MAX_COMPARE - selected.length,
                            }).map((_, i) => (
                              <td
                                key={`empty-sig-${i}`}
                                className="p-4 border-b border-border/60"
                              />
                            ))}
                        </tr>
                        {/* Benefits rows */}
                        {relevantBenefits.map((benefit, idx) => (
                          <tr
                            key={benefit}
                            className={idx % 2 === 0 ? "" : "bg-secondary/20"}
                          >
                            <td className="p-4 text-xs text-muted-foreground border-b border-border/40">
                              {benefit}
                            </td>
                            {selected.map((t) => {
                              const hasBenefit = t.benefits?.includes(benefit);
                              return (
                                <td
                                  key={t.id}
                                  className="p-4 border-b border-border/40 text-center"
                                >
                                  {hasBenefit ? (
                                    <span className="inline-flex w-5 h-5 rounded-full bg-terracotta/10 items-center justify-center">
                                      <Check className="w-3 h-3 text-terracotta" />
                                    </span>
                                  ) : (
                                    <span className="inline-flex w-5 h-5 rounded-full bg-secondary items-center justify-center">
                                      <Minus className="w-3 h-3 text-muted-foreground/40" />
                                    </span>
                                  )}
                                </td>
                              );
                            })}
                            {selected.length < MAX_COMPARE &&
                              Array.from({
                                length: MAX_COMPARE - selected.length,
                              }).map((_, i) => (
                                <td
                                  key={`empty-ben-${idx}-${i}`}
                                  className="p-4 border-b border-border/40"
                                />
                              ))}
                        </tr>
                      ))}
                      {/* Book row */}
                      <tr>
                        <td className="p-4">&nbsp;</td>
                        {selected.map((t) => (
                          <td key={t.id} className="p-4">
                            <Button
                              onClick={() => {
                                onBook(t);
                                onClose();
                              }}
                              className="w-full bg-terracotta hover:bg-terracotta/90 text-white rounded-none text-xs tracking-wider uppercase min-h-[44px]"
                            >
                              Book
                              <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                            </Button>
                          </td>
                        ))}
                        {selected.length < MAX_COMPARE &&
                          Array.from({
                            length: MAX_COMPARE - selected.length,
                          }).map((_, i) => (
                            <td key={`empty-book-${i}`} className="p-4" />
                          ))}
                      </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ── MOBILE: Stacked cards (below sm) ── */}
              {hasTreatments && (
                <div className="sm:hidden space-y-6">
                  {selected.map((t) => (
                    <motion.div
                      key={t.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.25 }}
                      className="border border-border"
                    >
                      {/* Card header */}
                      <div className="flex items-start justify-between p-4 border-b border-border bg-secondary/30">
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-serif text-lg text-warm-charcoal">
                              {t.name}
                            </span>
                            {t.isSignature && (
                              <Sparkles className="w-3.5 h-3.5 text-terracotta" />
                            )}
                          </div>
                          {t.subtitle && (
                            <span className="text-[10px] text-terracotta uppercase tracking-wider">
                              {t.subtitle}
                            </span>
                          )}
                          <span className="text-[10px] text-muted-foreground uppercase tracking-wider block mt-0.5">
                            {getCategoryForTreatment(t)}
                          </span>
                        </div>
                        <button
                          onClick={() => removeTreatment(t.id)}
                          className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-warm-charcoal hover:bg-secondary transition-colors"
                          aria-label={`Remove ${t.name}`}
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Card body */}
                      <div className="p-4 space-y-3">
                        {/* Price */}
                        <div className="flex items-center justify-between">
                          <span className="text-xs tracking-wider uppercase text-muted-foreground font-medium">
                            Price
                          </span>
                          <span className="font-serif text-xl text-warm-charcoal">
                            {formatPrice(t.price)}
                          </span>
                        </div>
                        {/* Duration */}
                        <div className="flex items-center justify-between">
                          <span className="text-xs tracking-wider uppercase text-muted-foreground font-medium">
                            Duration
                          </span>
                          <span className="flex items-center gap-2 text-sm text-warm-charcoal">
                            <Clock className="w-3.5 h-3.5 text-terracotta" />
                            {formatDuration(t.duration)}
                          </span>
                        </div>
                        {/* Category */}
                        <div className="flex items-center justify-between">
                          <span className="text-xs tracking-wider uppercase text-muted-foreground font-medium">
                            Category
                          </span>
                          <span className="text-sm text-warm-charcoal">
                            {getCategoryForTreatment(t)}
                          </span>
                        </div>
                        {/* Signature */}
                        <div className="flex items-center justify-between">
                          <span className="text-xs tracking-wider uppercase text-muted-foreground font-medium">
                            Signature
                          </span>
                          {t.isSignature ? (
                            <span className="inline-flex items-center gap-1 text-xs text-terracotta font-medium tracking-wider uppercase">
                              <Sparkles className="w-3 h-3" />
                              Signature
                            </span>
                          ) : (
                            <span className="text-muted-foreground text-xs">
                              —
                            </span>
                          )}
                        </div>

                        {/* Benefits */}
                        {t.benefits && t.benefits.length > 0 && (
                          <div className="pt-2 border-t border-border/60">
                            <p className="text-[10px] tracking-[0.15em] uppercase text-muted-foreground font-medium mb-2">
                              Benefits
                            </p>
                            <ul className="space-y-1.5">
                              {t.benefits.map((b, i) => (
                                <li
                                  key={i}
                                  className="flex items-center gap-2 text-xs text-foreground"
                                >
                                  <span className="w-4 h-4 rounded-full bg-terracotta/10 flex items-center justify-center shrink-0">
                                    <Check className="w-2.5 h-2.5 text-terracotta" />
                                  </span>
                                  {b}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Book */}
                        <div className="pt-3">
                          <Button
                            onClick={() => {
                              onBook(t);
                              onClose();
                            }}
                            className="w-full bg-terracotta hover:bg-terracotta/90 text-white rounded-none text-xs tracking-wider uppercase min-h-[44px]"
                          >
                            Book This Treatment
                            <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  ))}

                  {/* Mobile: Add more placeholder */}
                  {selected.length < MAX_COMPARE && (
                    <button
                      onClick={() => setShowAddDropdown(true)}
                      className="w-full border border-dashed border-border p-6 flex flex-col items-center justify-center gap-2 text-muted-foreground hover:text-terracotta hover:border-terracotta/40 transition-colors min-h-[120px]"
                    >
                      <Plus className="w-5 h-5" />
                      <span className="text-xs tracking-wider uppercase">
                        Add treatment to compare
                      </span>
                    </button>
                  )}
                </div>
              )}

              {/* Selected count indicator */}
              {hasTreatments && (
                <div className="mt-6 pt-4 border-t border-border flex items-center justify-between">
                  <p className="text-xs text-muted-foreground">
                    Comparing {selected.length} of {MAX_COMPARE} treatments
                  </p>
                  {selected.length > 0 && (
                    <button
                      onClick={() => setSelected([])}
                      className="text-xs text-terracotta hover:underline tracking-wider uppercase"
                    >
                      Clear all
                    </button>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
