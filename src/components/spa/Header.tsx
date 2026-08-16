"use client";

import { useState, useEffect, useCallback } from "react";
import { useNavigation, type PageId } from "@/lib/navigation";
import { useUIStore } from "@/lib/ui-store";
import { BRAND } from "@/lib/spa-data";
import { useTranslation, useLanguage } from "@/lib/i18n";
import { Menu, X, Phone, ArrowUp, Eye, Wand2, MoreHorizontal } from "lucide-react";
import { ThemeSwitcher } from "@/components/spa/ThemeSwitcher";
import { CurrencySelector } from "@/components/spa/CurrencySelector";
import { LanguageToggle } from "@/components/spa/LanguageToggle";
import { VirtualTour } from "@/components/spa/VirtualTour";
import { WishlistHeaderButton } from "@/components/spa/WishlistHeaderButton";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

const NAV_ITEMS: { id: PageId; labelKey: string }[] = [
  { id: "home", labelKey: "nav.home" },
  { id: "treatments", labelKey: "nav.treatments" },
  { id: "packages", labelKey: "nav.packages" },
  { id: "about", labelKey: "nav.about" },
  { id: "team", labelKey: "nav.team" },
  { id: "journal", labelKey: "nav.journal" },
  { id: "contact", labelKey: "nav.contact" },
];

const ANNOUNCEMENT_KEY = "anila-announcement-dismissed";

export function Header() {
  const { currentPage, navigate } = useNavigation();
  const setQuizOpen = useUIStore((s) => s.setQuizOpen);
  const t = useTranslation();
  const lang = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // Lazy init: read sessionStorage only on the client
  const [announcementDismissed, setAnnouncementDismissed] = useState(() => {
    if (typeof window === "undefined") return true;
    try {
      return sessionStorage.getItem(ANNOUNCEMENT_KEY) === "true";
    } catch {
      return false;
    }
  });
  const [tourOpen, setTourOpen] = useState(false);

  const dismissAnnouncement = useCallback(() => {
    setAnnouncementDismissed(true);
    try {
      sessionStorage.setItem(ANNOUNCEMENT_KEY, "true");
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      setMoreOpen(false);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (page: PageId) => {
    navigate(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const isHomeHero = currentPage === "home" && !scrolled;
  const logoColor = isHomeHero ? "text-cream" : "text-warm-charcoal";
  const navTextColor = isHomeHero ? "text-cream/85 hover:text-cream" : "text-muted-foreground hover:text-foreground";
  const activeNavColor = "text-terracotta font-medium";
  const phoneColor = isHomeHero ? "text-cream/85 hover:text-cream" : "text-muted-foreground hover:text-foreground";

  // When announcement is visible on desktop, the header needs to sit below it
  const showAnnouncement = !announcementDismissed;

  return (
    <>
      {/* Announcement Bar — hidden on mobile (< sm) to avoid viewport crowding */}
      <AnimatePresence>
        {showAnnouncement && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" as const }}
            className="fixed top-0 left-0 right-0 z-[60] overflow-hidden hidden sm:block"
          >
            <div className="bg-terracotta text-cream/95 py-1.5 px-4 flex items-center justify-center relative">
              <p className="text-xs tracking-wide text-center pr-8">
                {t("announcement.text")}
              </p>
              <button
                onClick={dismissAnnouncement}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center text-cream/60 hover:text-cream transition-colors"
                aria-label="Dismiss announcement"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <header
        className={`fixed left-0 right-0 z-50 transition-all duration-500 ${
          showAnnouncement ? "sm:top-[33px]" : "top-0"
        } ${
          scrolled
            ? "bg-background/95 backdrop-blur-md shadow-[0_1px_0_0_var(--border)]"
            : currentPage === "home"
            ? "bg-transparent"
            : "bg-background/80 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <button
              onClick={() => handleNav("home")}
              className="flex items-center gap-3 group"
              aria-label="Go to homepage"
            >
              <span
                className={`font-serif text-2xl sm:text-3xl tracking-wide transition-colors duration-500 ${logoColor}`}
              >
                {BRAND.name}
              </span>
            </button>

            {/* Desktop Nav — first 5 items always visible; Journal/Contact/Tour/Quiz in 'More' dropdown */}
            <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1">
              {NAV_ITEMS.slice(0, 5).map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`relative px-3 xl:px-4 py-2 text-sm tracking-wide transition-colors duration-200 whitespace-nowrap ${
                    currentPage === item.id ? activeNavColor : navTextColor
                  }`}
                >
                  {t(item.labelKey)}
                  {currentPage === item.id && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-3 right-3 xl:left-4 xl:right-4 h-0.5 bg-terracotta"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </button>
              ))}
              {/* More dropdown */}
              <div className="relative">
                <button
                  onClick={() => setMoreOpen((v) => !v)}
                  className={`px-3 xl:px-4 py-2 text-sm tracking-wide transition-colors duration-200 flex items-center gap-1.5 whitespace-nowrap ${moreOpen ? activeNavColor : navTextColor}`}
                  aria-haspopup="menu"
                  aria-expanded={moreOpen}
                >
                  {t("nav.more")}
                  <MoreHorizontal className="w-3.5 h-3.5" />
                </button>
                <AnimatePresence>
                  {moreOpen && (
                    <>
                      <button
                        className="fixed inset-0 z-40 cursor-default"
                        aria-hidden="true"
                        tabIndex={-1}
                        onClick={() => setMoreOpen(false)}
                      />
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.18 }}
                        className="absolute right-0 top-full mt-2 w-56 bg-background border border-border shadow-xl z-50 py-2"
                        role="menu"
                      >
                        {NAV_ITEMS.slice(5).map((item) => (
                          <button
                            key={item.id}
                            onClick={() => { handleNav(item.id); setMoreOpen(false); }}
                            className={`block w-full text-left px-4 py-2.5 text-sm transition-colors ${
                              currentPage === item.id ? "text-terracotta bg-terracotta/5" : "hover:bg-muted/60 text-foreground"
                            }`}
                            role="menuitem"
                          >
                            {t(item.labelKey)}
                          </button>
                        ))}
                        <div className="my-1.5 h-px bg-border/60" />
                        <button
                          onClick={() => { setTourOpen(true); setMoreOpen(false); }}
                          className="flex items-center gap-2 w-full text-left px-4 py-2.5 text-sm hover:bg-muted/60 text-foreground transition-colors"
                          role="menuitem"
                        >
                          <Eye className="w-4 h-4 text-terracotta" />
                          {t("nav.tour")}
                        </button>
                        <button
                          onClick={() => { setQuizOpen(true); setMoreOpen(false); }}
                          className="flex items-center gap-2 w-full text-left px-4 py-2.5 text-sm hover:bg-muted/60 text-foreground transition-colors"
                          role="menuitem"
                        >
                          <Wand2 className="w-4 h-4 text-terracotta" />
                          {t("nav.findTreatment")}
                        </button>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            </nav>

            {/* Desktop Book CTA — right cluster, tighter spacing */}
            <div className="hidden lg:flex items-center gap-1.5 xl:gap-2">
              <a
                href={`tel:${BRAND.contact.phone}`}
                className={`${phoneColor} transition-colors p-1.5 hover:text-terracotta`}
                aria-label="Call us"
              >
                <Phone className="w-4 h-4" />
              </a>
              <WishlistHeaderButton isHomeHero={isHomeHero} />
              <span className="w-px h-4 bg-border/60" aria-hidden="true" />
              <LanguageToggle />
              <CurrencySelector />
              <ThemeSwitcher isHomeHero={isHomeHero} />
              <Button
                onClick={() => handleNav("book")}
                className="bg-terracotta hover:bg-terracotta/90 text-white px-5 xl:px-6 rounded-none text-sm tracking-wider uppercase min-h-[44px]"
              >
                {t("nav.bookNow")}
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden p-2 transition-colors ${isHomeHero ? "text-cream" : "text-foreground"}`}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-40 bg-black/40 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-[85%] max-w-sm bg-background shadow-2xl lg:hidden"
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between px-6 h-16">
                  <span className="font-serif text-2xl tracking-wide text-warm-charcoal">
                    {BRAND.name}
                  </span>
                  <button
                    onClick={() => setMobileOpen(false)}
                    className="p-2"
                    aria-label="Close menu"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {/* Announcement for mobile users */}
                <div className="px-6 py-3 bg-terracotta/10 border-y border-terracotta/20">
                  <p className="text-terracotta text-xs tracking-wide leading-relaxed">
                    {t("announcement.text")}
                  </p>
                </div>

                <nav className="flex flex-col px-6 py-4 flex-1">
                  {NAV_ITEMS.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleNav(item.id)}
                      className={`py-4 text-left text-lg border-b border-border/50 transition-colors ${
                        currentPage === item.id
                          ? "text-terracotta font-medium"
                          : "text-foreground"
                      }`}
                    >
                      {t(item.labelKey)}
                    </button>
                  ))}

                  {/* Virtual Tour link in mobile menu */}
                  <button
                    onClick={() => {
                      setMobileOpen(false);
                      setTourOpen(true);
                    }}
                    className="py-4 text-left text-lg border-b border-border/50 text-foreground flex items-center gap-2 transition-colors hover:text-terracotta"
                  >
                    <Eye className="w-4 h-4" />
                    {t("nav.tour")}
                  </button>

                  {/* Treatment Quiz link in mobile menu */}
                  <button
                    onClick={() => {
                      setMobileOpen(false);
                      setQuizOpen(true);
                    }}
                    className="py-4 text-left text-lg border-b border-border/50 text-foreground flex items-center gap-2 transition-colors hover:text-terracotta"
                  >
                    <Wand2 className="w-4 h-4" />
                    {t("nav.findTreatment")}
                  </button>

                  {/* Subtle separator before utility items */}
                  <div className="my-3 h-px bg-border/40" />

                  {/* Language toggle for mobile */}
                  <LanguageToggle variant="mobile" />

                  {/* Currency selector for mobile */}
                  <CurrencySelector variant="mobile" />

                  {/* Dark mode toggle */}
                  <div className="flex items-center justify-between py-4">
                    <span className="text-foreground text-lg">{t("header.appearance")}</span>
                    <ThemeSwitcher />
                  </div>

                  {/* Booking CTA */}
                  <button
                    onClick={() => handleNav("book")}
                    className="mt-4 py-4 bg-terracotta text-white text-center text-lg tracking-wider uppercase rounded-none"
                  >
                    {t("nav.bookNow")}
                  </button>
                </nav>
                <div className="px-6 pb-8 text-sm text-muted-foreground space-y-2">
                  <a
                    href={`tel:${BRAND.contact.phone}`}
                    className="block hover:text-terracotta transition-colors"
                  >
                    {BRAND.contact.phone}
                  </a>
                  <a
                    href={`mailto:${BRAND.contact.email}`}
                    className="block hover:text-terracotta transition-colors"
                  >
                    {BRAND.contact.email}
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Virtual Tour Modal */}
      <VirtualTour open={tourOpen} onClose={() => setTourOpen(false)} />

      {/* Scroll to Top Button */}
      <AnimatePresence>
        {scrolled && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-20 right-6 z-40 w-11 h-11 bg-warm-charcoal/90 hover:bg-warm-charcoal text-cream flex items-center justify-center shadow-lg transition-colors lg:bottom-6"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Sticky Mobile Booking Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-warm-charcoal/95 backdrop-blur-md border-t border-cream/10 safe-bottom">
        <div className="flex items-center justify-between px-4 py-3 gap-3">
          <div className="min-w-0">
            <p className="text-cream text-sm font-medium truncate">{t("nav.bookNow")}</p>
            <p className="text-cream/50 text-xs">{t("common.from")} ₱1,200 · {t("common.openDaily")}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={`tel:${BRAND.contact.phone}`}
              className="w-10 h-10 flex items-center justify-center border border-cream/20 text-cream hover:border-terracotta hover:text-terracotta transition-colors"
              aria-label="Call to book"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              onClick={() => {
                navigate("book");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="bg-terracotta hover:bg-terracotta/90 text-white px-5 py-2.5 text-xs tracking-wider uppercase transition-colors font-medium"
            >
              {t("nav.book")}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
