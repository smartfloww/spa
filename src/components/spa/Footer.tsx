"use client";

import { useState } from "react";
import { BRAND } from "@/lib/spa-data";
import { useNavigation, type PageId } from "@/lib/navigation";
import { Instagram, Facebook, Phone, Mail, MapPin, Send, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Footer() {
  const { navigate } = useNavigation();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleNav = (page: PageId) => {
    navigate(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/\S+@\S+\.\S+/.test(email)) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 5000);
  };

  return (
    <footer className="relative bg-warm-charcoal text-cream/80 overflow-hidden">
      {/* Subtle grain texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: "256px 256px",
        }}
      />

      {/* Newsletter Strip */}
      <div className="relative border-b border-cream/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-center sm:text-left">
              <h4 className="font-serif text-xl text-cream mb-1">Stay in the loop</h4>
              <p className="text-cream/50 text-sm">
                Wellness tips, seasonal offers, no spam.
              </p>
            </div>
            <form onSubmit={handleSubscribe} className="flex gap-2 w-full sm:w-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                aria-label="Email for newsletter"
                className="bg-cream/10 border border-cream/20 text-cream placeholder:text-cream/30 px-4 py-2.5 text-sm flex-1 sm:w-64 focus:outline-none focus:border-terracotta transition-colors min-h-[44px]"
              />
              <button
                type="submit"
                className="bg-terracotta hover:bg-terracotta/90 text-white px-6 py-2.5 text-sm tracking-wider uppercase transition-colors whitespace-nowrap min-h-[44px] flex items-center gap-2"
              >
                <AnimatePresence mode="wait">
                  {subscribed ? (
                    <motion.span
                      key="ok"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      className="flex items-center gap-2"
                    >
                      <Check className="w-4 h-4" />
                      Subscribed
                    </motion.span>
                  ) : (
                    <motion.span
                      key="subscribe"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      className="flex items-center gap-2"
                    >
                      <Send className="w-3.5 h-3.5" />
                      Subscribe
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </form>
          </div>
          <AnimatePresence>
            {subscribed && (
              <motion.p
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="text-cream/60 text-xs mt-3 text-center sm:text-right"
              >
                Thank you for subscribing!
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Main Footer */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        {/* Decorative tagline */}
        <div className="text-center mb-12">
          <p className="font-serif text-lg sm:text-xl text-cream/30 italic tracking-wide">
            Return to yourself.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-12">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="font-serif text-3xl text-cream tracking-wide mb-4">
              {BRAND.name}
            </h3>
            <p className="text-cream/60 text-sm leading-relaxed mb-6">
              {BRAND.description}
            </p>
            <div className="flex items-center gap-4">
              <a
                href={BRAND.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-11 h-11 border border-cream/20 hover:border-terracotta hover:text-terracotta transition-colors rounded-none"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={BRAND.contact.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-11 h-11 border border-cream/20 hover:border-terracotta hover:text-terracotta transition-colors rounded-none"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links — with header */}
          <div>
            <h4 className="text-cream text-sm font-medium tracking-wider uppercase mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { id: "treatments" as PageId, label: "Treatments" },
                { id: "packages" as PageId, label: "Packages" },
                { id: "about" as PageId, label: "About" },
                { id: "team" as PageId, label: "Our Team" },
                { id: "journal" as PageId, label: "Wellness Journal" },
                { id: "contact" as PageId, label: "Contact" },
                { id: "book" as PageId, label: "Book Now" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleNav(link.id)}
                    className="text-cream/60 hover:text-terracotta transition-colors text-sm py-1.5 min-h-[44px] flex items-center link-underline"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours — slightly more prominent */}
          <div>
            <h4 className="text-cream text-sm font-medium tracking-wider uppercase mb-6">
              Hours
            </h4>
            <div className="space-y-3 text-sm">
              <div className="border-l-2 border-terracotta/60 pl-3">
                <p className="text-cream/90 font-medium">{BRAND.hours.weekdays}</p>
                <p className="text-cream/60">{BRAND.hours.weekdayHours}</p>
              </div>
              <div className="border-l-2 border-terracotta/60 pl-3">
                <p className="text-cream/90 font-medium">{BRAND.hours.weekends}</p>
                <p className="text-cream/60">{BRAND.hours.weekendHours}</p>
              </div>
              <div className="border-l-2 border-terracotta/60 pl-3">
                <p className="text-cream/90 font-medium">{BRAND.hours.sunday}</p>
                <p className="text-cream/60">{BRAND.hours.sundayHours}</p>
              </div>
            </div>
          </div>

          {/* Contact — with "Get in Touch" header */}
          <div>
            <h4 className="text-cream text-sm font-medium tracking-wider uppercase mb-6">
              Get in Touch
            </h4>
            <div className="space-y-4 text-sm">
              <a
                href={`tel:${BRAND.contact.phone}`}
                className="flex items-center gap-3 text-cream/60 hover:text-terracotta transition-colors min-h-[44px]"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>{BRAND.contact.phone}</span>
              </a>
              <a
                href={`mailto:${BRAND.contact.email}`}
                className="flex items-center gap-3 text-cream/60 hover:text-terracotta transition-colors min-h-[44px]"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>{BRAND.contact.email}</span>
              </a>
              <a
                href={BRAND.location.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-cream/60 hover:text-terracotta transition-colors"
              >
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{BRAND.location.full}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Terracotta divider between main content and disclaimer */}
      <div className="relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-terracotta/40 to-transparent" />
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream/40">
            <p>
              © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
            </p>
            <p>
              A fictional wellness brand. This website is a design concept.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
