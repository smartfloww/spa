"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, Clock, ArrowRight, ArrowLeft, RefreshCw, Check, Leaf, Moon, Sun, Wind, Flame, Droplets } from "lucide-react";
import { useUIStore } from "@/lib/ui-store";
import { useNavigation } from "@/lib/navigation";
import { ALL_TREATMENTS, type Treatment } from "@/lib/spa-data";
import { useCurrency, formatPrice } from "@/lib/currency";
import { useRecentlyViewed } from "@/hooks/use-recently-viewed";
import Image from "next/image";

// ============================================================
// Treatment Recommendation Quiz
// A 4-question interactive quiz that suggests 3 best-matched
// treatments based on the visitor's mood, pressure, focus, and
// time budget.
// ============================================================

interface QuizOption {
  id: string;
  label: string;
  description?: string;
  icon?: typeof Leaf;
  /** Tags this option contributes — used to score treatments */
  tags: string[];
}

interface QuizQuestion {
  id: string;
  prompt: string;
  helper?: string;
  options: QuizOption[];
}

const QUESTIONS: QuizQuestion[] = [
  {
    id: "mood",
    prompt: "How is your body feeling today?",
    helper: "Pick whichever feels closest — there are no wrong answers.",
    options: [
      { id: "tense", label: "Tense & tight", description: "Shoulders, neck, lower back", icon: Flame, tags: ["deep", "tension", "muscle"] },
      { id: "tired", label: "Tired & heavy", description: "Low energy, sluggish", icon: Moon, tags: ["restorative", "circulation", "gentle"] },
      { id: "restless", label: "Restless mind", description: "Stressed, overthinking", icon: Wind, tags: ["calm", "aromatherapy", "head"] },
      { id: "good", label: "Good, just maintenance", description: "Regular upkeep", icon: Sun, tags: ["maintenance", "balance"] },
    ],
  },
  {
    id: "pressure",
    prompt: "What pressure feels right for you?",
    options: [
      { id: "firm", label: "Firm & deep", description: "Work into the muscle", tags: ["deep", "firm"] },
      { id: "medium", label: "Medium & flowing", description: "Steady, even strokes", tags: ["medium", "swedish", "flowing"] },
      { id: "gentle", label: "Gentle & nurturing", description: "Barely-there pressure", tags: ["gentle", "facial", "restorative"] },
      { id: "mixed", label: "Mixed — let therapist decide", description: "Tailor as we go", tags: ["bespoke", "tailored"] },
    ],
  },
  {
    id: "focus",
    prompt: "Where do you want the most attention?",
    options: [
      { id: "full-body", label: "Full body", description: "Head to toe reset", tags: ["full-body"] },
      { id: "back", label: "Back & shoulders", description: "Where I carry stress", tags: ["back", "muscle"] },
      { id: "face", label: "Face & head", description: "Skin, sinuses, scalp", tags: ["facial", "head"] },
      { id: "feet", label: "Feet & legs", description: "Tired from standing", tags: ["feet", "legs"] },
    ],
  },
  {
    id: "time",
    prompt: "How much time do you have?",
    options: [
      { id: "short", label: "30–45 min", description: "Quick reset", tags: ["short"] },
      { id: "standard", label: "60 min", description: "Standard session", tags: ["60"] },
      { id: "extended", label: "90 min", description: "Deep work", tags: ["90"] },
      { id: "halfday", label: "Half day", description: "Full spa experience", tags: ["package", "halfday"] },
    ],
  },
];

// Map treatment IDs to descriptive tags (used for matching)
const TREATMENT_TAGS: Record<string, string[]> = {
  "hilot-restoration": ["restorative", "gentle", "medium", "full-body", "circulation", "60", "filipino"],
  "hilot-90": ["restorative", "gentle", "medium", "full-body", "circulation", "90", "filipino"],
  "deep-tissue": ["deep", "firm", "muscle", "tension", "back", "60"],
  "deep-tissue-90": ["deep", "firm", "muscle", "tension", "back", "90"],
  "anila-signature": ["bespoke", "tailored", "medium", "full-body", "restorative", "60", "filipino"],
  "anila-signature-90": ["bespoke", "tailored", "medium", "full-body", "restorative", "90", "filipino"],
  "warm-bamboo": ["deep", "firm", "muscle", "flowing", "full-body", "90"],
  "prenatal": ["gentle", "restorative", "full-body", "60"],
  "restorative-facial": ["facial", "head", "gentle", "60", "restorative"],
  "restorative-facial-90": ["facial", "head", "gentle", "90", "restorative"],
  "brightening-vitamin-c": ["facial", "head", "gentle", "60"],
  "signature-lift": ["facial", "head", "gentle", "60", "restorative"],
  "gentlemen-facial": ["facial", "head", "60"],
  "coffee-coconut-polish": ["full-body", "gentle", "exfoliation", "60", "filipino"],
  "volcanic-clay-wrap": ["full-body", "restorative", "detox", "90"],
  "herbal-steam": ["short", "restorative", "calm", "detox"],
  "foot-restoration": ["feet", "legs", "gentle", "restorative", "60"],
  "hand-nail-care": ["hands", "gentle", "short"],
};

function scoreTreatment(treatmentId: string, selectedTags: string[]): number {
  const treatmentTags = TREATMENT_TAGS[treatmentId];
  if (!treatmentTags) return 0;
  let score = 0;
  for (const tag of selectedTags) {
    if (treatmentTags.includes(tag)) score += 1;
    // Boost for tags that match focus areas
    if (["facial", "feet", "back", "full-body"].includes(tag) && treatmentTags.includes(tag)) {
      score += 0.5;
    }
  }
  return score;
}

function recommendTreatments(answers: Record<string, string>): Treatment[] {
  const selectedTags = Object.values(answers).flatMap((optionId) => {
    for (const q of QUESTIONS) {
      const opt = q.options.find((o) => o.id === optionId);
      if (opt) return opt.tags;
    }
    return [];
  });

  const scored = ALL_TREATMENTS.map((t) => ({
    treatment: t,
    score: scoreTreatment(t.id, selectedTags),
  }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);

  // De-duplicate by name (so we don't recommend both Hilot 60 and Hilot 90)
  const seen = new Set<string>();
  const unique = scored.filter((s) => {
    if (seen.has(s.treatment.name)) return false;
    seen.add(s.treatment.name);
    return true;
  });

  return unique.slice(0, 3).map((x) => x.treatment);
}

export function TreatmentQuiz() {
  const { quizOpen, setQuizOpen } = useUIStore();
  const { navigate } = useNavigation();
  const { track } = useRecentlyViewed();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [results, setResults] = useState<Treatment[]>([]);

  const currency = useCurrency();

  const reset = useCallback(() => {
    setStep(0);
    setAnswers({});
    setResults([]);
  }, []);

  // Reset state when quiz closes
  useEffect(() => {
    if (!quizOpen) {
      const t = setTimeout(() => reset(), 300);
      return () => clearTimeout(t);
    }
  }, [quizOpen, reset]);

  // Lock body scroll when open
  useEffect(() => {
    if (quizOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [quizOpen]);

  const handleSelect = (questionId: string, optionId: string) => {
    const next = { ...answers, [questionId]: optionId };
    setAnswers(next);

    if (step < QUESTIONS.length - 1) {
      setTimeout(() => setStep((s) => s + 1), 250);
    } else {
      // Compute recommendations
      const recs = recommendTreatments(next);
      setTimeout(() => setResults(recs.length > 0 ? recs : ALL_TREATMENTS.slice(0, 3)), 250);
    }
  };

  const handleBook = (treatmentId: string) => {
    track(treatmentId);
    setQuizOpen(false);
    navigate("book");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleViewAll = () => {
    setQuizOpen(false);
    navigate("treatments");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentQuestion = QUESTIONS[step];
  const isLast = step === QUESTIONS.length - 1;
  const showResults = results.length > 0;

  return (
    <AnimatePresence>
      {quizOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-warm-charcoal/80 backdrop-blur-sm overflow-y-auto"
          onClick={() => setQuizOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
            className="relative bg-cream text-warm-charcoal w-full max-w-2xl max-h-[92vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="sticky top-0 z-10 bg-cream/95 backdrop-blur-md border-b border-warm-charcoal/10 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-terracotta" />
                <span className="font-serif text-lg">Find Your Treatment</span>
              </div>
              <button
                onClick={() => setQuizOpen(false)}
                aria-label="Close quiz"
                className="w-9 h-9 flex items-center justify-center text-warm-charcoal/60 hover:text-warm-charcoal hover:bg-warm-charcoal/5 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="px-6 py-8 sm:px-10 sm:py-10">
              <AnimatePresence mode="wait">
                {!showResults ? (
                  <motion.div
                    key={`q-${step}`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.25 }}
                  >
                    {/* Progress */}
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-xs tracking-widest uppercase text-warm-charcoal/60">
                        Question {step + 1} of {QUESTIONS.length}
                      </span>
                      <div className="flex gap-1">
                        {QUESTIONS.map((_, i) => (
                          <div
                            key={i}
                            className={`h-1 w-6 transition-colors ${
                              i <= step ? "bg-terracotta" : "bg-warm-charcoal/10"
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <h2 className="font-serif text-2xl sm:text-3xl text-warm-charcoal leading-tight mb-2">
                      {currentQuestion.prompt}
                    </h2>
                    {currentQuestion.helper && (
                      <p className="text-sm text-warm-charcoal/60 mb-6">
                        {currentQuestion.helper}
                      </p>
                    )}

                    <div className="space-y-3">
                      {currentQuestion.options.map((opt) => {
                        const Icon = opt.icon;
                        const selected = answers[currentQuestion.id] === opt.id;
                        return (
                          <button
                            key={opt.id}
                            onClick={() => handleSelect(currentQuestion.id, opt.id)}
                            className={`w-full text-left p-4 border-2 transition-all flex items-start gap-3 min-h-[64px] group ${
                              selected
                                ? "border-terracotta bg-terracotta/5"
                                : "border-warm-charcoal/15 hover:border-terracotta/50 hover:bg-warm-charcoal/[0.02]"
                            }`}
                          >
                            {Icon && (
                              <span className={`shrink-0 w-9 h-9 flex items-center justify-center ${selected ? "bg-terracotta text-cream" : "bg-warm-charcoal/5 text-warm-charcoal/70 group-hover:text-terracotta"} transition-colors`}>
                                <Icon className="w-4 h-4" />
                              </span>
                            )}
                            <div className="flex-1 min-w-0">
                              <p className={`font-medium ${selected ? "text-terracotta" : "text-warm-charcoal"}`}>
                                {opt.label}
                              </p>
                              {opt.description && (
                                <p className="text-xs text-warm-charcoal/60 mt-0.5">
                                  {opt.description}
                                </p>
                              )}
                            </div>
                            {selected && (
                              <Check className="w-4 h-4 text-terracotta shrink-0 mt-1" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Nav (back only — next is automatic on select) */}
                    <div className="mt-6 flex items-center justify-between">
                      <button
                        onClick={() => setStep((s) => Math.max(0, s - 1))}
                        disabled={step === 0}
                        className="text-sm text-warm-charcoal/60 hover:text-warm-charcoal disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-1 transition-colors"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        Back
                      </button>
                      <button
                        onClick={reset}
                        className="text-sm text-warm-charcoal/60 hover:text-warm-charcoal flex items-center gap-1 transition-colors"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        Start over
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="results"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    <p className="text-xs tracking-widest uppercase text-terracotta mb-3">
                      Your recommendations
                    </p>
                    <h2 className="font-serif text-2xl sm:text-3xl text-warm-charcoal leading-tight mb-2">
                      Three treatments, picked for you.
                    </h2>
                    <p className="text-sm text-warm-charcoal/60 mb-6">
                      Based on your answers, we think these will suit you best. Tap any to book — or browse the full menu.
                    </p>

                    <div className="space-y-4">
                      {results.map((t, i) => (
                        <motion.div
                          key={t.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.15 * i, duration: 0.3 }}
                          className="flex flex-col sm:flex-row gap-4 border border-warm-charcoal/10 p-3 sm:p-4 bg-white/40"
                        >
                          {t.image && (
                            <div className="w-full sm:w-28 h-28 sm:h-24 shrink-0 relative overflow-hidden">
                              <Image
                                src={t.image}
                                alt={t.name}
                                fill
                                className="object-cover"
                                sizes="(max-width: 640px) 100vw, 112px"
                              />
                              <span className="absolute top-1 left-1 bg-warm-charcoal text-cream text-[10px] w-5 h-5 flex items-center justify-center font-serif">
                                {i + 1}
                              </span>
                            </div>
                          )}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-3 mb-1">
                              <h3 className="font-serif text-lg text-warm-charcoal leading-tight">
                                {t.name}
                              </h3>
                              <span className="font-serif text-warm-charcoal whitespace-nowrap shrink-0">
                                {formatPrice(t.price)}
                              </span>
                            </div>
                            {t.duration && (
                              <p className="text-xs text-warm-charcoal/60 flex items-center gap-1 mb-2">
                                <Clock className="w-3 h-3" />
                                {t.duration} minutes
                              </p>
                            )}
                            <p className="text-xs text-warm-charcoal/70 line-clamp-3 mb-3">
                              {t.description}
                            </p>
                            <button
                              onClick={() => handleBook(t.id)}
                              className="inline-flex items-center gap-1.5 bg-terracotta hover:bg-terracotta/90 text-white text-xs tracking-wider uppercase px-4 py-2 transition-colors min-h-[36px]"
                            >
                              Book this
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-col sm:flex-row gap-3">
                      <button
                        onClick={reset}
                        className="flex-1 border-2 border-warm-charcoal/15 hover:border-terracotta text-warm-charcoal hover:text-terracotta text-xs tracking-wider uppercase py-3 transition-colors flex items-center justify-center gap-2 min-h-[44px]"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        Retake quiz
                      </button>
                      <button
                        onClick={handleViewAll}
                        className="flex-1 bg-warm-charcoal hover:bg-warm-charcoal/90 text-cream text-xs tracking-wider uppercase py-3 transition-colors min-h-[44px]"
                      >
                        View all treatments
                      </button>
                    </div>

                    <p className="mt-4 text-[11px] text-warm-charcoal/50 text-center">
                      Prices shown in {currency.code}. Final recommendation is at the discretion of our therapists.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
