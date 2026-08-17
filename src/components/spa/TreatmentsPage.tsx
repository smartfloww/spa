"use client";

import {
  TREATMENT_CATEGORIES,
  ALL_TREATMENTS,
  formatPrice as formatPricePHP,
  formatDuration,
  type Treatment,
} from "@/lib/spa-data";
import { useNavigation } from "@/lib/navigation";
import { useUIStore } from "@/lib/ui-store";
import { useCurrency, formatPrice } from "@/lib/currency";
import { useRecentlyViewed } from "@/hooks/use-recently-viewed";
import { Clock, ChevronDown, ArrowRight, Check, Search, X, Columns3, Sparkles, SearchX, Wand2, History, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useMemo, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { TreatmentModal } from "./TreatmentModal";
import { TreatmentComparison } from "./TreatmentComparison";
import { WishlistButton } from "./WishlistButton";

function TreatmentCard({
  treatment,
  onBook,
  onView,
}: {
  treatment: Treatment;
  onBook: () => void;
  onView: (t: Treatment) => void;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="group border-b border-border/60 py-8 first:pt-0 relative pl-4 before:absolute before:left-0 before:top-8 before:bottom-2 first:before:top-0 before:w-[3px] before:bg-terracotta/70 before:rounded-full">
      <div className="flex flex-col sm:flex-row gap-6">
        {/* Image */}
        {treatment.image && (
          <button
            onClick={() => onView(treatment)}
            className="w-full sm:w-40 lg:w-56 shrink-0 focus-ring block"
            aria-label={`View ${treatment.name} details`}
          >
            <div className="aspect-[4/3] sm:aspect-square relative overflow-hidden">
              <Image
                src={treatment.image}
                alt={treatment.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 160px, 224px"
              />
            </div>
          </button>
        )}

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4 mb-2">
            <div>
              <button
                onClick={() => onView(treatment)}
                className="text-left focus-ring"
              >
                <h3 className="font-serif text-xl text-warm-charcoal group-hover:text-terracotta transition-colors">
                  {treatment.name}
                  {treatment.subtitle && (
                    <span className="font-sans text-xs font-medium text-terracotta ml-2 uppercase tracking-wider">
                      {treatment.subtitle}
                    </span>
                  )}
                </h3>
              </button>
              {treatment.isSignature && !treatment.subtitle && (
                <span className="inline-flex items-center gap-1 text-[10px] tracking-widest uppercase text-terracotta font-medium border border-terracotta/30 px-2 py-0.5 mt-1">
                  <Sparkles className="w-3 h-3" />
                  Signature
                </span>
              )}
            </div>
            <span className="font-serif text-lg text-warm-charcoal whitespace-nowrap bg-terracotta/5 px-3 py-1 rounded-sm border border-terracotta/10">
              {formatPrice(treatment.price)}
            </span>
          </div>

          <p className="text-sm text-muted-foreground flex items-center gap-2 mb-3">
            <Clock className="w-3.5 h-3.5" />
            {formatDuration(treatment.duration)}
          </p>

          <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3 sm:line-clamp-2">
            {treatment.description}
          </p>

          {/* Expandable Benefits */}
          {treatment.benefits && treatment.benefits.length > 0 && (
            <button
              onClick={() => setExpanded(!expanded)}
              className="flex items-center gap-1 text-xs text-terracotta hover:text-terracotta/80 transition-colors mb-3 min-h-[44px] focus-ring"
              aria-expanded={expanded}
            >
              {expanded ? "Hide details" : "View details"}
              <ChevronDown
                className={`w-3 h-3 transition-transform ${
                  expanded ? "rotate-180" : ""
                }`}
              />
            </button>
          )}

          <AnimatePresence>
            {expanded && treatment.benefits && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4 bg-terracotta/[0.03] -mx-2 px-3 py-3 rounded-sm border-l-2 border-terracotta/20">
                  {treatment.benefits.map((benefit, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2 text-xs text-muted-foreground"
                    >
                      <Check className="w-3 h-3 text-terracotta/60 shrink-0" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex flex-wrap gap-2">
            <Button
              onClick={onBook}
              className="bg-terracotta hover:bg-terracotta/90 text-white rounded-none text-xs tracking-wider uppercase min-h-[44px]"
            >
              Book This
            </Button>
            <Button
              onClick={() => onView(treatment)}
              variant="outline"
              className="border-border text-warm-charcoal hover:bg-secondary rounded-none text-xs tracking-wider uppercase min-h-[44px]"
            >
              View Details
            </Button>
            <WishlistButton
              treatmentId={treatment.id}
              variant="pill"
              className="ml-auto"
              ariaLabel={`Save ${treatment.name} to wishlist`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function TreatmentsPage() {
  const { navigate } = useNavigation();
  const setQuizOpen = useUIStore((s) => s.setQuizOpen);
  const currency = useCurrency();
  const recentlyViewed = useRecentlyViewed();
  const [activeCategory, setActiveCategory] = useState(
    TREATMENT_CATEGORIES[0].id
  );
  const [selectedTreatment, setSelectedTreatment] = useState<Treatment | null>(null);
  const [query, setQuery] = useState("");
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [maxDuration, setMaxDuration] = useState<number | null>(null);
  const [showComparison, setShowComparison] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  // Refs for sliding tab indicator
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });

  useEffect(() => {
    const idx = TREATMENT_CATEGORIES.findIndex((c) => c.id === activeCategory);
    const btn = tabRefs.current[idx];
    if (btn) {
      const parent = btn.parentElement;
      if (parent) {
        setIndicatorStyle({
          left: btn.offsetLeft,
          width: btn.offsetWidth,
        });
      }
    }
  }, [activeCategory]);

  const handleNav = (page: Parameters<typeof navigate>[0]) => {
    navigate(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBookTreatment = (t: Treatment) => {
    void t;
    handleNav("book");
  };

  const currentCategory = TREATMENT_CATEGORIES.find(
    (c) => c.id === activeCategory
  );

  const filteredTreatments = useMemo(() => {
    if (!currentCategory) return [];
    return currentCategory.treatments.filter((t) => {
      const matchQuery =
        query.trim() === "" ||
        t.name.toLowerCase().includes(query.toLowerCase()) ||
        t.description.toLowerCase().includes(query.toLowerCase());
      const matchPrice = maxPrice === null || t.price <= maxPrice;
      const matchDuration =
        maxDuration === null ||
        (maxDuration === 60 && t.duration <= 60) ||
        (maxDuration === 90 && t.duration > 60 && t.duration <= 90) ||
        (maxDuration === 91 && t.duration > 90);
      return matchQuery && matchPrice && matchDuration;
    });
  }, [currentCategory, query, maxPrice, maxDuration]);

  const totalTreatments = TREATMENT_CATEGORIES.reduce(
    (n, c) => n + c.treatments.length,
    0
  );

  return (
    <div className="overflow-x-clip">
      <TreatmentModal
        treatment={selectedTreatment}
        onClose={() => setSelectedTreatment(null)}
        onBook={handleBookTreatment}
      />

      <TreatmentComparison
        isOpen={showComparison}
        onClose={() => setShowComparison(false)}
        onBook={handleBookTreatment}
      />

      {/* Header */}
      <section className="pt-24 sm:pt-28 pb-8 sm:pb-10 mesh-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="eyebrow-label mb-4">
              Treatment Menu
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-warm-charcoal leading-tight mb-4 text-balance">
              Our Treatments
            </h1>
            <p className="text-body max-w-2xl text-lg leading-relaxed">
              Every treatment at ANILA is designed with intention. We don&rsquo;t
              offer a generic spa menu — we offer considered care for specific
              needs.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="tag-pill">17 treatments</span>
              <span className="tag-pill">Filipino-led</span>
              <span className="tag-pill">From ₱1,200</span>
              <span className="tag-pill">30–90 min sessions</span>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                onClick={() => setQuizOpen(true)}
                className="inline-flex items-center gap-2 bg-terracotta text-white hover:bg-terracotta/90 rounded-none text-xs tracking-wider uppercase px-5 py-2.5 transition-colors min-h-[44px] shadow-sm shadow-terracotta/20"
              >
                <Wand2 className="w-3.5 h-3.5" />
                Find Your Treatment
              </button>
              <button
                onClick={() => setShowComparison(true)}
                className="btn-outline-brand inline-flex items-center gap-2 rounded-none text-xs tracking-wider uppercase px-5 py-2.5 min-h-[44px]"
              >
                <Columns3 className="w-3.5 h-3.5" />
                Compare Treatments
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Category Tabs with sliding indicator */}
      <section className="sticky top-16 sm:top-20 z-30 bg-background/95 backdrop-blur-md border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative flex overflow-x-auto -mb-px gap-0 scrollbar-hide">
            {/* Mobile gradient fade on right edge */}
            <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-background/95 to-transparent z-10 sm:hidden" />
            {TREATMENT_CATEGORIES.map((category, idx) => (
              <button
                key={category.id}
                ref={(el) => { tabRefs.current[idx] = el; }}
                onClick={() => setActiveCategory(category.id)}
                className={`relative px-4 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm tracking-wide whitespace-nowrap transition-colors border-b-2 -mb-px min-h-[44px] focus-ring inline-flex items-center gap-1.5 ${
                  activeCategory === category.id
                    ? "border-transparent text-terracotta font-medium"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                <span>{category.name}</span>
                <span className={`inline-flex items-center justify-center text-[10px] px-1.5 py-0.5 rounded-full leading-none ${
                  activeCategory === category.id
                    ? "bg-terracotta/15 text-terracotta"
                    : "bg-secondary text-muted-foreground"
                }`}>
                  {category.treatments.length}
                </span>
              </button>
            ))}
            {/* Sliding indicator */}
            <motion.div
              className="absolute bottom-0 h-0.5 bg-terracotta rounded-full"
              animate={{
                left: indicatorStyle.left,
                width: indicatorStyle.width,
              }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
          </div>
        </div>
      </section>

      {/* Search + price filter */}
      <section className="py-6 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
            <div className="relative sm:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                placeholder="Search treatments…"
                aria-label="Search treatments"
                className={`w-full pl-9 pr-9 py-2.5 text-sm bg-secondary/50 border transition-all min-h-[44px] ${
                  searchFocused
                    ? "border-terracotta outline-none ring-2 ring-terracotta/20"
                    : "border-border focus:border-terracotta focus:outline-none"
                }`}
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-xs text-muted-foreground tracking-wider uppercase">
                Max price
              </span>
              <div className="flex gap-1.5">
                {[null, 1500, 2500, 5000].map((p) => (
                  <button
                    key={p === null ? "all" : p}
                    onClick={() => setMaxPrice(p)}
                    className={`px-3 py-1.5 text-xs tracking-wide border transition-colors min-h-[36px] flex items-center ${
                      maxPrice === p
                        ? "border-terracotta text-terracotta bg-terracotta/5 font-medium"
                        : "border-border text-muted-foreground hover:border-terracotta/50"
                    }`}
                  >
                    {p === null ? "All" : `≤ ${formatPrice(p)}`}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Duration filter chips — quick filter by session length */}
          <div className="mt-4 flex items-center gap-3 flex-wrap">
            <span className="text-xs text-muted-foreground tracking-wider uppercase">
              Duration
            </span>
            <div className="flex gap-1.5 flex-wrap">
              {[
                { label: "Any", value: null },
                { label: "≤ 60 min", value: 60 },
                { label: "60–90 min", value: 90 },
                { label: "Extended (90+)", value: 91 },
              ].map((d) => (
                <button
                  key={d.label}
                  onClick={() => setMaxDuration(d.value)}
                  className={`px-3 py-1.5 text-xs tracking-wide border transition-colors min-h-[36px] flex items-center ${
                    maxDuration === d.value
                      ? "border-olive text-olive bg-olive/5 font-medium"
                      : "border-border text-muted-foreground hover:border-olive/50"
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Treatments List */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {currentCategory && (
            <motion.div
              key={currentCategory.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                <p className="text-muted-foreground max-w-2xl">
                  {currentCategory.description}
                </p>
                <p className="text-xs text-muted-foreground whitespace-nowrap">
                  {filteredTreatments.length} of {currentCategory.treatments.length} treatment
                  {currentCategory.treatments.length !== 1 ? "s" : ""}
                  {totalTreatments > 0 && ` · ${totalTreatments} total`}
                </p>
              </div>

              {filteredTreatments.length === 0 ? (
                <div className="text-center py-20">
                  <div className="mx-auto w-16 h-16 rounded-full bg-terracotta/10 flex items-center justify-center mb-4">
                    <SearchX className="w-7 h-7 text-terracotta/60" />
                  </div>
                  <p className="font-serif text-xl text-warm-charcoal mb-2">
                    No treatments match
                  </p>
                  <p className="text-muted-foreground text-sm mb-6">
                    Try a different search or price filter.
                  </p>
                  <button
                    onClick={() => {
                      setQuery("");
                      setMaxPrice(null);
                      setMaxDuration(null);
                    }}
                    className="text-terracotta text-sm tracking-wider uppercase hover:underline"
                  >
                    Reset filters
                  </button>
                </div>
              ) : (
                <div>
                  {filteredTreatments.map((treatment) => (
                    <TreatmentCard
                      key={treatment.id}
                      treatment={treatment}
                      onBook={() => handleNav("book")}
                      onView={(t) => {
                        setSelectedTreatment(t);
                        recentlyViewed.track(t.id);
                      }}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </div>
      </section>

      {/* Editorial Image Strip with parallax and hover overlay */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-1">
        {[
          { src: "/spa/images/hilot-massage.png", alt: "Hilot massage treatment", label: "Hilot" },
          { src: "/spa/images/facial-treatment.png", alt: "Facial treatment", label: "Facial" },
          { src: "/spa/images/body-scrub.png", alt: "Body scrub treatment", label: "Body" },
          { src: "/spa/images/bamboo-stones.png", alt: "Warm bamboo massage", label: "Bamboo" },
        ].map((img, i) => (
          <motion.div
            key={i}
            initial={{ y: 0 }}
            whileInView={{ y: -8 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 1.2, ease: "easeOut" as const }}
            className="aspect-[4/3] relative overflow-hidden group"
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 1024px) 50vw, 25vw"
            />
            {/* Hover overlay */}
            <div className="absolute inset-0 bg-terracotta/0 group-hover:bg-terracotta/20 transition-colors duration-500" />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <span className="text-white font-serif text-lg tracking-wider uppercase drop-shadow-lg">
                {img.label}
              </span>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Recently Viewed Treatments */}
      {recentlyViewed.ids.length > 0 && (
        <section className="py-12 sm:py-16 border-t border-border bg-secondary/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <History className="w-4 h-4 text-terracotta" />
                <h2 className="font-serif text-xl sm:text-2xl text-warm-charcoal">
                  Recently viewed
                </h2>
              </div>
              <button
                onClick={recentlyViewed.clear}
                className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-terracotta transition-colors min-h-[36px]"
              >
                <Trash2 className="w-3 h-3" />
                Clear
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {recentlyViewed.ids
                .map((id) => ALL_TREATMENTS.find((t) => t.id === id))
                .filter((t): t is Treatment => Boolean(t))
                .slice(0, 6)
                .map((t) => (
                  <button
                    key={t.id}
                    onClick={() => {
                      setSelectedTreatment(t);
                      recentlyViewed.track(t.id);
                    }}
                    className="group text-left focus-ring"
                  >
                    {t.image && (
                      <div className="aspect-[4/3] relative overflow-hidden mb-2">
                        <Image
                          src={t.image}
                          alt={t.name}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-warm-charcoal/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    )}
                    <h3 className="font-serif text-sm text-warm-charcoal group-hover:text-terracotta transition-colors line-clamp-1">
                      {t.name}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {formatPrice(t.price)}
                    </p>
                  </button>
                ))}
            </div>
            {currency.code !== "PHP" && (
              <p className="mt-4 text-[11px] text-muted-foreground">
                Prices shown in {currency.code}. Indicative rate only — final charge is in Philippine Peso (₱).
              </p>
            )}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-16 sm:py-20 text-center bg-secondary/50 relative overflow-hidden">
        {/* Decorative dot pattern */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, currentColor 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 text-terracotta text-xs tracking-widest uppercase mb-4">
            <span className="w-8 h-px bg-terracotta/40" />
            Need a hand?
            <span className="w-8 h-px bg-terracotta/40" />
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl text-warm-charcoal mb-4 text-balance">
            Not sure which treatment is right for you?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Take our 30-second quiz for a personalised shortlist — or call us on
            Viber and our team will help you choose based on how your body feels today.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              onClick={() => setQuizOpen(true)}
              className="bg-terracotta hover:bg-terracotta/90 text-white px-8 rounded-none text-sm tracking-wider uppercase min-h-[44px]"
            >
              <Wand2 className="w-4 h-4 mr-2" />
              Take the Quiz
            </Button>
            <Button
              onClick={() => handleNav("book")}
              variant="outline"
              className="border-warm-charcoal/30 text-warm-charcoal hover:bg-warm-charcoal hover:text-cream px-8 rounded-none text-sm tracking-wider uppercase min-h-[44px]"
            >
              Book a Consultation
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
