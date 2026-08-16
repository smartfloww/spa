"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { CURRENCY_LIST, useCurrency, setCurrency, type CurrencyCode } from "@/lib/currency";

/**
 * Compact currency selector — useful for foreign tourists in BGC.
 * Default is PHP (₱); selection persists to localStorage.
 */
export function CurrencySelector({ variant = "desktop" }: { variant?: "desktop" | "mobile" }) {
  const currency = useCurrency();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onEsc);
    };
  }, [open]);

  const handleSelect = (code: CurrencyCode) => {
    setCurrency(code);
    setOpen(false);
  };

  if (variant === "mobile") {
    return (
      <div className="py-4 border-b border-border/50">
        <div className="flex items-center justify-between mb-3">
          <span className="text-foreground text-lg">Currency</span>
          <span className="text-terracotta font-medium text-sm">{currency.code} · {currency.symbol}</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {CURRENCY_LIST.map((c) => (
            <button
              key={c.code}
              onClick={() => handleSelect(c.code)}
              className={`flex flex-col items-center py-3 border text-xs transition-colors ${
                currency.code === c.code
                  ? "border-terracotta bg-terracotta/5 text-terracotta font-medium"
                  : "border-border text-muted-foreground hover:border-terracotta/50"
              }`}
            >
              <span className="font-serif text-base mb-0.5">{c.symbol}</span>
              <span>{c.code}</span>
            </button>
          ))}
        </div>
        <p className="text-[11px] text-muted-foreground mt-3 leading-relaxed">
          Indicative rate only. Final charge is in Philippine Peso (₱).
        </p>
      </div>
    );
  }

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        aria-label="Change currency"
        aria-expanded={open}
        className="flex items-center gap-1 px-2 py-1 text-xs tracking-wide transition-colors hover:text-terracotta min-h-[36px] min-w-[64px] justify-center"
      >
        <span className="font-serif">{currency.symbol}</span>
        <span className="text-muted-foreground">{currency.code}</span>
        <ChevronDown className={`w-3 h-3 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full mt-2 w-48 bg-background border border-border shadow-xl z-50 py-1"
          >
            <div className="px-3 py-2 border-b border-border/60">
              <p className="text-[10px] tracking-widest uppercase text-muted-foreground">
                Select currency
              </p>
            </div>
            {CURRENCY_LIST.map((c) => (
              <button
                key={c.code}
                onClick={() => handleSelect(c.code)}
                className={`w-full px-3 py-2.5 flex items-center justify-between text-sm hover:bg-secondary transition-colors ${
                  currency.code === c.code ? "text-terracotta" : "text-foreground"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <span className="font-serif text-base w-5">{c.symbol}</span>
                  <span className="font-medium">{c.code}</span>
                  <span className="text-xs text-muted-foreground">{c.label}</span>
                </span>
                {currency.code === c.code && (
                  <Check className="w-3.5 h-3.5 text-terracotta" />
                )}
              </button>
            ))}
            <div className="px-3 py-2 border-t border-border/60">
              <p className="text-[10px] text-muted-foreground leading-relaxed">
                Indicative rate. Final charge in ₱ PHP.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
