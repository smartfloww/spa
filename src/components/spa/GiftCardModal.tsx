"use client";

import { GIFT_CARD_DENOMINATIONS, type GiftCardDenomination } from "@/lib/spa-data";
import { formatPrice, useCurrency } from "@/lib/currency";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, Check, Gift, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

interface GiftCardModalProps {
  open: boolean;
  onClose: () => void;
  initialDenomination?: GiftCardDenomination | null;
}

type Step = "select" | "details" | "confirm";

export function GiftCardModal({ open, onClose, initialDenomination }: GiftCardModalProps) {
  // Subscribe so all formatPrice calls re-render when currency changes
  useCurrency();
  // Initialize state from props — parent uses a `key` to remount when reopening
  // with a different denomination, so this runs fresh each open.
  const [step, setStep] = useState<Step>(initialDenomination ? "details" : "select");
  const [selected, setSelected] = useState<GiftCardDenomination | null>(
    initialDenomination ?? null
  );
  const [recipientName, setRecipientName] = useState("");
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");

  // Lock body scroll
  useEffect(() => {
    if (open) {
      const original = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = original;
      };
    }
  }, [open]);

  // Escape to close
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const canProceedDetails =
    recipientName.trim() !== "" &&
    senderName.trim() !== "" &&
    /\S+@\S+\.\S+/.test(senderEmail);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-warm-charcoal/70 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative bg-background w-full sm:max-w-2xl max-h-[92vh] overflow-y-auto shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="gift-card-modal-title"
          >
            {/* Header strip */}
            <div className="sticky top-0 z-10 bg-warm-charcoal text-cream px-6 sm:px-8 py-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Gift className="w-5 h-5 text-terracotta" />
                <h2
                  id="gift-card-modal-title"
                  className="font-serif text-xl text-cream"
                >
                  Gift Certificate
                </h2>
              </div>
              <button
                onClick={onClose}
                className="w-9 h-9 flex items-center justify-center text-cream/70 hover:text-cream transition-colors focus-ring"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Stepper */}
            <div className="px-6 sm:px-8 pt-6">
              <div className="flex items-center gap-2 text-xs tracking-wider uppercase">
                {(["select", "details", "confirm"] as Step[]).map((s, i) => {
                  const stepLabels = ["Amount", "Details", "Confirm"];
                  const isActive = step === s;
                  const isComplete =
                    (s === "select" && (step === "details" || step === "confirm")) ||
                    (s === "details" && step === "confirm");
                  return (
                    <div key={s} className="flex items-center gap-2">
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-medium border transition-colors ${
                          isActive
                            ? "bg-terracotta text-white border-terracotta"
                            : isComplete
                            ? "bg-terracotta/10 text-terracotta border-terracotta"
                            : "border-border text-muted-foreground"
                        }`}
                      >
                        {isComplete ? <Check className="w-3 h-3" /> : i + 1}
                      </span>
                      <span
                        className={`${
                          isActive ? "text-warm-charcoal font-medium" : "text-muted-foreground"
                        }`}
                      >
                        {stepLabels[i]}
                      </span>
                      {i < 2 && <span className="w-6 h-px bg-border mx-1" />}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8">
              {step === "select" && (
                <div>
                  <p className="text-sm text-muted-foreground mb-6">
                    Choose an amount. Each certificate is beautifully presented and
                    valid for 6 months from purchase.
                  </p>
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {GIFT_CARD_DENOMINATIONS.map((denom) => (
                      <button
                        key={denom.amount}
                        onClick={() => setSelected(denom)}
                        className={`text-left p-4 border transition-colors ${
                          selected?.amount === denom.amount
                            ? "border-terracotta bg-terracotta/5"
                            : "border-border hover:border-terracotta/50"
                        }`}
                      >
                        <span className="font-serif text-xl text-warm-charcoal block">
                          {formatPrice(denom.amount)}
                        </span>
                        <span className="text-xs text-muted-foreground block mt-1">
                          {denom.label}
                        </span>
                      </button>
                    ))}
                  </div>
                  <Button
                    onClick={() => setStep("details")}
                    disabled={!selected}
                    className="w-full bg-terracotta hover:bg-terracotta/90 text-white rounded-none text-sm tracking-wider uppercase min-h-[44px] disabled:opacity-40"
                  >
                    Continue
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              )}

              {step === "details" && selected && (
                <div>
                  <div className="bg-secondary/50 p-4 mb-6 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-muted-foreground">Selected amount</p>
                      <p className="font-serif text-xl text-warm-charcoal">
                        {formatPrice(selected.amount)}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {selected.label}
                      </p>
                    </div>
                    <button
                      onClick={() => setStep("select")}
                      className="text-xs tracking-wider uppercase text-terracotta hover:underline"
                    >
                      Change
                    </button>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label
                        htmlFor="gc-recipient"
                        className="block text-xs tracking-wider uppercase text-warm-charcoal font-medium mb-2"
                      >
                        Recipient name
                      </label>
                      <input
                        id="gc-recipient"
                        type="text"
                        value={recipientName}
                        onChange={(e) => setRecipientName(e.target.value)}
                        placeholder="Juan Dela Cruz"
                        className="w-full px-4 py-3 text-sm bg-background border border-border focus:border-terracotta focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="gc-sender"
                        className="block text-xs tracking-wider uppercase text-warm-charcoal font-medium mb-2"
                      >
                        Your name
                      </label>
                      <input
                        id="gc-sender"
                        type="text"
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="Maria Santos"
                        className="w-full px-4 py-3 text-sm bg-background border border-border focus:border-terracotta focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="gc-email"
                        className="block text-xs tracking-wider uppercase text-warm-charcoal font-medium mb-2"
                      >
                        Your email
                      </label>
                      <input
                        id="gc-email"
                        type="email"
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 text-sm bg-background border border-border focus:border-terracotta focus:outline-none transition-colors"
                      />
                      <p className="text-xs text-muted-foreground mt-1.5">
                        We&rsquo;ll send confirmation and pickup instructions here.
                      </p>
                    </div>
                    <div>
                      <label
                        htmlFor="gc-message"
                        className="block text-xs tracking-wider uppercase text-warm-charcoal font-medium mb-2"
                      >
                        Personal message (optional)
                      </label>
                      <textarea
                        id="gc-message"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        rows={3}
                        placeholder="A note for the recipient…"
                        className="w-full px-4 py-3 text-sm bg-background border border-border focus:border-terracotta focus:outline-none transition-colors resize-none"
                      />
                    </div>
                  </div>

                  <div className="flex gap-3 mt-6">
                    <Button
                      onClick={() => setStep("select")}
                      variant="outline"
                      className="border-border text-warm-charcoal hover:bg-secondary rounded-none text-sm tracking-wider uppercase min-h-[44px]"
                    >
                      Back
                    </Button>
                    <Button
                      onClick={() => setStep("confirm")}
                      disabled={!canProceedDetails}
                      className="flex-1 bg-terracotta hover:bg-terracotta/90 text-white rounded-none text-sm tracking-wider uppercase min-h-[44px] disabled:opacity-40"
                    >
                      Review
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              )}

              {step === "confirm" && selected && (
                <div>
                  <div className="text-center mb-6">
                    <div className="w-12 h-px bg-terracotta mx-auto mb-4" />
                    <p className="font-serif text-2xl text-warm-charcoal mb-2">
                      Review your gift
                    </p>
                    <p className="text-sm text-muted-foreground">
                      This is a demo flow — no payment will be processed.
                    </p>
                  </div>

                  {/* Mock gift card preview */}
                  <div className="relative bg-warm-charcoal text-cream p-6 sm:p-8 mb-6 overflow-hidden">
                    <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-terracotta/20 blur-2xl" />
                    <div className="relative">
                      <p className="text-cream/60 text-xs tracking-widest uppercase mb-2">
                        ANILA · Gift Certificate
                      </p>
                      <p className="font-serif text-4xl text-cream mb-4">
                        {formatPrice(selected.amount)}
                      </p>
                      <p className="text-cream/70 text-sm">
                        For{" "}
                        <span className="text-cream font-medium">
                          {recipientName}
                        </span>
                      </p>
                      {message && (
                        <p className="text-cream/50 text-xs italic mt-3 line-clamp-2">
                          &ldquo;{message}&rdquo;
                        </p>
                      )}
                      <p className="text-cream/40 text-xs mt-4">
                        From {senderName} · Valid 6 months
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm mb-6">
                    <div className="flex justify-between py-2 border-b border-border">
                      <span className="text-muted-foreground">Amount</span>
                      <span className="text-warm-charcoal font-medium">
                        {formatPrice(selected.amount)}
                      </span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-border">
                      <span className="text-muted-foreground">Recipient</span>
                      <span className="text-warm-charcoal">{recipientName}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-border">
                      <span className="text-muted-foreground">From</span>
                      <span className="text-warm-charcoal">{senderName}</span>
                    </div>
                    <div className="flex justify-between py-2">
                      <span className="text-muted-foreground">Email</span>
                      <span className="text-warm-charcoal text-xs">
                        {senderEmail}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button
                      onClick={() => setStep("details")}
                      variant="outline"
                      className="border-border text-warm-charcoal hover:bg-secondary rounded-none text-sm tracking-wider uppercase min-h-[44px]"
                    >
                      Back
                    </Button>
                    <Button
                      onClick={() => {
                        onClose();
                      }}
                      className="flex-1 bg-terracotta hover:bg-terracotta/90 text-white rounded-none text-sm tracking-wider uppercase min-h-[44px]"
                    >
                      <Check className="w-4 h-4 mr-2" />
                      Confirm purchase
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-4 text-center">
                    This is a fictional demo. No payment is processed.
                  </p>
                </div>
              )}
            </div>

            {/* Footer image strip */}
            <div className="aspect-[16/4] relative overflow-hidden">
              <Image
                src="/spa/images/spa-products.png"
                alt="ANILA spa products"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 640px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-warm-charcoal/40 to-transparent" />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
