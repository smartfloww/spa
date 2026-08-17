"use client";

import {
  BRAND,
  TREATMENT_CATEGORIES,
  SPA_PACKAGES,
  TESTIMONIALS,
  JOURNAL_ENTRIES,
  formatDuration,
  type Treatment,
} from "@/lib/spa-data";
import { useNavigation } from "@/lib/navigation";
import { useUIStore } from "@/lib/ui-store";
import { formatPrice, useCurrency } from "@/lib/currency";
import { useTranslation } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { ArrowRight, Star, Clock, MapPin, Phone, ChevronLeft, ChevronRight, Sparkles, Leaf, Heart, Wand2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState, useEffect, useCallback, useRef, useSyncExternalStore } from "react";
import { TreatmentModal } from "./TreatmentModal";
import { SectionLabel } from "./SectionLabel";
import { WaveDivider } from "./WaveDivider";
import { SpaDayPlanner } from "./SpaDayPlanner";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

// Decorative section divider — thin terracotta line with center diamond
function SectionDivider() {
  return (
    <div className="flex items-center justify-center py-10 sm:py-14" aria-hidden="true">
      <div className="flex-1 max-w-[120px] sm:max-w-[200px] h-px bg-terracotta/30" />
      <div className="w-2.5 h-2.5 rotate-45 border border-terracotta/40 mx-4 sm:mx-6" />
      <div className="flex-1 max-w-[120px] sm:max-w-[200px] h-px bg-terracotta/30" />
    </div>
  );
}

// Membership tiers
const MEMBERSHIP_TIERS = [
  {
    id: "hilamon",
    name: "Hilamon",
    meaning: "To nourish",
    price: 3500,
    period: "month",
    benefits: [
      "10% off all treatments",
      "Priority booking (48h advance)",
      "Complimentary herbal tea on every visit",
      "Birthday month: free 30-min foot restoration",
    ],
  },
  {
    id: "alaga",
    name: "Alaga",
    meaning: "To care for",
    price: 6500,
    period: "month",
    benefits: [
      "15% off all treatments",
      "Priority booking (72h advance)",
      "Monthly 60-min signature massage included",
      "Complimentary steam bath before any treatment",
      "Birthday month: free 60-min treatment of choice",
    ],
    isPopular: true,
  },
  {
    id: "pag-aalaga",
    name: "Pag-aalaga",
    meaning: "Devoted care",
    price: 12000,
    period: "month",
    benefits: [
      "20% off all treatments and packages",
      "Same-day booking when available",
      "Monthly 90-min bespoke massage included",
      "Monthly restorative facial included",
      "Complimentary steam bath + merienda anytime",
      "Quarterly complimentary package upgrade",
    ],
  },
];

// Testimonial Carousel Component
function TestimonialCarousel() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % TESTIMONIALS.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [isPaused, next]);

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative max-w-3xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.5 }}
            className="text-center px-4 sm:px-12"
          >
            <div className="flex items-center justify-center gap-1 mb-6">
              {[...Array(5)].map((_, j) => (
                <Star key={j} className="w-4 h-4 fill-terracotta text-terracotta" />
              ))}
            </div>
            <blockquote className="font-serif text-xl sm:text-2xl lg:text-3xl text-cream leading-relaxed mb-8 italic">
              &ldquo;{TESTIMONIALS[current].quote}&rdquo;
            </blockquote>
            <p className="text-cream text-sm font-medium">
              {TESTIMONIALS[current].name}
            </p>
            <p className="text-cream/40 text-xs mt-1">
              {TESTIMONIALS[current].treatment} · {TESTIMONIALS[current].location}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={prev}
            className="w-10 h-10 flex items-center justify-center border border-cream/20 text-cream/60 hover:border-terracotta hover:text-terracotta transition-colors"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition-all ${
                  i === current ? "bg-terracotta w-6" : "bg-cream/30 hover:bg-cream/50"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="w-10 h-10 flex items-center justify-center border border-cream/20 text-cream/60 hover:border-terracotta hover:text-terracotta transition-colors"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function HomePage() {
  const { navigate } = useNavigation();
  const setQuizOpen = useUIStore((s) => s.setQuizOpen);
  const t = useTranslation();
  // Subscribe so all formatPrice calls re-render when currency changes
  useCurrency();
  const [selectedTreatment, setSelectedTreatment] = useState<Treatment | null>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const [heroOffset, setHeroOffset] = useState(0);

  // Detect reduced motion preference using useSyncExternalStore
  const prefersReducedMotion = useSyncExternalStore(
    useCallback((callback: () => void) => {
      const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
      mql.addEventListener("change", callback);
      return () => mql.removeEventListener("change", callback);
    }, []),
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );

  const handleNav = (page: Parameters<typeof navigate>[0]) => {
    navigate(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Parallax scroll effect for hero background
  useEffect(() => {
    if (prefersReducedMotion) return;
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY < window.innerHeight * 1.5) {
        setHeroOffset(scrollY * 0.15);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [prefersReducedMotion]);

  // Get signature treatments
  const signatureTreatments = TREATMENT_CATEGORIES.flatMap((c) =>
    c.treatments.filter((t) => t.isSignature)
  ).slice(0, 3);

  // Hero headline split into words for staggered reveal
  const heroWords = t("hero.title").split(" ");

  return (
    <div className="overflow-x-clip">
      <TreatmentModal
        treatment={selectedTreatment}
        onClose={() => setSelectedTreatment(null)}
        onBook={() => handleNav("book")}
      />
      {/* ── HERO ── */}
      <section ref={heroRef} className="relative min-h-[100svh] flex items-center overflow-hidden">
        {/* Background Image with Parallax */}
        <div
          className="absolute inset-0"
          style={{ transform: prefersReducedMotion ? undefined : `translateY(${heroOffset}px)`, willChange: prefersReducedMotion ? undefined : "transform" }}
        >
          <Image
            src="/spa/images/hero-interior.png"
            alt="ANILA spa interior with warm lighting and treatment room"
            fill
            className="object-cover scale-105"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-warm-charcoal/80 via-warm-charcoal/50 to-warm-charcoal/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-warm-charcoal/50 via-transparent to-warm-charcoal/20" />
        </div>

        {/* Decorative geometric corner accent — top-right L-shape */}
        <div className="absolute top-0 right-0 z-20 pointer-events-none" aria-hidden="true">
          <div className="w-24 sm:w-36 h-px bg-terracotta/40" />
          <div className="absolute top-0 right-0 w-px h-24 sm:h-36 bg-terracotta/40" />
        </div>

        {/* Floating decorative particles */}
        {!prefersReducedMotion && (
          <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden" aria-hidden="true">
            <motion.div
              className="absolute w-1.5 h-1.5 rounded-full bg-cream/20"
              style={{ top: "20%", left: "65%" }}
              animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute w-1 h-1 rounded-full bg-cream/15"
              style={{ top: "55%", left: "80%" }}
              animate={{ y: [0, 15, 0], x: [0, -8, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            />
            <motion.div
              className="absolute w-1.5 h-1.5 rounded-full bg-cream/10"
              style={{ top: "35%", left: "50%" }}
              animate={{ y: [0, -12, 0], x: [0, 14, 0] }}
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            />
            <motion.div
              className="absolute w-1 h-1 rounded-full bg-cream/15"
              style={{ top: "70%", left: "72%" }}
              animate={{ y: [0, 18, 0], x: [0, -6, 0] }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 3 }}
            />
          </div>
        )}

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full grain-overlay">
          <div className="max-w-2xl relative z-10">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-terracotta text-sm tracking-[0.2em] uppercase mb-6 font-medium text-shadow-hero"
            >
              {t("hero.eyebrow")}
            </motion.p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-7xl xl:text-8xl text-cream leading-[1.1] mb-6 text-shadow-hero">
              {heroWords.map((word, i) => (
                <span key={i} className="inline-block overflow-hidden align-bottom mr-[0.25em]">
                  <motion.span
                    initial={{ opacity: 0, y: "100%" }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.8,
                      delay: 0.3 + i * 0.12,
                      ease: [0.25, 0.46, 0.45, 0.94],
                    }}
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-cream text-base sm:text-lg leading-relaxed mb-10 max-w-lg drop-shadow-[0_2px_8px_rgba(26,23,20,0.7)]"
              style={{ textShadow: "0 2px 16px rgba(26, 23, 20, 0.8), 0 1px 3px rgba(26, 23, 20, 0.6)" }}
            >
              {t("hero.subtitle")}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button
                onClick={() => handleNav("book")}
                className="bg-terracotta hover:bg-terracotta/90 text-white px-6 sm:px-8 py-4 sm:py-6 rounded-none text-sm tracking-wider uppercase h-auto min-h-[44px] shadow-lg shadow-terracotta/30 hover:shadow-terracotta/50 hover:-translate-y-0.5 transition-all"
              >
                {t("hero.bookSession")}
              </Button>
              <Button
                onClick={() => handleNav("treatments")}
                variant="outline"
                className="bg-cream/15 backdrop-blur-md border-2 border-cream/70 text-cream hover:bg-cream hover:text-warm-charcoal hover:border-cream px-6 sm:px-8 py-4 sm:py-6 rounded-none text-sm tracking-wider uppercase h-auto min-h-[44px] font-medium transition-all"
                style={{ textShadow: "0 1px 6px rgba(26, 23, 20, 0.6)" }}
              >
                {t("hero.viewTreatments")}
              </Button>
            </motion.div>

            {/* Quiz CTA — secondary, smaller; sits inline below buttons */}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              onClick={() => setQuizOpen(true)}
              className="mt-5 group inline-flex items-center gap-2 text-cream/90 hover:text-cream transition-colors text-xs tracking-wider uppercase min-h-[36px] bg-warm-charcoal/30 backdrop-blur-sm px-3 py-1.5 border border-cream/15 hover:border-cream/30"
              style={{ textShadow: "0 2px 8px rgba(26, 23, 20, 0.6)" }}
            >
              <Wand2 className="w-3.5 h-3.5 group-hover:rotate-12 transition-transform" />
              {t("hero.quizCta")}
              <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
            </motion.button>
          </div>
        </div>

        {/* Animated scroll indicator with breathing pulse */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3"
        >
          <div className="flex items-center gap-2 text-cream/50 text-xs tracking-wider">
            <MapPin className="w-3 h-3" />
            <span>{t("hero.location")}</span>
          </div>
          <motion.div
            animate={{ y: [0, 6, 0], scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-5 h-8 border border-cream/30 rounded-full flex items-start justify-center pt-1.5"
          >
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-1 h-1.5 bg-cream/70 rounded-full"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* ── SEASONAL PROMO BANNER ── */}
      <section className="bg-terracotta text-white relative overflow-hidden">
        {/* Subtle pattern overlay for texture */}
        <div className="absolute inset-0 opacity-[0.07] pointer-events-none" aria-hidden="true" style={{ backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.15) 10px, rgba(255,255,255,0.15) 11px)" }} />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 sm:py-5 relative">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
            <div className="flex items-center gap-3">
              <div className="shrink-0 w-9 h-9 rounded-full bg-cream/15 border border-cream/30 flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </div>
              <p className="text-sm font-medium">
                <span className="font-serif italic text-cream/85">Summer Refresh —</span>{" "}
                Book any 90-minute treatment this June and receive a complimentary 30-min herbal steam bath.
              </p>
            </div>
            <button
              onClick={() => handleNav("book")}
              className="text-xs tracking-wider uppercase font-medium bg-cream/15 hover:bg-cream hover:text-terracotta border border-cream/40 hover:border-cream px-4 py-2 transition-all whitespace-nowrap min-h-[36px]"
            >
              Book now →
            </button>
          </div>
        </div>
      </section>

      {/* Editorial wave transition into philosophy section */}
      <WaveDivider variant="wave" color="cream" height={50} />

      {/* ── INTRODUCTION / PHILOSOPHY ── */}
      <section className="py-16 sm:py-24 lg:py-32 relative">
        {/* Decorative botanical watermark */}
        <svg
          className="absolute top-12 right-0 w-48 h-48 opacity-[0.04] pointer-events-none hidden md:block"
          viewBox="0 0 100 100"
          fill="none"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M50 5 L50 95 M50 30 Q30 40 20 55 M50 30 Q70 40 80 55 M50 55 Q35 65 25 80 M50 55 Q65 65 75 80" stroke="currentColor" strokeWidth="1.2" className="text-warm-charcoal" />
          <circle cx="50" cy="50" r="2.5" className="fill-terracotta" />
        </svg>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div {...fadeUp} className="relative">
              {/* Decorative vertical line on the left */}
              <div className="absolute -left-4 sm:-left-6 top-0 bottom-0 w-px bg-terracotta/15 hidden lg:block" aria-hidden="true" />
              <SectionLabel
                index="01"
                label="Our Philosophy"
                tagalog="Pilosopiya"
                className="mb-4"
              />
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl leading-tight mb-6 text-warm-charcoal text-balance">
                Wellness is not something you acquire. It is something you return to.
              </h2>
              <div className="w-16 h-px bg-terracotta mb-8" />
              <p className="text-muted-foreground leading-relaxed mb-6">
                ANILA takes its name from <em>anil</em> — the gentle breeze that carries the scent of healing herbs through open windows. Our practice draws from centuries of Filipino healing tradition — hilot, dagdagay, and the restorative power of local botanicals — refined with evidence-based techniques and delivered in a space designed for calm.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                We don&apos;t offer generic spa menus. We offer considered treatments delivered by practitioners who understand why they do what they do. Every session is a conversation between your body and our therapist&apos;s hands.
              </p>
              {/* Three philosophy points with hover scale */}
              <div className="grid grid-cols-3 gap-6">
                {[
                  { icon: Leaf, label: "Rooted First" },
                  { icon: Heart, label: "Practitioner-Led" },
                  { icon: Sparkles, label: "Considered" },
                ].map((item) => (
                  <motion.div
                    key={item.label}
                    className="text-center"
                    whileHover={{ scale: 1.08 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <div className="w-10 h-10 mx-auto mb-3 flex items-center justify-center border border-terracotta/30 rounded-none">
                      <item.icon className="w-4 h-4 text-terracotta" />
                    </div>
                    <p className="text-xs tracking-wider uppercase font-medium text-warm-charcoal">
                      {item.label}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div {...fadeUp} className="relative">
              {/* Decorative background shape behind philosophy image */}
              <div className="absolute -top-8 -right-8 w-40 h-40 bg-olive/8 -z-10 hidden sm:block rounded-none" aria-hidden="true" />
              <div className="absolute -bottom-4 -left-4 w-28 h-28 bg-terracotta/6 -z-10 hidden sm:block rounded-none" aria-hidden="true" />
              <div className="aspect-[4/5] relative overflow-hidden">
                <Image
                  src="/spa/images/spa-experience.png"
                  alt="Guest relaxing in ANILA spa lounge"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 border border-terracotta/30 -z-10 hidden sm:block" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── SIGNATURE TREATMENTS ── */}
      <section className="py-20 sm:py-28 bg-secondary/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-16">
            <p className="text-terracotta text-sm tracking-[0.15em] uppercase mb-4 font-medium">
              Signature Treatments
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-warm-charcoal mb-4">
              What makes ANILA different
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Rooted in Filipino tradition, refined for contemporary practice. These are the treatments our clients return for.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {signatureTreatments.map((treatment, i) => (
              <motion.div
                key={treatment.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="group cursor-pointer card-lift bg-card border border-border/60 overflow-hidden"
                onClick={() => setSelectedTreatment(treatment)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedTreatment(treatment);
                  }
                }}
                aria-label={`View details for ${treatment.name}`}
              >
                <div className="aspect-[3/4] relative overflow-hidden">
                  <Image
                    src={treatment.image || "/spa/images/treatment-room.png"}
                    alt={treatment.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-warm-charcoal/70 via-warm-charcoal/10 to-transparent" />
                  {/* Signature badge overlay */}
                  {treatment.isSignature && (
                    <div className="absolute top-4 left-4">
                      <span className="text-[10px] tracking-widest uppercase text-cream font-medium bg-terracotta/90 px-2.5 py-1">
                        Signature
                      </span>
                    </div>
                  )}
                  {/* Price overlay at bottom */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                    <h3 className="font-serif text-xl text-cream leading-tight">
                      {treatment.name}
                    </h3>
                    <span className="font-medium text-cream text-sm whitespace-nowrap">
                      {formatPrice(treatment.price)}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {treatment.description}
                  </p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1.5 text-muted-foreground">
                      <Clock className="w-3.5 h-3.5" />
                      {formatDuration(treatment.duration)}
                    </span>
                    <span className="text-terracotta text-xs tracking-wider uppercase font-medium">
                      View details →
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div {...fadeUp} className="text-center mt-12">
            <Button
              onClick={() => handleNav("treatments")}
              variant="outline"
              className="border-terracotta text-terracotta hover:bg-terracotta hover:text-white px-8 rounded-none tracking-wider uppercase text-sm"
            >
              All Treatments
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Decorative divider */}
      <SectionDivider />

      {/* ── PACKAGES PREVIEW ── */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div {...fadeUp} className="order-2 lg:order-1">
              <p className="text-terracotta text-sm tracking-[0.15em] uppercase mb-4 font-medium">
                Spa Packages
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-warm-charcoal leading-tight mb-6">
                Time to truly pause
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Our packages are named in Tagalog because the words carry more than their translation. <em>Ginhawa</em> doesn&apos;t just mean comfort — it means the deep relief of being cared for. <em>Galing</em> means both healing and excellence. Each package is designed as a complete experience, not just a collection of treatments.
              </p>
              <div className="space-y-0 mb-8">
                {SPA_PACKAGES.map((pkg, i) => (
                  <div
                    key={pkg.id}
                    className={`flex items-baseline justify-between gap-4 py-4 ${
                      i < SPA_PACKAGES.length - 1 ? "border-b border-border/60" : ""
                    }`}
                  >
                    <div>
                      <h4 className="font-serif text-lg text-warm-charcoal">
                        {pkg.name}
                        <span className="text-muted-foreground font-sans text-sm font-normal ml-2">
                          — {pkg.tagalogMeaning}
                        </span>
                      </h4>
                      <p className="text-xs text-muted-foreground mt-1">
                        {pkg.duration}
                      </p>
                    </div>
                    <span className="text-warm-charcoal font-medium whitespace-nowrap">
                      {formatPrice(pkg.price)}
                    </span>
                  </div>
                ))}
              </div>
              <Button
                onClick={() => handleNav("packages")}
                variant="outline"
                className="border-terracotta text-terracotta hover:bg-terracotta hover:text-white px-8 rounded-none tracking-wider uppercase text-sm"
              >
                View Packages
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </motion.div>

            <motion.div {...fadeUp} className="order-1 lg:order-2">
              <div className="relative">
                <div className="aspect-[3/4] relative overflow-hidden">
                  <Image
                    src="/spa/images/relaxation-lounge.png"
                    alt="ANILA relaxation lounge"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <div className="absolute -top-6 -right-6 w-24 h-24 bg-terracotta/10 -z-10 hidden sm:block" />
                <div className="absolute -bottom-6 -left-6 w-40 h-40 border border-gold/20 -z-10 hidden sm:block" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS (Carousel) ── */}
      <section className="py-20 sm:py-28 bg-warm-charcoal text-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-16">
            <p className="text-terracotta text-sm tracking-[0.15em] uppercase mb-4 font-medium">
              What Clients Say
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-cream">
              In their words
            </h2>
          </motion.div>

          <TestimonialCarousel />
        </div>
      </section>

      {/* ── WELLNESS JOURNAL ── */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <div>
              <p className="text-terracotta text-sm tracking-[0.15em] uppercase mb-4 font-medium">
                Wellness Journal
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-warm-charcoal text-balance">
                From our practice
              </h2>
            </div>
            <button
              onClick={() => handleNav("journal")}
              className="text-terracotta text-xs tracking-wider uppercase font-medium link-underline min-h-[44px] flex items-center"
            >
              All articles →
            </button>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {JOURNAL_ENTRIES.slice(0, 3).map((entry, i) => (
              <motion.button
                key={entry.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                onClick={() => handleNav("journal")}
                className="group text-left card-lift bg-card border border-border/60 overflow-hidden focus-ring"
                aria-label={`Read ${entry.title}`}
              >
                <div className="aspect-[16/10] relative overflow-hidden">
                  <Image
                    src={entry.image}
                    alt={entry.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-[10px] tracking-widest uppercase text-terracotta font-medium border border-terracotta/30 px-2 py-0.5">
                      {entry.category}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {entry.readTime}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg text-warm-charcoal leading-snug mb-3 group-hover:text-terracotta transition-colors line-clamp-2">
                    {entry.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
                    {entry.excerpt}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* ── MEMBERSHIP ── */}
      <section className="py-20 sm:py-28 bg-secondary/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-16">
            <p className="text-terracotta text-sm tracking-[0.15em] uppercase mb-4 font-medium">
              Membership
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-warm-charcoal mb-4">
              For those who return
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Regular clients deserve more than a loyalty card. Our memberships are designed for people who make wellness part of their routine — not an occasional treat.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {MEMBERSHIP_TIERS.map((tier, i) => (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ scale: 1.02, y: -4 }}
                className={`p-6 sm:p-8 bg-card border ${
                  tier.isPopular
                    ? "border-terracotta shadow-lg shadow-terracotta/10"
                    : "border-border/60"
                } relative overflow-hidden`}
              >
                {/* Decorative top-border accent */}
                <div className={`absolute top-0 left-0 right-0 ${
                  tier.isPopular ? "h-1.5 bg-terracotta" : "h-0.5 bg-terracotta/30"
                }`} aria-hidden="true" />
                {/* Subtle gradient background for popular tier */}
                {tier.isPopular && (
                  <div className="absolute inset-0 bg-gradient-to-b from-terracotta/5 to-transparent pointer-events-none" aria-hidden="true" />
                )}
                {tier.isPopular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-terracotta text-cream text-[10px] tracking-widest uppercase px-3 py-1 font-medium shadow-md shadow-terracotta/30">
                    Most Popular
                  </div>
                )}
                <h3 className="font-serif text-2xl text-warm-charcoal mb-1">
                  {tier.name}
                </h3>
                <p className="text-terracotta text-sm italic mb-4">
                  {tier.meaning}
                </p>
                <div className="mb-6">
                  <span className="font-serif text-3xl text-warm-charcoal">
                    {formatPrice(tier.price)}
                  </span>
                  <span className="text-muted-foreground text-sm">/{tier.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {tier.benefits.map((benefit, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="w-1 h-1 rounded-full bg-terracotta shrink-0 mt-2" />
                      {benefit}
                    </li>
                  ))}
                </ul>
                <Button
                  onClick={() => handleNav("contact")}
                  variant={tier.isPopular ? "default" : "outline"}
                  className={`w-full rounded-none text-xs tracking-wider uppercase ${
                    tier.isPopular
                      ? "bg-terracotta hover:bg-terracotta/90 text-white"
                      : "border-terracotta text-terracotta hover:bg-terracotta hover:text-white"
                  }`}
                >
                  Inquire
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── QUICK INFO STRIP ── */}
      <section className="py-16 sm:py-20 border-t border-b border-terracotta/10 mesh-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12 text-center">
            <motion.div {...fadeUp}>
              <div className="w-12 h-px bg-terracotta mx-auto mb-6" />
              <h3 className="font-serif text-2xl sm:text-[1.65rem] text-warm-charcoal mb-3">
                {BRAND.location.name}
              </h3>
              <p className="text-muted-foreground text-base">
                {BRAND.location.floor}, {BRAND.location.area}
              </p>
              <a
                href={BRAND.location.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-terracotta text-base mt-3 hover:underline"
              >
                <MapPin className="w-4 h-4" />
                Get directions
              </a>
            </motion.div>

            {/* Decorative diamond between columns */}
            <div className="hidden sm:flex items-center justify-center" aria-hidden="true">
              <div className="w-1.5 h-1.5 rotate-45 bg-terracotta/30" />
            </div>

            <motion.div {...fadeUp}>
              <div className="w-12 h-px bg-terracotta mx-auto mb-6" />
              <h3 className="font-serif text-2xl sm:text-[1.65rem] text-warm-charcoal mb-3">
                Open Daily
              </h3>
              <p className="text-muted-foreground text-base leading-relaxed">
                Mon–Thu: 10 AM – 9 PM<br />
                Fri–Sat: 10 AM – 10 PM<br />
                Sun: 10 AM – 8 PM
              </p>
            </motion.div>

            {/* Decorative diamond between columns */}
            <div className="hidden sm:flex items-center justify-center" aria-hidden="true">
              <div className="w-1.5 h-1.5 rotate-45 bg-terracotta/30" />
            </div>

            <motion.div {...fadeUp}>
              <div className="w-12 h-px bg-terracotta mx-auto mb-6" />
              <h3 className="font-serif text-2xl sm:text-[1.65rem] text-warm-charcoal mb-3">
                Reservations
              </h3>
              <a
                href={`tel:${BRAND.contact.phone}`}
                className="text-muted-foreground text-base hover:text-terracotta transition-colors"
              >
                {BRAND.contact.phone}
              </a>
              <p className="mt-2">
                <a
                  href={`mailto:${BRAND.contact.email}`}
                  className="text-terracotta text-base hover:underline"
                >
                  {BRAND.contact.email}
                </a>
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── SPA DAY PLANNER ── */}
      <SpaDayPlanner />

      {/* ── BOOKING CTA ── */}
      <section className="py-20 sm:py-28 bg-warm-charcoal text-cream grain-overlay relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            {...fadeUp}
            className="text-center max-w-3xl mx-auto relative"
          >
            {/* Decorative quotation marks */}
            <span className="absolute -top-8 -left-4 sm:-top-10 sm:-left-8 font-serif text-[5rem] sm:text-[7rem] text-cream/10 leading-none select-none pointer-events-none" aria-hidden="true">
              &ldquo;
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-cream mb-6">
              Ready to return to yourself?
            </h2>
            {/* Decorative closing quote */}
            <span className="absolute -bottom-6 -right-2 sm:-bottom-8 sm:-right-6 font-serif text-[5rem] sm:text-[7rem] text-cream/10 leading-none select-none pointer-events-none" aria-hidden="true">
              &rdquo;
            </span>
            <p className="text-cream/60 text-lg mb-10">
              Book online, call us, or message us on Viber or Instagram. We&apos;re here to help you find the right treatment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <Button
                  onClick={() => handleNav("book")}
                  className="bg-terracotta hover:bg-terracotta/90 text-white px-12 py-7 rounded-none text-sm tracking-wider uppercase h-auto shadow-lg shadow-terracotta/20 border border-terracotta/40 min-h-[44px]"
                >
                  Book Online
                </Button>
              </motion.div>
              <Button
                variant="outline"
                asChild
                className="border-cream/30 text-cream hover:bg-cream/10 rounded-none px-12 py-7 text-sm tracking-wider uppercase h-auto min-h-[44px]"
              >
                <a href={`tel:${BRAND.contact.phone}`}>
                  <Phone className="w-4 h-4 mr-2" />
                  Call Us
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
