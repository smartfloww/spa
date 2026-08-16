"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShieldCheck } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { useUIStore } from "@/lib/ui-store";
import { useTranslation } from "@/lib/i18n";

const STORAGE_KEY = "anila-cookie-consent";

interface CookiePreferences {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
}

interface StoredConsent {
  accepted: boolean;
  preferences: CookiePreferences;
}

const defaultPreferences: CookiePreferences = {
  essential: true,
  analytics: false,
  marketing: false,
};

function getStoredConsent(): StoredConsent | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as StoredConsent;
  } catch {
    return null;
  }
}

function storeConsent(consent: StoredConsent) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [showPrefs, setShowPrefs] = useState(false);
  const [prefs, setPrefs] = useState<CookiePreferences>(defaultPreferences);
  const setCookieBannerVisible = useUIStore((s) => s.setCookieBannerVisible);
  const t = useTranslation();

  useEffect(() => {
    const stored = getStoredConsent();
    if (!stored || !stored.accepted) {
      // Small delay so the page loads first, then banner animates in
      const timer = setTimeout(() => setVisible(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  // Push visibility to the shared UI store so other components (e.g. FloatingContact) can react.
  useEffect(() => {
    setCookieBannerVisible(visible);
  }, [visible, setCookieBannerVisible]);

  const acceptAll = useCallback(() => {
    const consent: StoredConsent = {
      accepted: true,
      preferences: { essential: true, analytics: true, marketing: true },
    };
    storeConsent(consent);
    setVisible(false);
  }, []);

  const acceptSelected = useCallback(() => {
    const consent: StoredConsent = {
      accepted: true,
      preferences: prefs,
    };
    storeConsent(consent);
    setShowPrefs(false);
    setVisible(false);
  }, [prefs]);

  const dismiss = useCallback(() => {
    setVisible(false);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "100%", opacity: 0 }}
          transition={{ type: "spring", damping: 28, stiffness: 260 }}
          className="fixed bottom-0 left-0 right-0 z-[60] lg:bottom-0"
        >
          {/* Offset for mobile booking bar */}
          <div className="pb-16 lg:pb-0">
            <div className="grain-overlay bg-warm-charcoal border-t-2 border-terracotta/40">
              {/* Thin gold accent line at the very top */}
              <div className="h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
              <div className="mx-auto max-w-5xl px-4 sm:px-6 py-5 sm:py-6">
                <AnimatePresence mode="wait">
                  {showPrefs ? (
                    <motion.div
                      key="preferences"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-cream font-serif text-lg">
                          {t("cookie.title")}
                        </h3>
                        <button
                          onClick={() => setShowPrefs(false)}
                          className="text-cream/60 hover:text-cream transition-colors p-1"
                          aria-label="Close preferences"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="space-y-4 mb-5">
                        {/* Essential */}
                        <div className="flex items-center justify-between gap-4">
                          <div className="min-w-0">
                            <p className="text-cream text-sm font-medium">
                              {t("cookie.essential")}
                            </p>
                            <p className="text-cream/50 text-xs mt-0.5">
                              Required for the site to function. Cannot be disabled.
                            </p>
                          </div>
                          <Switch checked disabled aria-label="Essential cookies always on" />
                        </div>

                        {/* Analytics */}
                        <div className="flex items-center justify-between gap-4">
                          <div className="min-w-0">
                            <p className="text-cream text-sm font-medium">
                              {t("cookie.analytics")}
                            </p>
                            <p className="text-cream/50 text-xs mt-0.5">
                              Help us understand how visitors interact with our site.
                            </p>
                          </div>
                          <Switch
                            checked={prefs.analytics}
                            onCheckedChange={(checked) =>
                              setPrefs((p) => ({ ...p, analytics: checked }))
                            }
                            aria-label="Toggle analytics cookies"
                          />
                        </div>

                        {/* Marketing */}
                        <div className="flex items-center justify-between gap-4">
                          <div className="min-w-0">
                            <p className="text-cream text-sm font-medium">
                              {t("cookie.marketing")}
                            </p>
                            <p className="text-cream/50 text-xs mt-0.5">
                              Used to deliver relevant promotions and offers.
                            </p>
                          </div>
                          <Switch
                            checked={prefs.marketing}
                            onCheckedChange={(checked) =>
                              setPrefs((p) => ({ ...p, marketing: checked }))
                            }
                            aria-label="Toggle marketing cookies"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                        <button
                          onClick={acceptSelected}
                          className="bg-terracotta hover:bg-terracotta/90 text-white px-6 py-2.5 text-sm tracking-wider uppercase transition-colors font-medium"
                        >
                          {t("cookie.save")}
                        </button>
                        <button
                          onClick={acceptAll}
                          className="border border-cream/20 text-cream hover:border-cream/40 hover:text-cream px-6 py-2.5 text-sm tracking-wider uppercase transition-colors"
                        >
                          {t("cookie.acceptAll")}
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="banner"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="flex items-start gap-4">
                        <div className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-cream/10 shrink-0 mt-0.5">
                          <ShieldCheck className="w-5 h-5 text-terracotta" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-cream text-sm sm:text-base leading-relaxed">
                            {t("cookie.message")}
                          </p>
                          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-4">
                            <button
                              onClick={acceptAll}
                              className="bg-terracotta hover:bg-terracotta/90 text-white px-6 py-2.5 text-sm tracking-wider uppercase transition-colors font-medium"
                            >
                              {t("cookie.accept")}
                            </button>
                            <button
                              onClick={() => setShowPrefs(true)}
                              className="border border-cream/20 text-cream hover:border-cream/40 hover:text-cream px-6 py-2.5 text-sm tracking-wider uppercase transition-colors"
                            >
                              {t("cookie.manage")}
                            </button>
                          </div>
                        </div>
                        <button
                          onClick={dismiss}
                          className="text-cream/40 hover:text-cream/70 transition-colors p-1 shrink-0"
                          aria-label="Dismiss cookie banner"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
