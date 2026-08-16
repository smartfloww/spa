"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Phone, X } from "lucide-react";
import { BRAND } from "@/lib/spa-data";
import { useUIStore } from "@/lib/ui-store";

/**
 * Floating quick-contact widget (desktop only — mobile uses the sticky booking bar).
 * Shows after user scrolls ~30% down. Offers Viber and Phone quick actions.
 * Repositions above the cookie consent banner when it is visible to avoid overlap.
 */
export function FloatingContact() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const cookieBannerVisible = useUIStore((s) => s.cookieBannerVisible);

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
      setVisible(scrolled > 0.3);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // When cookie banner is visible, lift this widget higher to avoid overlap.
  // Banner ≈ 120-180px tall depending on viewport (banner copy + buttons).
  const bottomClass = cookieBannerVisible ? "bottom-52" : "bottom-6";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          transition={{ duration: 0.3 }}
          className={`fixed right-6 z-40 hidden lg:flex flex-col items-end gap-3 transition-[bottom] duration-300 ${bottomClass}`}
        >
          <AnimatePresence>
            {open && (
              <>
                <motion.a
                  href={`viber://chat?number=${BRAND.contact.viber.replace(/[^0-9]/g, "")}`}
                  initial={{ opacity: 0, x: 20, scale: 0.9 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 20, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center gap-3 pl-4 pr-5 py-3 bg-warm-charcoal text-cream shadow-xl hover:bg-warm-charcoal/95 transition-colors group min-h-[44px]"
                >
                  <MessageCircle className="w-5 h-5 text-terracotta" />
                  <span className="text-sm font-medium">Message on Viber</span>
                </motion.a>
                <motion.a
                  href={`tel:${BRAND.contact.phone}`}
                  initial={{ opacity: 0, x: 20, scale: 0.9 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 20, scale: 0.9 }}
                  transition={{ duration: 0.2, delay: 0.05 }}
                  className="flex items-center gap-3 pl-4 pr-5 py-3 bg-warm-charcoal text-cream shadow-xl hover:bg-warm-charcoal/95 transition-colors min-h-[44px]"
                >
                  <Phone className="w-5 h-5 text-terracotta" />
                  <span className="text-sm font-medium">Call reception</span>
                </motion.a>
              </>
            )}
          </AnimatePresence>

          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close quick contact" : "Open quick contact"}
            aria-expanded={open}
            className={`w-14 h-14 flex items-center justify-center shadow-xl transition-colors focus-ring ${
              open
                ? "bg-warm-charcoal text-cream"
                : "bg-terracotta text-white hover:bg-terracotta/90"
            }`}
          >
            <AnimatePresence mode="wait">
              {open ? (
                <motion.span
                  key="x"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="w-5 h-5" />
                </motion.span>
              ) : (
                <motion.span
                  key="msg"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <MessageCircle className="w-6 h-6" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
