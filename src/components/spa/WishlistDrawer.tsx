"use client";

import { useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Heart, Trash2, ArrowRight, Clock } from "lucide-react";
import { useWishlist } from "@/lib/wishlist";
import { useUIStore } from "@/lib/ui-store";
import { ALL_TREATMENTS, formatDuration } from "@/lib/spa-data";
import { useCurrency, formatPrice } from "@/lib/currency";
import { useNavigation } from "@/lib/navigation";
import { useTranslation } from "@/lib/i18n";
import Image from "next/image";

/**
 * Slide-in drawer showing all wishlist treatments.
 * Reads `open` state from the shared UI store.
 */
export function WishlistDrawer() {
  const open = useUIStore((s) => s.wishlistOpen);
  const setWishlistOpen = useUIStore((s) => s.setWishlistOpen);
  const onClose = () => setWishlistOpen(false);

  const wishlist = useWishlist();
  const { navigate } = useNavigation();
  const t = useTranslation();
  // Subscribe to currency so prices re-render
  useCurrency();

  // Lock body scroll when open
  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  // Resolve treatments from IDs (preserve insertion order from wishlist array)
  const items = useMemo(() => {
    return wishlist.ids
      .map((id) => ALL_TREATMENTS.find((tt) => tt.id === id))
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
  }, [wishlist.ids]);

  const totalPrice = items.reduce((sum, t) => sum + t.price, 0);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[70] bg-warm-charcoal/50 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 280 }}
            className="fixed top-0 right-0 bottom-0 z-[71] w-full max-w-md bg-background shadow-2xl flex flex-col"
            role="dialog"
            aria-label="Saved treatments"
            aria-modal="true"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 h-16 border-b border-border bg-warm-charcoal text-cream">
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 fill-terracotta text-terracotta" />
                <span className="font-serif text-lg">Saved Treatments</span>
                <span className="text-cream/60 text-xs px-2 py-0.5 bg-cream/10 rounded-full">
                  {items.length}
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-2 -mr-2 text-cream/80 hover:text-cream transition-colors focus-ring"
                aria-label="Close wishlist"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Items list */}
            <div className="flex-1 overflow-y-auto anila-scroll">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-8 gap-4">
                  <div className="w-16 h-16 rounded-full bg-terracotta/10 flex items-center justify-center">
                    <Heart className="w-7 h-7 text-terracotta" />
                  </div>
                  <div>
                    <p className="font-serif text-xl text-warm-charcoal mb-1">
                      No saved treatments yet
                    </p>
                    <p className="text-sm text-muted-foreground max-w-xs">
                      Tap the heart icon on any treatment to save it here for later.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      onClose();
                      navigate("treatments");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="mt-2 inline-flex items-center gap-2 bg-terracotta text-white px-5 py-2.5 text-xs tracking-wider uppercase hover:bg-terracotta/90 transition-colors min-h-[44px]"
                  >
                    Browse Treatments
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-border">
                  {items.map((treatment) => (
                    <li
                      key={treatment.id}
                      className="flex gap-4 p-4 sm:p-5 hover:bg-muted/40 transition-colors rise-fade"
                    >
                      {treatment.image && (
                        <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 relative overflow-hidden bg-muted">
                          <Image
                            src={treatment.image}
                            alt={treatment.name}
                            fill
                            className="object-cover"
                            sizes="96px"
                          />
                        </div>
                      )}
                      <div className="flex-1 min-w-0 flex flex-col">
                        <h3 className="font-serif text-base text-warm-charcoal line-clamp-1">
                          {treatment.name}
                        </h3>
                        <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                          <Clock className="w-3 h-3" />
                          {formatDuration(treatment.duration)}
                        </p>
                        <p className="font-serif text-base text-terracotta mt-1">
                          {formatPrice(treatment.price)}
                        </p>
                        <div className="mt-auto flex items-center gap-2 pt-2">
                          <button
                            onClick={() => {
                              onClose();
                              navigate("book");
                              window.scrollTo({ top: 0, behavior: "smooth" });
                            }}
                            className="text-xs tracking-wider uppercase text-terracotta hover:text-terracotta/80 transition-colors font-medium min-h-[36px] flex items-center gap-1"
                          >
                            Book
                            <ArrowRight className="w-3 h-3" />
                          </button>
                          <button
                            onClick={() => wishlist.remove(treatment.id)}
                            className="text-xs text-muted-foreground hover:text-terracotta transition-colors min-h-[36px] flex items-center gap-1 ml-auto"
                            aria-label={`Remove ${treatment.name} from wishlist`}
                          >
                            <Trash2 className="w-3 h-3" />
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer with total + book all */}
            {items.length > 0 && (
              <div className="border-t border-border p-5 panel-warm">
                <div className="flex items-baseline justify-between mb-3">
                  <span className="text-xs tracking-wider uppercase text-muted-foreground">
                    Total value
                  </span>
                  <span className="font-serif text-xl text-warm-charcoal">
                    {formatPrice(totalPrice)}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mb-3 leading-relaxed">
                  Total price is the sum of all saved treatments. Final price depends on selected therapists, add-ons, and packages.
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => wishlist.clear()}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 border border-border text-muted-foreground hover:border-terracotta hover:text-terracotta px-3 py-2.5 text-xs tracking-wider uppercase transition-colors min-h-[44px]"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Clear all
                  </button>
                  <button
                    onClick={() => {
                      onClose();
                      navigate("book");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="flex-[2] inline-flex items-center justify-center gap-2 bg-terracotta text-white hover:bg-terracotta/90 px-3 py-2.5 text-xs tracking-wider uppercase transition-colors min-h-[44px]"
                  >
                    {t("common.bookThis")}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
