"use client";

import {
  BRAND,
  TREATMENT_CATEGORIES,
  SPA_PACKAGES,
  ADD_ON_SERVICES,
  formatDuration,
} from "@/lib/spa-data";
import { formatPrice, useCurrency } from "@/lib/currency";
import { useTranslation } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Clock,
  ChevronRight,
  ChevronLeft,
  Check,
  Phone,
  MessageCircle,
  Calendar,
  UserPlus,
  Sparkles,
  Hand,
  Package,
  ArrowRight,
  Bell,
  X,
  Loader2,
  Wind,
  Flame,
  Flower2,
  Eye,
  Coffee,
  Plus,
} from "lucide-react";
import { EtiquetteGuide } from "./EtiquetteGuide";

type BookingStep = "service" | "datetime" | "details" | "confirm";

// Icon mapping for add-on services (icon name → component)
const ADDON_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Wind,
  Flame,
  Flower2,
  Sparkles,
  Eye,
  Coffee,
};

// ── Slot availability simulation ──
// Deterministic pseudo-random based on date string so the same date always
// yields the same set of "booked" slots — feels like a real booking system.
function getBookedSlotsForDate(dateStr: string): Set<string> {
  if (!dateStr) return new Set();
  // Simple deterministic hash from date string
  let hash = 0;
  for (let i = 0; i < dateStr.length; i++) {
    hash = (hash * 31 + dateStr.charCodeAt(i)) >>> 0;
  }
  const allSlots = [
    "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
    "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM",
    "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM",
    "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM",
    "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM",
  ];
  const booked = new Set<string>();
  // Mark ~5-8 slots as booked based on hash
  const count = 5 + (hash % 4); // 5 to 8 booked slots
  for (let i = 0; i < count; i++) {
    const idx = (hash + i * 7) % allSlots.length;
    booked.add(allSlots[idx]);
  }
  return booked;
}

const allTreatments = TREATMENT_CATEGORIES.flatMap((c) =>
  c.treatments.map((t) => ({ ...t, category: c.name }))
);

export function BookPage() {
  const [step, setStep] = useState<BookingStep>("service");
  const [bookingType, setBookingType] = useState<"treatment" | "package" | null>(null);
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [guests, setGuests] = useState("1");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    requests: "",
  });
  const [confirmed, setConfirmed] = useState(false);
  // Promo code state
  const [promoCode, setPromoCode] = useState("");
  const [promoStatus, setPromoStatus] = useState<"idle" | "applied" | "invalid" | "checking">("idle");
  const [promoDiscount, setPromoDiscount] = useState(0); // discount percentage (0–100)
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  // Waitlist: when user clicks a booked slot, they can join a waitlist
  const [waitlistSlot, setWaitlistSlot] = useState<string | null>(null);
  const [waitlistJoined, setWaitlistJoined] = useState<string[]>([]);
  const [waitlistSubmitting, setWaitlistSubmitting] = useState(false);
  // Selected add-on service IDs (multi-select)
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  // Subscribe so all formatPrice calls re-render when currency changes
  useCurrency();
  const t = useTranslation();

  // Time slots
  const timeSlots = [
    "10:00 AM",
    "10:30 AM",
    "11:00 AM",
    "11:30 AM",
    "12:00 PM",
    "12:30 PM",
    "1:00 PM",
    "1:30 PM",
    "2:00 PM",
    "2:30 PM",
    "3:00 PM",
    "3:30 PM",
    "4:00 PM",
    "4:30 PM",
    "5:00 PM",
    "5:30 PM",
    "6:00 PM",
    "6:30 PM",
    "7:00 PM",
    "7:30 PM",
  ];

  // Compute booked slots for the selected date (deterministic per date)
  const bookedSlots = getBookedSlotsForDate(selectedDate);
  const availableCount = timeSlots.length - bookedSlots.size;

  const selectedTreatment = allTreatments.find((t) => t.id === selectedService);
  const selectedPkg = SPA_PACKAGES.find((p) => p.id === selectedService);
  const selectedPrice = selectedTreatment?.price || selectedPkg?.price || 0;
  const selectedName =
    selectedTreatment?.name || selectedPkg?.name || "";
  const selectedDur =
    selectedTreatment?.duration || null;

  // Add-on helpers
  const selectedAddOnObjects = ADD_ON_SERVICES.filter((a) =>
    selectedAddOns.includes(a.id)
  );
  const addOnsTotalPrice = selectedAddOnObjects.reduce(
    (sum, a) => sum + a.price,
    0
  );
  const addOnsTotalDuration = selectedAddOnObjects.reduce(
    (sum, a) => sum + a.duration,
    0
  );
  const basePlusAddOns = selectedPrice + addOnsTotalPrice;
  const totalDuration = (selectedDur ?? 0) + addOnsTotalDuration;

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const steps: { id: BookingStep; label: string }[] = [
    { id: "service", label: t("book.step.service") },
    { id: "datetime", label: t("book.step.datetime") },
    { id: "details", label: t("book.step.details") },
    { id: "confirm", label: t("book.step.confirm") },
  ];

  const currentStepIndex = steps.findIndex((s) => s.id === step);

  const canProceed = () => {
    switch (step) {
      case "service":
        return !!selectedService;
      case "datetime":
        return !!selectedDate && !!selectedTime;
      case "details":
        return !!formData.name && !!formData.email && !!formData.phone;
      default:
        return true;
    }
  };

  const nextStep = () => {
    const order: BookingStep[] = ["service", "datetime", "details", "confirm"];
    const next = order[currentStepIndex + 1];
    if (next) setStep(next);
  };

  const prevStep = () => {
    const order: BookingStep[] = ["service", "datetime", "details", "confirm"];
    const prev = order[currentStepIndex - 1];
    if (prev) setStep(prev);
  };

  const handleSubmit = () => {
    setConfirmed(true);
  };

  // Promo code logic — a small set of "valid" codes that map to discounts.
  // This is purely client-side for demo purposes (no backend in static deploy).
  const PROMO_CODES: Record<string, number> = {
    "ANILA10": 10,    // 10% off
    "WELCOME15": 15,  // 15% off for first-time guests
    "BGC20": 20,      // 20% off — BGC resident rate
    "GINHAWA": 12,    // 12% off — Tagalog "wellness"
  };

  const applyPromo = () => {
    const code = promoCode.trim().toUpperCase();
    if (!code) return;
    setPromoStatus("checking");
    setAppliedPromo(null);
    setPromoDiscount(0);
    // Simulate API call delay
    window.setTimeout(() => {
      const discount = PROMO_CODES[code];
      if (discount) {
        setPromoStatus("applied");
        setPromoDiscount(discount);
        setAppliedPromo(code);
      } else {
        setPromoStatus("invalid");
      }
    }, 600);
  };

  const removePromo = () => {
    setPromoCode("");
    setPromoStatus("idle");
    setPromoDiscount(0);
    setAppliedPromo(null);
  };

  // Compute discounted price — applies to (base + add-ons) so the discount
  // also reduces the cost of selected enhancements.
  const discountedPrice = promoDiscount > 0
    ? Math.round(basePlusAddOns * (1 - promoDiscount / 100))
    : basePlusAddOns;
  const savingsAmount = basePlusAddOns - discountedPrice;

  if (confirmed) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-lg mx-auto px-4"
        >
          <div className="w-20 h-20 bg-olive/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <motion.div
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.2 }}
            >
              <Check className="w-10 h-10 text-olive" strokeWidth={2.5} />
            </motion.div>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl text-warm-charcoal mb-4">
            Reservation request received
          </h1>
          <p className="text-muted-foreground leading-relaxed mb-2">
            Thank you, {formData.name}. We&rsquo;ve received your request for{" "}
            <strong>{selectedName}</strong> on {selectedDate} at {selectedTime}.
          </p>
          <p className="text-muted-foreground text-sm leading-relaxed mb-8">
            Our team will confirm your reservation within 2 hours via phone or email. If you need immediate confirmation, please call us at{" "}
            <a
              href={`tel:${BRAND.contact.phone}`}
              className="text-terracotta hover:underline"
            >
              {BRAND.contact.phone}
            </a>
          </p>
          <div className="border-t border-border pt-6 text-sm text-muted-foreground">
            <p>
              Prefer instant confirmation? Call us or message us on Viber at{" "}
              <a
                href={`tel:${BRAND.contact.mobile}`}
                className="text-terracotta hover:underline"
              >
                {BRAND.contact.mobile}
              </a>
            </p>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="overflow-x-clip">
      {/* Header */}
      <section className="pt-24 sm:pt-32 pb-8 sm:pb-12 mesh-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="eyebrow-label mb-4">
              {t("book.eyebrow")}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-warm-charcoal leading-tight mb-4 text-balance">
              {t("book.title")}
            </h1>
            <p className="text-body max-w-2xl text-lg leading-relaxed">
              {t("book.subtitle")}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="tag-pill">Confirmation within 2 hrs</span>
              <span className="tag-pill">24-hr cancel policy</span>
              <span className="tag-pill">Pay at spa</span>
            </div>
            <div className="mt-6">
              <EtiquetteGuide />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Visual Step Indicator */}
      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 py-6 sm:py-8">
          {/* Step circles with connecting lines */}
          <div className="flex items-center justify-between relative">
            {steps.map((s, i) => (
              <div key={s.id} className="flex flex-col items-center relative z-10">
                {/* Circle */}
                <div
                  className={`${
                    i < currentStepIndex
                      ? "w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-terracotta text-white flex items-center justify-center"
                      : i === currentStepIndex
                        ? "w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-terracotta text-terracotta flex items-center justify-center animate-[breathe_2.5s_ease-in-out_infinite]"
                        : "w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-muted-foreground/30 text-muted-foreground/50 flex items-center justify-center"
                  }`}
                >
                  {i < currentStepIndex ? (
                    <Check className="w-4 h-4 sm:w-5 sm:h-5" />
                  ) : (
                    <span className="text-xs sm:text-sm font-medium">{i + 1}</span>
                  )}
                </div>
                {/* Label */}
                <span
                  className={`mt-2 text-[10px] sm:text-xs tracking-wider uppercase text-center transition-colors ${
                    i <= currentStepIndex
                      ? "text-terracotta font-medium"
                      : "text-muted-foreground"
                  }`}
                >
                  {s.label}
                </span>
              </div>
            ))}
            {/* Connecting lines (absolute, behind circles) */}
            {steps.slice(0, -1).map((s, i) => (
              <div
                key={`line-${s.id}`}
                className="absolute top-4 sm:top-5 z-0"
                style={{
                  left: `${((i + 0.5) / (steps.length - 1)) * 100}%`,
                  right: `${100 - ((i + 1.5) / (steps.length - 1)) * 100}%`,
                }}
              >
                <div
                  className={`h-0.5 w-full ${
                    i < currentStepIndex
                      ? "bg-terracotta"
                      : "bg-muted-foreground/15 border-t border-dashed border-muted-foreground/20"
                  }`}
                />
              </div>
            ))}
          </div>
          {/* Progress bar */}
          <div className="mt-4 sm:mt-5 h-1 bg-muted-foreground/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-terracotta rounded-full"
              initial={false}
              animate={{ width: `${((currentStepIndex + 1) / steps.length) * 100}%` }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            />
          </div>
        </div>
      </section>

      {/* Step Content */}
      <section className="py-12 sm:py-16 mesh-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            {/* Step 1: Service Selection */}
            {step === "service" && (
              <motion.div
                key="service"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {!bookingType && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl">
                    <button
                      onClick={() => setBookingType("treatment")}
                      className="relative p-8 sm:p-10 bg-card border border-border/60 hover:border-terracotta transition-all duration-300 text-left group hover:scale-[1.02] hover:shadow-lg overflow-hidden min-h-[200px] flex flex-col"
                    >
                      {/* Top accent */}
                      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-terracotta/0 via-terracotta to-terracotta/0 opacity-0 group-hover:opacity-100 transition-opacity" />
                      {/* Decorative corner L-shape */}
                      <div className="absolute top-3 right-3 w-6 h-6 opacity-30 group-hover:opacity-70 transition-opacity" aria-hidden="true">
                        <div className="absolute top-0 right-0 w-6 h-px bg-terracotta" />
                        <div className="absolute top-0 right-0 w-px h-6 bg-terracotta" />
                      </div>
                      {/* Icon */}
                      <div className="w-14 h-14 flex items-center justify-center bg-terracotta/10 text-terracotta mb-6 transition-all group-hover:bg-terracotta group-hover:text-white">
                        <Hand className="w-7 h-7" strokeWidth={1.5} />
                      </div>
                      <h3 className="font-serif text-2xl sm:text-3xl text-warm-charcoal group-hover:text-terracotta transition-colors mb-2">
                        {t("book.treatment")}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">
                        {t("book.treatmentDesc")}
                      </p>
                      <div className="flex items-center gap-2 text-xs tracking-wider uppercase text-terracotta font-medium">
                        {t("book.browseTreatments")}
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </div>
                    </button>
                    <button
                      onClick={() => setBookingType("package")}
                      className="relative p-8 sm:p-10 bg-card border border-border/60 hover:border-terracotta transition-all duration-300 text-left group hover:scale-[1.02] hover:shadow-lg overflow-hidden min-h-[200px] flex flex-col"
                    >
                      {/* Top accent */}
                      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-terracotta/0 via-terracotta to-terracotta/0 opacity-0 group-hover:opacity-100 transition-opacity" />
                      {/* Decorative corner L-shape */}
                      <div className="absolute top-3 right-3 w-6 h-6 opacity-30 group-hover:opacity-70 transition-opacity" aria-hidden="true">
                        <div className="absolute top-0 right-0 w-6 h-px bg-terracotta" />
                        <div className="absolute top-0 right-0 w-px h-6 bg-terracotta" />
                      </div>
                      {/* Icon */}
                      <div className="w-14 h-14 flex items-center justify-center bg-terracotta/10 text-terracotta mb-6 transition-all group-hover:bg-terracotta group-hover:text-white">
                        <Package className="w-7 h-7" strokeWidth={1.5} />
                      </div>
                      <h3 className="font-serif text-2xl sm:text-3xl text-warm-charcoal group-hover:text-terracotta transition-colors mb-2">
                        {t("book.package")}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">
                        {t("book.packageDesc")}
                      </p>
                      <div className="flex items-center gap-2 text-xs tracking-wider uppercase text-terracotta font-medium">
                        {t("book.browsePackages")}
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </div>
                    </button>
                  </div>
                )}

                {bookingType === "treatment" && (
                  <div>
                    <button
                      onClick={() => {
                        setBookingType(null);
                        setSelectedService(null);
                        setSelectedAddOns([]);
                      }}
                      className="text-sm text-muted-foreground hover:text-terracotta mb-6 transition-colors min-h-[44px] flex items-center"
                    >
                      ← Back to options
                    </button>
                    <h2 className="font-serif text-xl sm:text-2xl text-warm-charcoal mb-6 sm:mb-8">
                      Select a treatment
                    </h2>
                    <div className="space-y-2 max-w-3xl">
                      {TREATMENT_CATEGORIES.map((category) => (
                        <div key={category.id}>
                          <h3 className="text-xs tracking-widest uppercase font-medium text-terracotta mb-3 mt-6">
                            {category.name}
                          </h3>
                          {category.treatments.map((treatment) => (
                            <button
                              key={treatment.id}
                              onClick={() => setSelectedService(treatment.id)}
                              className={`w-full flex items-center justify-between gap-3 sm:gap-4 py-3 px-3 sm:px-4 text-left text-sm border-b border-border/40 transition-all duration-200 min-h-[44px] ${
                                selectedService === treatment.id
                                  ? "bg-terracotta/5 border-l-2 border-l-terracotta"
                                  : "hover:bg-secondary/50 hover:scale-[1.005]"
                              }`}
                            >
                              <div className="min-w-0">
                                <span className="text-warm-charcoal">
                                  {treatment.name}
                                  {treatment.subtitle && (
                                    <span className="text-muted-foreground text-xs ml-2">
                                      ({treatment.subtitle})
                                    </span>
                                  )}
                                </span>
                              </div>
                              <div className="flex items-center gap-4 shrink-0 text-muted-foreground">
                                <span className="hidden sm:flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  {formatDuration(treatment.duration)}
                                </span>
                                <span className="font-medium text-warm-charcoal">
                                  {formatPrice(treatment.price)}
                                </span>
                              </div>
                            </button>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {bookingType === "package" && (
                  <div>
                    <button
                      onClick={() => {
                        setBookingType(null);
                        setSelectedService(null);
                        setSelectedAddOns([]);
                      }}
                      className="text-sm text-muted-foreground hover:text-terracotta mb-6 transition-colors min-h-[44px] flex items-center"
                    >
                      ← Back to options
                    </button>
                    <h2 className="font-serif text-xl sm:text-2xl text-warm-charcoal mb-6 sm:mb-8">
                      Select a package
                    </h2>
                    <div className="space-y-3 max-w-3xl">
                      {SPA_PACKAGES.map((pkg) => (
                        <button
                          key={pkg.id}
                          onClick={() => setSelectedService(pkg.id)}
                          className={`w-full flex items-center justify-between gap-3 sm:gap-4 py-3 sm:py-4 px-4 sm:px-6 text-left border border-border/60 transition-all duration-200 min-h-[44px] bg-card ${
                            selectedService === pkg.id
                              ? "border-terracotta bg-terracotta/5 shadow-sm"
                              : "hover:border-terracotta/30 hover:scale-[1.01] hover:shadow-md"
                          }`}
                        >
                          <div>
                            <h3 className="font-serif text-lg text-warm-charcoal">
                              {pkg.name}
                            </h3>
                            <p className="text-xs text-muted-foreground">
                              {pkg.tagalogMeaning} · {pkg.duration}
                            </p>
                          </div>
                          <span className="font-serif text-lg text-warm-charcoal shrink-0">
                            {formatPrice(pkg.price)}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Add-ons panel — appears once a service is selected */}
                {selectedService && (
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                    className="mt-10 max-w-3xl"
                  >
                    <div className="border-t border-dashed border-border pt-8">
                      <div className="flex items-baseline justify-between gap-3 mb-2 flex-wrap">
                        <h3 className="font-serif text-xl sm:text-2xl text-warm-charcoal">
                          Enhance your visit
                        </h3>
                        <span className="text-[10px] tracking-widest uppercase text-muted-foreground">
                          Optional
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
                        Add any of these to your treatment. Popular add-ons are marked.
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {ADD_ON_SERVICES.map((addon) => {
                          const isSelected = selectedAddOns.includes(addon.id);
                          const Icon = ADDON_ICONS[addon.icon] ?? Sparkles;
                          return (
                            <button
                              key={addon.id}
                              onClick={() => toggleAddOn(addon.id)}
                              aria-pressed={isSelected}
                              className={`group relative text-left p-4 border transition-all duration-200 min-h-[44px] ${
                                isSelected
                                  ? "border-terracotta bg-terracotta/5 shadow-sm"
                                  : "border-border bg-card hover:border-terracotta/40 hover:bg-cream/30"
                              }`}
                            >
                              {/* Popular badge */}
                              {addon.popular && (
                                <span
                                  className="absolute top-2 right-2 text-[9px] tracking-widest uppercase font-medium px-1.5 py-0.5 bg-terracotta/10"
                                  style={{ color: "var(--terracotta-deep, #8a4327)" }}
                                >
                                  Popular
                                </span>
                              )}
                              <div className="flex items-start gap-3">
                                <div
                                  className={`shrink-0 w-9 h-9 flex items-center justify-center transition-colors ${
                                    isSelected
                                      ? "bg-terracotta text-white"
                                      : "bg-terracotta/10 text-terracotta"
                                  }`}
                                >
                                  <Icon className="w-4 h-4" />
                                </div>
                                <div className="min-w-0 flex-1 pr-12">
                                  <h4 className="font-serif text-base text-warm-charcoal leading-tight">
                                    {addon.name}
                                  </h4>
                                  <p className="text-xs text-muted-foreground leading-relaxed mt-1 line-clamp-2">
                                    {addon.description}
                                  </p>
                                  <div className="flex items-center gap-3 mt-2 text-xs">
                                    <span className="font-medium text-warm-charcoal">
                                      {formatPrice(addon.price)}
                                    </span>
                                    {addon.duration > 0 && (
                                      <span className="flex items-center gap-1 text-muted-foreground">
                                        <Clock className="w-3 h-3" />
                                        +{formatDuration(addon.duration)}
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>
                              {/* Selected check */}
                              {isSelected && (
                                <motion.div
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  transition={{ type: "spring", stiffness: 300, damping: 18 }}
                                  className="absolute bottom-2 right-2 w-5 h-5 bg-terracotta text-white flex items-center justify-center"
                                >
                                  <Check className="w-3 h-3" strokeWidth={3} />
                                </motion.div>
                              )}
                            </button>
                          );
                        })}
                      </div>
                      {/* Add-ons running total */}
                      {selectedAddOns.length > 0 && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-4 p-4 bg-cream/40 border border-border flex items-center justify-between"
                        >
                          <div>
                            <p className="text-xs tracking-wider uppercase text-muted-foreground">
                              {selectedAddOns.length} add-on{selectedAddOns.length > 1 ? "s" : ""} selected
                            </p>
                            <p className="text-sm text-warm-charcoal mt-0.5">
                              +{formatPrice(addOnsTotalPrice)}
                              {addOnsTotalDuration > 0 && (
                                <span className="text-muted-foreground ml-2">
                                  · +{formatDuration(addOnsTotalDuration)}
                                </span>
                              )}
                            </p>
                          </div>
                          <button
                            onClick={() => setSelectedAddOns([])}
                            className="text-xs tracking-wider uppercase text-muted-foreground hover:text-terracotta transition-colors min-h-[36px] px-2"
                          >
                            Clear
                          </button>
                        </motion.div>
                      )}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )}

            {/* Step 2: Date & Time */}
            {step === "datetime" && (
              <motion.div
                key="datetime"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="max-w-2xl"
              >
                <h2 className="font-serif text-2xl text-warm-charcoal mb-2">
                  {t("book.chooseDate")}
                </h2>
                <p className="text-muted-foreground text-sm mb-8">
                  {t("book.bookingFor")} <strong>{selectedName}</strong> — {formatPrice(selectedPrice)}
                </p>

                <div className="space-y-8">
                  <div className="space-y-2">
                    <Label className="text-sm flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-terracotta" />
                      {t("book.preferredDate")}
                    </Label>
                    <Input
                      type="date"
                      required
                      value={selectedDate}
                      onChange={(e) => {
                        setSelectedDate(e.target.value);
                        // Reset selected time when date changes (booked set changes)
                        setSelectedTime("");
                      }}
                      className="rounded-none border-border/60"
                      min={new Date().toISOString().split("T")[0]}
                    />
                    {/* Quick-pick date chips: Today, Tomorrow, This Weekend */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {(() => {
                        const today = new Date();
                        const tomorrow = new Date(today);
                        tomorrow.setDate(today.getDate() + 1);
                        const saturday = new Date(today);
                        const daysToSat = (6 - today.getDay() + 7) % 7 || 7;
                        saturday.setDate(today.getDate() + daysToSat);
                        const sunday = new Date(saturday);
                        sunday.setDate(saturday.getDate() + 1);
                        const fmt = (d: Date) =>
                          `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
                        const labelFmt = (d: Date) =>
                          d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
                        const chips = [
                          { label: "Today", sub: labelFmt(today), value: fmt(today) },
                          { label: "Tomorrow", sub: labelFmt(tomorrow), value: fmt(tomorrow) },
                          { label: "Saturday", sub: labelFmt(saturday), value: fmt(saturday) },
                          { label: "Sunday", sub: labelFmt(sunday), value: fmt(sunday) },
                        ];
                        return chips.map((chip) => {
                          const isActive = selectedDate === chip.value;
                          return (
                            <button
                              key={chip.label}
                              type="button"
                              onClick={() => {
                                setSelectedDate(chip.value);
                                setSelectedTime("");
                              }}
                              className={`group flex flex-col items-start px-3 py-2 text-left border transition-colors min-h-[44px] ${
                                isActive
                                  ? "border-terracotta bg-terracotta/5 text-terracotta"
                                  : "border-border hover:border-terracotta/50 text-foreground"
                              }`}
                              aria-pressed={isActive}
                            >
                              <span className="text-xs tracking-wider uppercase font-medium">
                                {chip.label}
                              </span>
                              <span className={`text-[10px] ${isActive ? "text-terracotta/80" : "text-muted-foreground"}`}>
                                {chip.sub}
                              </span>
                            </button>
                          );
                        });
                      })()}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label className="text-sm flex items-center gap-2">
                        <Clock className="w-4 h-4 text-terracotta" />
                        {t("book.preferredTime")}
                      </Label>
                      {selectedDate && (
                        <span className="text-xs text-muted-foreground inline-flex items-center gap-1.5">
                          <span className="inline-block w-1.5 h-1.5 rounded-full bg-olive pulse-ring" aria-hidden="true" />
                          <span className="text-olive font-medium">{availableCount}</span> {t("common.of")} {timeSlots.length} {t("common.available")}
                        </span>
                      )}
                    </div>

                    {!selectedDate ? (
                      <div className="py-8 text-center border border-dashed border-border/60 bg-secondary/20">
                        <Calendar className="w-6 h-6 text-muted-foreground/40 mx-auto mb-2" />
                        <p className="text-sm text-muted-foreground">
                          {t("book.selectDatePrompt")}
                        </p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
                        {timeSlots.map((time) => {
                          const isBooked = bookedSlots.has(time);
                          const isJoined = waitlistJoined.includes(time);
                          const isSelected = selectedTime === time;
                          return (
                            <button
                              key={time}
                              onClick={() => {
                                if (isBooked) {
                                  if (isJoined) return;
                                  setWaitlistSlot(time);
                                } else {
                                  setSelectedTime(time);
                                }
                              }}
                              disabled={isBooked && isJoined}
                              aria-label={isBooked ? `${time} — booked, join waitlist` : time}
                              className={`relative py-3 px-2 sm:px-3 text-xs border transition-all min-h-[44px] ${
                                isSelected
                                  ? "border-terracotta bg-terracotta text-white"
                                  : isBooked
                                    ? isJoined
                                      ? "border-olive/30 bg-olive/5 text-olive cursor-default"
                                      : "border-border/40 bg-secondary/30 text-muted-foreground/60 hover:border-terracotta/40 hover:bg-terracotta/5 line-through"
                                    : "border-border/60 hover:border-terracotta/30 text-muted-foreground hover:bg-terracotta/5"
                              }`}
                            >
                              {time}
                              {isBooked && (
                                <span className="block text-[9px] tracking-wider uppercase mt-0.5 not-italic">
                                  {isJoined ? t("common.onWaitlist") : t("common.booked")}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* Waitlist joined summary */}
                    {waitlistJoined.length > 0 && (
                      <div className="mt-3 p-3 bg-olive/5 border border-olive/20 flex items-start gap-2">
                        <Bell className="w-4 h-4 text-olive shrink-0 mt-0.5" />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-foreground font-medium">
                            {t("book.waitlistJoined")} {waitlistJoined.length} slot{waitlistJoined.length > 1 ? "s" : ""}:
                          </p>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {waitlistJoined.join(", ")}
                          </p>
                          <p className="text-[11px] text-muted-foreground/80 mt-1">
                            {t("book.waitlistNotify")}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm flex items-center gap-2">
                      <UserPlus className="w-4 h-4 text-terracotta" />
                      Number of guests
                    </Label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full h-9 rounded-none border border-border/60 bg-background px-3 text-sm"
                    >
                      <option value="1">1 guest</option>
                      <option value="2">2 guests</option>
                      <option value="3">3 guests</option>
                      <option value="4">4 guests</option>
                    </select>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 3: Details */}
            {step === "details" && (
              <motion.div
                key="details"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="max-w-xl"
              >
                <h2 className="font-serif text-2xl text-warm-charcoal mb-8">
                  Your details
                </h2>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="book-name" className="text-sm">
                      Full name *
                    </Label>
                    <Input
                      id="book-name"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="rounded-none border-border/60"
                      placeholder="Your name"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="book-email" className="text-sm">
                        Email *
                      </Label>
                      <Input
                        id="book-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="rounded-none border-border/60"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="book-phone" className="text-sm">
                        Phone *
                      </Label>
                      <Input
                        id="book-phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="rounded-none border-border/60"
                        placeholder="+63 9XX XXX XXXX"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="book-requests" className="text-sm">
                      Special requests (optional)
                    </Label>
                    <Textarea
                      id="book-requests"
                      value={formData.requests}
                      onChange={(e) =>
                        setFormData({ ...formData, requests: e.target.value })
                      }
                      className="rounded-none border-border/60 min-h-[80px]"
                      placeholder="Any preferences, health notes, or requests..."
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 4: Confirm */}
            {step === "confirm" && (
              <motion.div
                key="confirm"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="max-w-xl"
              >
                <h2 className="font-serif text-2xl text-warm-charcoal mb-8">
                  Review & confirm
                </h2>
                <div className="border border-terracotta/20 bg-card p-4 sm:p-8 space-y-4 sm:space-y-6 mb-8 shadow-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-4 h-4 text-terracotta" />
                    <h3 className="text-xs tracking-widest uppercase font-medium text-terracotta">Booking Summary</h3>
                  </div>
                  <div className="grid grid-cols-2 gap-3 sm:gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Service</p>
                      <p className="text-warm-charcoal font-medium mt-1">
                        {selectedName}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Base price</p>
                      <p className="text-warm-charcoal font-medium mt-1">
                        {formatPrice(selectedPrice)}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Date</p>
                      <p className="text-warm-charcoal font-medium mt-1">
                        {selectedDate}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Time</p>
                      <p className="text-warm-charcoal font-medium mt-1">
                        {selectedTime}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Guests</p>
                      <p className="text-warm-charcoal font-medium mt-1">
                        {guests}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Total Duration</p>
                      <p className="text-warm-charcoal font-medium mt-1 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-terracotta" />
                        {totalDuration > 0 ? formatDuration(totalDuration) : (selectedDur ? formatDuration(selectedDur) : "—")}
                      </p>
                    </div>
                  </div>

                  {/* Add-ons summary */}
                  {selectedAddOnObjects.length > 0 && (
                    <div className="border-t border-border/60 pt-4">
                      <div className="flex items-center gap-2 mb-3">
                        <Plus className="w-3.5 h-3.5 text-terracotta" />
                        <p className="text-xs tracking-widest uppercase font-medium text-terracotta">
                          Add-ons ({selectedAddOnObjects.length})
                        </p>
                      </div>
                      <ul className="space-y-2">
                        {selectedAddOnObjects.map((addon) => (
                          <li
                            key={addon.id}
                            className="flex items-start justify-between gap-3 text-sm"
                          >
                            <div className="min-w-0">
                              <p className="text-warm-charcoal font-medium leading-tight">
                                {addon.name}
                              </p>
                              {addon.duration > 0 && (
                                <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                                  <Clock className="w-3 h-3" />
                                  +{formatDuration(addon.duration)}
                                </p>
                              )}
                            </div>
                            <span className="text-warm-charcoal font-medium shrink-0">
                              {formatPrice(addon.price)}
                            </span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex items-center justify-between mt-3 pt-3 border-t border-dashed border-border/60 text-sm">
                        <span className="text-muted-foreground">Add-ons subtotal</span>
                        <span className="text-warm-charcoal font-medium">
                          {formatPrice(addOnsTotalPrice)}
                        </span>
                      </div>
                    </div>
                  )}
                  <div className="border-t border-border/60 pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Name</p>
                      <p className="text-warm-charcoal font-medium mt-1">
                        {formData.name}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Email</p>
                      <p className="text-warm-charcoal font-medium mt-1">
                        {formData.email}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Phone</p>
                      <p className="text-warm-charcoal font-medium mt-1">
                        {formData.phone}
                      </p>
                    </div>
                  </div>
                  {formData.requests && (
                    <div className="border-t border-border/60 pt-4 text-sm">
                      <p className="text-muted-foreground">Special requests</p>
                      <p className="text-warm-charcoal mt-1">
                        {formData.requests}
                      </p>
                    </div>
                  )}

                  {/* Promo code section */}
                  <div className="border-t border-border/60 pt-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Sparkles className="w-3.5 h-3.5 text-terracotta" />
                      <p className="text-xs tracking-widest uppercase font-medium text-terracotta">
                        Promo Code
                      </p>
                    </div>
                    {promoStatus === "applied" && appliedPromo ? (
                      <div className="flex items-center justify-between bg-olive/8 border border-olive/30 px-4 py-3">
                        <div className="flex items-center gap-3">
                          <Check className="w-4 h-4 text-olive" />
                          <div>
                            <p className="text-sm font-medium text-warm-charcoal">
                              {appliedPromo} applied
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {promoDiscount}% off — you save {formatPrice(savingsAmount)}
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={removePromo}
                          className="text-xs text-muted-foreground hover:text-terracotta transition-colors underline underline-offset-2 min-h-[36px] px-2"
                        >
                          Remove
                        </button>
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <Input
                          type="text"
                          value={promoCode}
                          onChange={(e) => {
                            setPromoCode(e.target.value);
                            if (promoStatus === "invalid") setPromoStatus("idle");
                          }}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              applyPromo();
                            }
                          }}
                          placeholder="Try ANILA10 or BGC20"
                          className="rounded-none border-border bg-background uppercase placeholder:normal-case placeholder:text-muted-foreground/70 text-sm tracking-wider"
                          aria-label="Enter promo code"
                          disabled={promoStatus === "checking"}
                        />
                        <Button
                          onClick={applyPromo}
                          disabled={!promoCode.trim() || promoStatus === "checking"}
                          variant="outline"
                          className="rounded-none border-terracotta text-terracotta hover:bg-terracotta hover:text-white text-xs tracking-wider uppercase min-h-[44px] px-5 whitespace-nowrap"
                        >
                          {promoStatus === "checking" ? (
                            <>
                              <Loader2 className="w-3.5 h-3.5 animate-spin mr-1.5" />
                              Checking
                            </>
                          ) : (
                            "Apply"
                          )}
                        </Button>
                      </div>
                    )}
                    {promoStatus === "invalid" && (
                      <p className="text-xs text-terracotta mt-2 flex items-center gap-1.5">
                        <X className="w-3 h-3" />
                        That code isn&rsquo;t valid. Try ANILA10, WELCOME15, BGC20, or GINHAWA.
                      </p>
                    )}
                    {promoStatus === "idle" && (
                      <p className="text-xs text-muted-foreground/80 mt-2">
                        Try <button
                          onClick={() => { setPromoCode("ANILA10"); }}
                          className="text-terracotta hover:underline font-medium"
                        >ANILA10</button> for 10% off, or <button
                          onClick={() => { setPromoCode("BGC20"); }}
                          className="text-terracotta hover:underline font-medium"
                        >BGC20</button> for 20% off (BGC residents).
                      </p>
                    )}
                  </div>

                  {/* Total */}
                  <div className="border-t border-border/60 pt-4 flex items-baseline justify-between gap-3 flex-wrap">
                    <div>
                      <p className="text-xs tracking-widest uppercase font-medium text-terracotta">
                        Total{guests !== "1" ? ` · ${guests} guests` : ""}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {promoDiscount > 0
                          ? `Includes ${promoDiscount}% promo discount`
                          : selectedAddOnObjects.length > 0
                            ? "Includes base price and selected add-ons"
                            : "Base price · pay at spa"}
                      </p>
                    </div>
                    <div className="text-right">
                      {promoDiscount > 0 && (
                        <p className="text-xs text-muted-foreground line-through mb-0.5">
                          {formatPrice(basePlusAddOns * parseInt(guests || "1", 10))}
                        </p>
                      )}
                      <p className="font-serif text-2xl sm:text-3xl text-warm-charcoal">
                        {formatPrice(discountedPrice * parseInt(guests || "1", 10))}
                      </p>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mb-6 leading-relaxed">
                  By confirming, you agree to our 24-hour cancellation policy.
                  We&rsquo;ll confirm your reservation within 2 hours.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-border/60">
            <div>
              {step !== "service" && (
                <Button
                  onClick={prevStep}
                  variant="outline"
                  className="rounded-none border-border text-muted-foreground hover:text-foreground text-sm tracking-wider uppercase"
                >
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  Back
                </Button>
              )}
            </div>
            <div className="flex gap-3">
              {/* Alternative booking methods */}
              {step === "service" && (
                <div className="hidden sm:flex items-center gap-3 text-sm text-muted-foreground mr-6">
                  <span>Or book by:</span>
                  <a
                    href={`tel:${BRAND.contact.phone}`}
                    className="flex items-center gap-1 text-terracotta hover:underline"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    Phone
                  </a>
                  <a
                    href={`viber://chat?number=${BRAND.contact.viber}`}
                    className="flex items-center gap-1 text-terracotta hover:underline"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    Viber
                  </a>
                </div>
              )}
              {step !== "confirm" ? (
                <Button
                  onClick={nextStep}
                  disabled={!canProceed()}
                  className="bg-terracotta hover:bg-terracotta/90 text-white px-8 rounded-none text-sm tracking-wider uppercase disabled:opacity-40"
                >
                  Continue
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  className="bg-terracotta hover:bg-terracotta/90 text-white px-8 rounded-none text-sm tracking-wider uppercase group"
                >
                  Confirm Reservation
                  <Check className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Waitlist Confirmation Modal */}
      <AnimatePresence>
        {waitlistSlot && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-warm-charcoal/70 backdrop-blur-sm"
            onClick={() => !waitlistSubmitting && setWaitlistSlot(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 28, stiffness: 320 }}
              className="relative bg-background w-full max-w-md shadow-2xl border-t-[3px] border-t-terracotta"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => !waitlistSubmitting && setWaitlistSlot(null)}
                className="absolute top-3 right-3 w-9 h-9 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                aria-label="Close waitlist dialog"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="p-6 sm:p-8">
                <div className="w-12 h-12 flex items-center justify-center bg-olive/10 text-olive mb-5">
                  <Bell className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-2xl text-warm-charcoal mb-2">
                  {t("book.waitlistTitle")} {waitlistSlot}?
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                  {t("book.waitlistDesc")}
                </p>
                <p className="text-xs text-muted-foreground/80 mb-6">
                  {t("book.waitlistNote")}
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => {
                      setWaitlistSubmitting(true);
                      // Simulate API call
                      setTimeout(() => {
                        setWaitlistJoined((prev) => [...prev, waitlistSlot!]);
                        setWaitlistSlot(null);
                        setWaitlistSubmitting(false);
                      }, 900);
                    }}
                    disabled={waitlistSubmitting}
                    className="flex-1 bg-olive hover:bg-olive/90 text-white py-3 text-sm tracking-wider uppercase transition-colors flex items-center justify-center gap-2 min-h-[44px] disabled:opacity-60"
                  >
                    {waitlistSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        {t("book.joining")}
                      </>
                    ) : (
                      <>
                        <Bell className="w-4 h-4" />
                        {t("book.joinWaitlist")}
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => !waitlistSubmitting && setWaitlistSlot(null)}
                    disabled={waitlistSubmitting}
                    className="flex-1 border border-border text-muted-foreground hover:text-foreground hover:border-foreground/30 py-3 text-sm tracking-wider uppercase transition-colors min-h-[44px]"
                  >
                    {t("book.maybeLater")}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
