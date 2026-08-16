"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import { JOURNAL_ENTRIES, TREATMENT_CATEGORIES, type JournalEntry } from "@/lib/spa-data";
import { useNavigation } from "@/lib/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Clock, Search, X, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

const CATEGORIES: ("All" | JournalEntry["category"])[] = [
  "All",
  "Tradition",
  "Skin Care",
  "Wellness",
  "Practice",
  "Local",
];

// Map journal categories to treatment categories for "Related treatments"
const CATEGORY_TO_TREATMENTS: Record<string, string[]> = {
  Tradition: ["hilot-restoration", "hilot-90", "anila-massage"],
  "Skin Care": ["signature-lift", "gentle-glow", "deep-cleanse-facial"],
  Wellness: ["coffee-body-scrub", "bamboo-fusion", "warm-stone-therapy"],
  Practice: ["hilot-restoration", "anila-massage", "deep-tissue"],
  Local: ["hilot-restoration", "coffee-body-scrub", "dagdagay-foot"],
};

function ReadingProgressBar({ activeEntry }: { activeEntry: JournalEntry }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeEntry]);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-terracotta/10">
      <motion.div
        className="h-full bg-terracotta"
        style={{ width: `${progress}%` }}
        transition={{ duration: 0.1 }}
      />
    </div>
  );
}

function DropCap({ text }: { text: string }) {
  const firstChar = text.charAt(0);
  const rest = text.slice(1);
  return (
    <p className="text-foreground text-lg font-serif leading-[1.8]">
      <span className="float-left font-serif text-[3.5em] leading-[0.8] text-terracotta mr-1 mt-1">
        {firstChar}
      </span>
      {rest}
    </p>
  );
}

function RelatedTreatments({ category, onNavigate }: { category: JournalEntry["category"]; onNavigate: () => void }) {
  const treatmentIds = CATEGORY_TO_TREATMENTS[category] || [];
  const treatments = useMemo(() => {
    const all = TREATMENT_CATEGORIES.flatMap((c) => c.treatments);
    return treatmentIds
      .map((id) => all.find((t) => t.id === id))
      .filter(Boolean) as typeof all;
  }, [treatmentIds]);

  if (treatments.length === 0) return null;

  return (
    <div className="mt-12 pt-8 border-t border-border">
      <h3 className="font-serif text-lg text-warm-charcoal mb-4">
        Related treatments
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {treatments.slice(0, 3).map((t) => (
          <div
            key={t.id}
            className="group border border-border/60 p-4 hover:border-terracotta/30 transition-colors cursor-pointer"
            onClick={onNavigate}
          >
            <h4 className="font-serif text-sm text-warm-charcoal group-hover:text-terracotta transition-colors line-clamp-1">
              {t.name}
            </h4>
            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
              {t.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function JournalPage() {
  const { navigate } = useNavigation();
  const [activeEntry, setActiveEntry] = useState<JournalEntry | null>(null);
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [query, setQuery] = useState("");
  const articleRef = useRef<HTMLDivElement>(null);

  const handleNav = (page: Parameters<typeof navigate>[0]) => {
    navigate(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const filtered = useMemo(() => {
    return JOURNAL_ENTRIES.filter((entry) => {
      const matchCat = category === "All" || entry.category === category;
      const matchQuery =
        query.trim() === "" ||
        entry.title.toLowerCase().includes(query.toLowerCase()) ||
        entry.excerpt.toLowerCase().includes(query.toLowerCase());
      return matchCat && matchQuery;
    });
  }, [category, query]);

  const featured = JOURNAL_ENTRIES[0];

  return (
    <div className="overflow-x-clip">
      {/* Header */}
      <section className="pt-24 sm:pt-32 pb-12 sm:pb-16 mesh-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <p className="eyebrow-label mb-4">
              Wellness Journal
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-warm-charcoal leading-tight mb-4 text-balance">
              Notes from the practice
            </h1>
            <p className="text-body text-lg leading-relaxed">
              Essays on Filipino healing traditions, skin care for Manila&rsquo;s
              climate, and what it means to practice wellness with intention.
              Written by our therapists and director.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="tag-pill">Monthly essays</span>
              <span className="tag-pill">Practitioner-written</span>
              <span className="tag-pill">Bilingual EN/TL</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured article */}
      {!activeEntry && (
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.button
              {...fadeUp}
              onClick={() => {
                setActiveEntry(featured);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="group block w-full text-left"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                <div className="aspect-[16/10] relative overflow-hidden">
                  <Image
                    src={featured.image}
                    alt={featured.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute top-4 left-4 bg-terracotta text-cream text-[10px] tracking-widest uppercase px-3 py-1.5 font-medium">
                    Featured
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-[10px] tracking-widest uppercase text-terracotta font-medium bg-terracotta/5 border border-terracotta/20 px-2 py-0.5">
                      {featured.category}
                    </span>
                    <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                      <Clock className="w-3 h-3" />
                      {featured.readTime}
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-warm-charcoal leading-tight mb-4 group-hover:text-terracotta transition-colors text-balance">
                    {featured.title}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-6 line-clamp-3">
                    {featured.excerpt}
                  </p>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="font-medium text-warm-charcoal">
                      {featured.author}
                    </span>
                    <span>·</span>
                    <span>{featured.date}</span>
                  </div>
                </div>
              </div>
            </motion.button>
          </div>
        </section>
      )}

      {/* Article detail view */}
      <AnimatePresence mode="wait">
        {activeEntry ? (
          <motion.article
            key={activeEntry.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="pt-8 sm:pt-12 pb-20"
            ref={articleRef}
          >
            {/* Reading progress bar */}
            <ReadingProgressBar activeEntry={activeEntry} />

            <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
              <button
                onClick={() => {
                  setActiveEntry(null);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="flex items-center gap-2 text-xs tracking-wider uppercase text-muted-foreground hover:text-terracotta transition-colors mb-8 focus-ring"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to journal
              </button>

              {/* Article header */}
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-[10px] tracking-widest uppercase text-terracotta font-medium bg-terracotta/5 border border-terracotta/20 px-2 py-0.5">
                    {activeEntry.category}
                  </span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                    <Clock className="w-3 h-3" />
                    {activeEntry.readTime}
                  </span>
                </div>
                <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-warm-charcoal leading-tight mb-4 text-balance">
                  {activeEntry.title}
                </h1>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <span className="font-medium text-warm-charcoal">
                    {activeEntry.author}
                  </span>
                  <span>·</span>
                  <span>{activeEntry.date}</span>
                </div>
              </div>

              {/* Cover image */}
              <div className="aspect-[16/9] relative overflow-hidden mb-10">
                <Image
                  src={activeEntry.image}
                  alt={activeEntry.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 768px"
                />
              </div>

              {/* Body with drop cap on first paragraph */}
              <div className="space-y-6">
                {activeEntry.body.map((para, i) => (
                  i === 0 ? (
                    <DropCap key={i} text={para} />
                  ) : (
                    <p
                      key={i}
                      className="text-foreground text-base leading-[1.8]"
                    >
                      {para}
                    </p>
                  )
                ))}
              </div>

              {/* Related treatments */}
              <RelatedTreatments
                category={activeEntry.category}
                onNavigate={() => {
                  handleNav("treatments");
                }}
              />

              {/* Footer */}
              <div className="mt-12 pt-8 border-t border-border">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <p className="text-sm text-muted-foreground">
                    Written by{" "}
                    <span className="font-medium text-warm-charcoal">
                      {activeEntry.author}
                    </span>
                  </p>
                  <Button
                    onClick={() => handleNav("book")}
                    className="bg-terracotta hover:bg-terracotta/90 text-white rounded-none text-xs tracking-wider uppercase min-h-[44px]"
                  >
                    Book a session
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>

              {/* More articles */}
              <div className="mt-16">
                <h3 className="font-serif text-xl text-warm-charcoal mb-6">
                  Continue reading
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {JOURNAL_ENTRIES.filter((e) => e.id !== activeEntry.id)
                    .slice(0, 2)
                    .map((entry) => (
                      <button
                        key={entry.id}
                        onClick={() => {
                          setActiveEntry(entry);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="group text-left"
                      >
                        <div className="aspect-[16/10] relative overflow-hidden mb-4">
                          <Image
                            src={entry.image}
                            alt={entry.title}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                            sizes="(max-width: 640px) 100vw, 50vw"
                          />
                        </div>
                        <span className="text-[10px] tracking-widest uppercase text-terracotta font-medium">
                          {entry.category}
                        </span>
                        <h4 className="font-serif text-base text-warm-charcoal leading-snug mt-2 group-hover:text-terracotta transition-colors line-clamp-2">
                          {entry.title}
                        </h4>
                      </button>
                    ))}
                </div>
              </div>
            </div>
          </motion.article>
        ) : (
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Filter bar */}
            <section className="py-8 border-y border-border bg-background sticky top-16 sm:top-20 z-30">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
                  <div className="flex overflow-x-auto gap-1 scrollbar-hide -mx-1 px-1">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setCategory(cat)}
                        className={`px-4 py-2 text-xs sm:text-sm tracking-wide whitespace-nowrap transition-all border -mb-px ${
                          category === cat
                            ? "border-terracotta text-terracotta font-medium bg-terracotta/5"
                            : "border-transparent text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                  <div className="relative sm:w-64 shrink-0 flex items-center gap-2">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                      <input
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search articles…"
                        aria-label="Search journal articles"
                        className="w-full pl-9 pr-9 py-2 text-sm bg-secondary/50 border border-border focus:border-terracotta focus:outline-none transition-colors"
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
                    {/* Filtered results count */}
                    <span className="text-xs text-muted-foreground whitespace-nowrap">
                      {filtered.length} result{filtered.length !== 1 ? "s" : ""}
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* Articles grid */}
            <section className="py-12 sm:py-16">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {filtered.length === 0 ? (
                  <div className="text-center py-20">
                    <p className="font-serif text-2xl text-warm-charcoal mb-2">
                      No articles found
                    </p>
                    <p className="text-muted-foreground text-sm mb-6">
                      Try a different search or category.
                    </p>
                    <button
                      onClick={() => {
                        setQuery("");
                        setCategory("All");
                      }}
                      className="text-terracotta text-sm tracking-wider uppercase hover:underline"
                    >
                      Reset filters
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
                    {filtered.map((entry, i) => {
                      const isFirst = JOURNAL_ENTRIES[0].id === entry.id;
                      // Parse read time for progress indicator
                      const readMin = parseInt(entry.readTime) || 5;
                      return (
                        <motion.button
                          key={entry.id}
                          initial={{ opacity: 0, y: 30 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, margin: "-50px" }}
                          transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                          onClick={() => {
                            setActiveEntry(entry);
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          }}
                          className="group text-left card-lift"
                        >
                          <div className="aspect-[16/10] relative overflow-hidden mb-5">
                            <Image
                              src={entry.image}
                              alt={entry.title}
                              fill
                              className="object-cover transition-transform duration-700 group-hover:scale-105"
                              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            />
                            {/* New badge for most recent article */}
                            {isFirst && (
                              <span className="absolute top-3 left-3 bg-terracotta text-cream text-[9px] tracking-widest uppercase px-2 py-1 font-medium">
                                New
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-3 mb-3">
                            <span className="text-[10px] tracking-widest uppercase text-terracotta font-medium bg-terracotta/5 border border-terracotta/20 px-2 py-0.5">
                              {entry.category}
                            </span>
                            {/* Reading time with mini progress bar */}
                            <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                              <Clock className="w-3 h-3" />
                              {entry.readTime}
                            </span>
                          </div>
                          {/* Reading time progress bar indicator */}
                          <div className="w-full h-0.5 bg-secondary mb-3 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-terracotta/30 rounded-full"
                              style={{ width: `${Math.min((readMin / 8) * 100, 100)}%` }}
                            />
                          </div>
                          <h3 className="font-serif text-lg text-warm-charcoal leading-snug mb-3 group-hover:text-terracotta transition-colors line-clamp-2 text-balance">
                            {entry.title}
                          </h3>
                          <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
                            {entry.excerpt}
                          </p>
                          <div className="mt-4 text-xs text-muted-foreground">
                            <span className="font-medium text-warm-charcoal">
                              {entry.author}
                            </span>{" "}
                            · {entry.date}
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                )}
              </div>
            </section>

            {/* CTA */}
            <section className="py-20 sm:py-28 bg-warm-charcoal text-cream">
              <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
                <div className="mx-auto w-12 h-12 rounded-full border border-cream/20 flex items-center justify-center mb-6">
                  <BookOpen className="w-5 h-5 text-cream/60" />
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl text-cream mb-4 text-balance">
                  Experience the practice in person
                </h2>
                <p className="text-cream/60 mb-8">
                  Reading about wellness is one thing. Feeling it is another.
                  Book a session with one of our practitioners.
                </p>
                <Button
                  onClick={() => handleNav("book")}
                  className="bg-terracotta hover:bg-terracotta/90 text-white px-8 rounded-none text-sm tracking-wider uppercase min-h-[44px]"
                >
                  Book a session
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </section>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
