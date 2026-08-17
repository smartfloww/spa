"use client";

import {
  SPA_PACKAGES,
  BRAND,
  GIFT_CARD_DENOMINATIONS,
  type GiftCardDenomination,
} from "@/lib/spa-data";
import { formatPrice, useCurrency } from "@/lib/currency";
import { useNavigation } from "@/lib/navigation";
import { Button } from "@/components/ui/button";
import { Clock, Check, ArrowRight, Star, Gift } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";
import { GiftCardModal } from "./GiftCardModal";
import { ShareButtons } from "./ShareButtons";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export function PackagesPage() {
  const { navigate } = useNavigation();
  // Subscribe so all formatPrice calls re-render when currency changes
  useCurrency();
  const [selectedPkg, setSelectedPkg] = useState<string | null>(null);
  const [giftCardOpen, setGiftCardOpen] = useState(false);
  const [giftCardDenom, setGiftCardDenom] = useState<GiftCardDenomination | null>(null);
  const [showStickyBook, setShowStickyBook] = useState(false);

  // Sticky book button visibility for detail view
  useEffect(() => {
    if (!selectedPkg) return;
    const handleScroll = () => {
      setShowStickyBook(window.scrollY > 600);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [selectedPkg]);

  const handleNav = (page: Parameters<typeof navigate>[0]) => {
    navigate(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openGiftCard = (denom?: GiftCardDenomination) => {
    setGiftCardDenom(denom ?? null);
    setGiftCardOpen(true);
  };

  const selectedPkgData = selectedPkg ? SPA_PACKAGES.find((p) => p.id === selectedPkg) : null;

  return (
    <div className="overflow-x-clip">
      <GiftCardModal
        key={`gc-${giftCardOpen ? "open" : "closed"}-${giftCardDenom?.amount ?? "none"}`}
        open={giftCardOpen}
        onClose={() => setGiftCardOpen(false)}
        initialDenomination={giftCardDenom}
      />

      {/* Header */}
      <section className="pt-24 sm:pt-32 pb-12 sm:pb-16 mesh-cream relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="eyebrow-label mb-4">
              Spa Packages
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-warm-charcoal leading-tight mb-4 text-balance">
              Time to truly pause
            </h1>
            <p className="text-body max-w-2xl text-lg leading-relaxed">
              Our packages are named in Tagalog because the words carry more than
              their translation. Each is designed as a complete experience — not
              just a collection of treatments.
            </p>
            {/* Decorative tagline chip — adds visual interest and clarifies offerings */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="tag-pill">Half-day rituals</span>
              <span className="tag-pill">Couples welcome</span>
              <span className="tag-pill">Member discounts</span>
              <span className="tag-pill">From ₱6,500</span>
            </div>
          </motion.div>
        </div>
        {/* Decorative side panel */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-72 h-72 hidden xl:block opacity-30 pointer-events-none">
          <div className="absolute inset-0 dot-pattern" />
        </div>
      </section>

      {/* Package Detail (expanded) */}
      {selectedPkg && selectedPkgData && (
        <section className="pb-12 sm:pb-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-secondary/50 p-8 sm:p-12 lg:p-16 relative overflow-hidden"
            >
              {/* Decorative texture pattern */}
              <div className="absolute inset-0 opacity-[0.03]" style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
                backgroundSize: '24px 24px',
              }} />

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
                <div>
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <Image
                      src={selectedPkgData.image}
                      alt={selectedPkgData.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                </div>
                <div>
                  <button
                    onClick={() => setSelectedPkg(null)}
                    className="text-xs text-muted-foreground hover:text-terracotta transition-colors mb-6 tracking-wider uppercase min-h-[44px] flex items-center focus-ring"
                  >
                    ← Back to all packages
                  </button>
                  <h2 className="font-serif text-3xl sm:text-4xl text-warm-charcoal mb-2">
                    {selectedPkgData.name}
                  </h2>
                  <p className="text-terracotta text-sm mb-1">
                    <em>{selectedPkgData.tagalogName}</em> — {selectedPkgData.tagalogMeaning}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4" />
                      {selectedPkgData.duration}
                    </span>
                    <span className="text-2xl font-serif text-warm-charcoal font-medium">
                      {formatPrice(selectedPkgData.price)}
                    </span>
                  </div>
                  <div className="w-12 h-px bg-terracotta mb-6" />
                  <p className="text-muted-foreground leading-relaxed mb-8">
                    {selectedPkgData.description}
                  </p>
                  <h4 className="text-sm font-medium tracking-wider uppercase mb-4 text-warm-charcoal">
                    What&rsquo;s included
                  </h4>
                  {/* Numbered inclusion list with connecting lines */}
                  <ul className="space-y-0 mb-8">
                    {selectedPkgData.inclusions.map((inc, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm text-muted-foreground relative"
                      >
                        {/* Number circle with connecting line */}
                        <div className="flex flex-col items-center shrink-0">
                          <span className="w-6 h-6 rounded-full border border-terracotta/30 flex items-center justify-center text-[10px] text-terracotta font-medium">
                            {i + 1}
                          </span>
                          {i < selectedPkgData.inclusions.length - 1 && (
                            <div className="w-px h-4 bg-terracotta/15" />
                          )}
                        </div>
                        <span className="pt-0.5">{inc}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    onClick={() => handleNav("book")}
                    className="bg-terracotta hover:bg-terracotta/90 text-white px-8 rounded-none text-sm tracking-wider uppercase min-h-[44px]"
                  >
                    Book {selectedPkgData.name}
                  </Button>
                  <div className="mt-6">
                    <ShareButtons
                      title={selectedPkgData.name}
                      description={selectedPkgData.description}
                      variant="inline"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Sticky floating book button (desktop only) */}
      {showStickyBook && selectedPkgData && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-6 right-6 z-40 hidden lg:block"
        >
          <Button
            onClick={() => handleNav("book")}
            className="bg-terracotta hover:bg-terracotta/90 text-white px-6 rounded-none text-sm tracking-wider uppercase shadow-lg min-h-[44px]"
          >
            Book {selectedPkgData.name}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </motion.div>
      )}

      {/* Package Grid */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
            {SPA_PACKAGES.map((pkg, i) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-card border border-border/60 overflow-hidden card-lift relative"
              >
                {/* Numbered overlay */}
                <div className="absolute top-4 right-4 z-10 font-serif text-6xl text-terracotta/[0.07] leading-none select-none pointer-events-none">
                  {String(i + 1).padStart(2, "0")}
                </div>

                {/* Hover gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-terracotta/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-10" />

                <div className="aspect-[16/9] relative overflow-hidden">
                  <Image
                    src={pkg.image}
                    alt={pkg.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-warm-charcoal/60 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    {pkg.isPopular && (
                      <span className="inline-flex items-center gap-1 bg-terracotta text-white text-[10px] tracking-widest uppercase px-2 py-1 mb-2 animate-pulse">
                        <Star className="w-3 h-3 fill-current" />
                        Most Popular
                      </span>
                    )}
                    <h3 className="font-serif text-2xl sm:text-3xl text-cream">
                      {pkg.name}
                    </h3>
                    <p className="text-cream/60 text-sm mt-1">
                      <em>{pkg.tagalogMeaning}</em>
                    </p>
                  </div>
                </div>
                <div className="p-6 sm:p-8">
                  <div className="flex items-center justify-between mb-4">
                    <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      {pkg.duration}
                    </span>
                    <span className="font-serif text-2xl text-warm-charcoal">
                      {formatPrice(pkg.price)}
                    </span>
                  </div>
                  <p className="text-body text-sm leading-relaxed mb-6 line-clamp-4">
                    {pkg.description}
                  </p>
                  <div className="flex gap-3">
                    <Button
                      onClick={() => setSelectedPkg(pkg.id)}
                      variant="outline"
                      className="btn-outline-brand rounded-none text-xs tracking-wider uppercase min-h-[44px]"
                    >
                      View Details
                    </Button>
                    <Button
                      onClick={() => handleNav("book")}
                      className="bg-terracotta hover:bg-terracotta/90 text-white rounded-none text-xs tracking-wider uppercase min-h-[44px]"
                    >
                      Book Now
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gift Certificates */}
      <motion.section
        {...fadeUp}
        className="py-20 sm:py-28 bg-warm-charcoal text-cream grain-overlay"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative z-10">
              <p className="text-terracotta text-sm tracking-[0.15em] uppercase mb-4 font-medium">
                Gift Certificates
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-cream leading-tight mb-6 text-balance">
                Give the gift of returning to oneself
              </h2>
              <p className="text-cream/60 leading-relaxed mb-6">
                Available for any treatment or package, or in custom amounts.
                Beautifully presented and valid for 6 months from purchase.
              </p>

              {/* Gift card CSS illustration */}
              <div className="mb-8 flex justify-center lg:justify-start">
                <div className="relative w-64 h-40 border-2 border-cream/20 rounded-sm overflow-hidden bg-warm-charcoal/80">
                  {/* Decorative border */}
                  <div className="absolute inset-2 border border-cream/10 rounded-sm" />
                  {/* Inner content */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-serif text-cream/30 text-xs tracking-[0.2em] uppercase">ANILA</span>
                    <span className="font-serif text-cream/50 text-2xl mt-1">Gift Card</span>
                    <div className="w-12 h-px bg-terracotta/40 my-2" />
                    <span className="text-terracotta/60 text-[10px] tracking-widest uppercase">Return to yourself</span>
                  </div>
                  {/* Corner accents */}
                  <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-cream/15" />
                  <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-cream/15" />
                  <div className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-cream/15" />
                  <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-cream/15" />
                </div>
              </div>

              {/* Denomination suggestions */}
              <div className="mb-8">
                <p className="text-cream/40 text-xs tracking-wider uppercase mb-3">
                  Suggested amounts
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {GIFT_CARD_DENOMINATIONS.map((denom, dIdx) => (
                    <button
                      key={denom.amount}
                      onClick={() => openGiftCard(denom)}
                      className="group border border-cream/20 hover:border-terracotta px-4 py-3 text-left transition-all focus-ring relative overflow-hidden hover:scale-[1.02] active:scale-[0.98]"
                    >
                      {/* Most Popular indicator on middle denomination */}
                      {dIdx === 1 && (
                        <span className="absolute top-1 right-1 text-[8px] tracking-widest uppercase text-terracotta/70 font-medium">
                          Popular
                        </span>
                      )}
                      <span className="font-serif text-lg text-cream group-hover:text-terracotta transition-colors">
                        {formatPrice(denom.amount)}
                      </span>
                      <span className="block text-cream/40 text-xs mt-0.5">
                        {denom.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button
                  onClick={() => openGiftCard()}
                  className="bg-terracotta hover:bg-terracotta/90 text-white rounded-none text-sm tracking-wider uppercase min-h-[44px]"
                >
                  <Gift className="w-4 h-4 mr-2" />
                  Purchase Gift Card
                </Button>
                <Button
                  onClick={() => handleNav("contact")}
                  variant="outline"
                  className="border-cream/30 text-cream hover:bg-cream/10 rounded-none text-sm tracking-wider uppercase min-h-[44px]"
                >
                  Inquire
                </Button>
              </div>
            </div>
            <div className="aspect-[4/3] relative overflow-hidden">
              <Image
                src="/spa/images/spa-products.png"
                alt="ANILA gift certificate and spa products"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </motion.section>

      {/* Final CTA */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-2xl sm:text-3xl text-warm-charcoal mb-4 text-balance">
            Need help choosing?
          </h2>
          <p className="text-muted-foreground mb-8">
            Call us at {BRAND.contact.phone} or message us on Viber — we&apos;ll
            help you find the right package.
          </p>
          <Button
            onClick={() => handleNav("book")}
            className="bg-terracotta hover:bg-terracotta/90 text-white px-8 rounded-none text-sm tracking-wider uppercase min-h-[44px]"
          >
            Book Now
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </section>
    </div>
  );
}
