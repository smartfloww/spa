"use client";

import { type Treatment, formatDuration } from "@/lib/spa-data";
import { formatPrice, useCurrency } from "@/lib/currency";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, Clock, Check, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";
import { ShareButtons } from "./ShareButtons";
import { WishlistButton } from "./WishlistButton";

interface TreatmentModalProps {
  treatment: Treatment | null;
  onClose: () => void;
  onBook: (treatment: Treatment) => void;
}

export function TreatmentModal({ treatment, onClose, onBook }: TreatmentModalProps) {
  // Subscribe so price re-renders when currency changes
  useCurrency();
  // Lock body scroll while modal is open
  useEffect(() => {
    if (treatment) {
      const original = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = original;
      };
    }
  }, [treatment]);

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (treatment) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [treatment, onClose]);

  return (
    <AnimatePresence>
      {treatment && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center">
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
            className="relative bg-background w-full sm:max-w-3xl max-h-[92vh] sm:max-h-[88vh] overflow-y-auto sm:rounded-none shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="treatment-modal-title"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-11 h-11 flex items-center justify-center bg-background/80 backdrop-blur-sm hover:bg-background text-warm-charcoal transition-colors focus-ring"
              aria-label="Close treatment details"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Hero image */}
            {treatment.image && (
              <div className="relative aspect-[16/9] sm:aspect-[2/1] w-full overflow-hidden">
                <Image
                  src={treatment.image}
                  alt={treatment.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 768px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-warm-charcoal/70 via-warm-charcoal/10 to-transparent" />
                {treatment.isSignature && (
                  <div className="absolute top-4 left-4 flex items-center gap-1.5 bg-terracotta text-cream text-[10px] tracking-widest uppercase px-3 py-1.5 font-medium">
                    <Sparkles className="w-3 h-3" />
                    Signature
                  </div>
                )}
                <div className="absolute bottom-4 left-4 right-4">
                  <h2
                    id="treatment-modal-title"
                    className="font-serif text-2xl sm:text-3xl text-cream leading-tight"
                  >
                    {treatment.name}
                  </h2>
                  {treatment.subtitle && (
                    <p className="text-cream/70 text-xs tracking-widest uppercase mt-1">
                      {treatment.subtitle}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Body */}
            <div className="p-6 sm:p-10">
              {/* Quick facts */}
              <div className="flex flex-wrap items-center gap-x-8 gap-y-3 mb-6 pb-6 border-b border-border">
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-terracotta" />
                  <span className="text-muted-foreground">Duration</span>
                  <span className="font-medium text-warm-charcoal">
                    {formatDuration(treatment.duration)}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-muted-foreground">Price</span>
                  <span className="font-serif text-xl text-warm-charcoal">
                    {formatPrice(treatment.price)}
                  </span>
                </div>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h3 className="text-xs tracking-widest uppercase text-terracotta font-medium mb-3">
                  About this treatment
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {treatment.description}
                </p>
              </div>

              {/* Benefits */}
              {treatment.benefits && treatment.benefits.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-xs tracking-widest uppercase text-terracotta font-medium mb-4">
                    What to expect
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {treatment.benefits.map((benefit, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm text-foreground"
                      >
                        <span className="w-5 h-5 rounded-full bg-terracotta/10 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-terracotta" />
                        </span>
                        <span className="leading-relaxed">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Good to know */}
              <div className="bg-secondary/50 p-5 sm:p-6 mb-8">
                <h4 className="text-xs tracking-widest uppercase text-warm-charcoal font-medium mb-2">
                  Good to know
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Please arrive 15 minutes before your appointment to settle in.
                  We provide robes, slippers, and any needed disposables. Let us
                  know of any health conditions or pregnancy at the time of
                  booking so we can prepare appropriately.
                </p>
              </div>

              {/* Share */}
              <div className="mb-6 pt-6 border-t border-border">
                <ShareButtons
                  title={treatment.name}
                  description={treatment.description}
                  variant="inline"
                />
              </div>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  onClick={() => {
                    onBook(treatment);
                    onClose();
                  }}
                  className="bg-terracotta hover:bg-terracotta/90 text-white px-8 rounded-none text-sm tracking-wider uppercase flex-1 sm:flex-initial min-h-[44px]"
                >
                  Book this treatment
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Button
                  onClick={onClose}
                  variant="outline"
                  className="border-border text-warm-charcoal hover:bg-secondary rounded-none text-sm tracking-wider uppercase min-h-[44px]"
                >
                  Close
                </Button>
              </div>
              {/* Wishlist save (alternative to booking now) */}
              {treatment && (
                <div className="mt-4 flex justify-center">
                  <WishlistButton
                    treatmentId={treatment.id}
                    variant="pill"
                    ariaLabel={treatment ? `Save ${treatment.name} to wishlist` : "Save to wishlist"}
                  />
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
