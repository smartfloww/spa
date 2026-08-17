"use client";

import { BRAND } from "@/lib/spa-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Instagram,
  Facebook,
  Send,
  Check,
  Loader2,
} from "lucide-react";
import Image from "next/image";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

const MESSAGE_MAX_LENGTH = 500;

export function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "general",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Brief loading animation
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
      setTimeout(() => setFormSubmitted(false), 5000);
    }, 1000);
  };

  return (
    <div className="overflow-x-clip">
      {/* Header */}
      <section className="pt-24 sm:pt-32 pb-12 sm:pb-16 mesh-cream relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="eyebrow-label mb-4">
              Contact
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-warm-charcoal leading-tight mb-4 text-balance">
              Get in touch
            </h1>
            <p className="text-body max-w-2xl text-lg leading-relaxed">
              Call us, message us, or visit. We respond to all inquiries within the day.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="tag-pill">~4 hr response time</span>
              <span className="tag-pill">Viber & WhatsApp</span>
              <span className="tag-pill">Open daily 10 AM – 10 PM</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Contact Info — Enhanced with dividers, social hover animation, response note */}
            <motion.div {...fadeUp} className="lg:col-span-2">
              <div className="space-y-0">
                {/* Phone */}
                <div className="pb-8 border-b border-border/30">
                  <h3 className="text-sm font-medium tracking-wider uppercase text-warm-charcoal mb-4">
                    Phone
                  </h3>
                  <a
                    href={`tel:${BRAND.contact.phone}`}
                    className="flex items-center gap-3 text-lg text-warm-charcoal hover:text-terracotta transition-colors"
                  >
                    <Phone className="w-5 h-5 text-terracotta" />
                    {BRAND.contact.phone}
                  </a>
                  <p className="text-xs text-muted-foreground ml-8 mt-1">
                    Landline (Mon–Sun)
                  </p>
                </div>

                {/* Mobile/Viber */}
                <div className="py-8 border-b border-border/30">
                  <h3 className="text-sm font-medium tracking-wider uppercase text-warm-charcoal mb-4">
                    Mobile & Viber
                  </h3>
                  <a
                    href={`tel:${BRAND.contact.mobile}`}
                    className="flex items-center gap-3 text-lg text-warm-charcoal hover:text-terracotta transition-colors"
                  >
                    <MessageCircle className="w-5 h-5 text-terracotta" />
                    {BRAND.contact.mobile}
                  </a>
                  <p className="text-xs text-muted-foreground ml-8 mt-1">
                    For reservations and quick inquiries
                  </p>
                </div>

                {/* Email — with response time note */}
                <div className="py-8 border-b border-border/30">
                  <h3 className="text-sm font-medium tracking-wider uppercase text-warm-charcoal mb-4">
                    Email
                  </h3>
                  <a
                    href={`mailto:${BRAND.contact.email}`}
                    className="flex items-center gap-3 text-lg text-warm-charcoal hover:text-terracotta transition-colors"
                  >
                    <Mail className="w-5 h-5 text-terracotta" />
                    {BRAND.contact.email}
                  </a>
                  <p className="text-xs text-muted-foreground ml-8 mt-2 flex items-center gap-1.5">
                    <Clock className="w-3 h-3" />
                    We typically respond within 4 hours
                  </p>
                </div>

                {/* Location */}
                <div className="py-8 border-b border-border/30">
                  <h3 className="text-sm font-medium tracking-wider uppercase text-warm-charcoal mb-4">
                    Location
                  </h3>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-terracotta shrink-0 mt-0.5" />
                    <div>
                      <p className="text-warm-charcoal">
                        {BRAND.location.full}
                      </p>
                      <a
                        href={BRAND.location.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-terracotta text-sm mt-1 inline-block hover:underline"
                      >
                        Open in Google Maps →
                      </a>
                    </div>
                  </div>
                </div>

                {/* Hours */}
                <div className="py-8 border-b border-border/30">
                  <h3 className="text-sm font-medium tracking-wider uppercase text-warm-charcoal mb-4">
                    Hours
                  </h3>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-terracotta shrink-0 mt-0.5" />
                    <div className="text-sm space-y-1">
                      <p>
                        <span className="text-warm-charcoal">
                          {BRAND.hours.weekdays}:
                        </span>{" "}
                        <span className="text-muted-foreground">
                          {BRAND.hours.weekdayHours}
                        </span>
                      </p>
                      <p>
                        <span className="text-warm-charcoal">
                          {BRAND.hours.weekends}:
                        </span>{" "}
                        <span className="text-muted-foreground">
                          {BRAND.hours.weekendHours}
                        </span>
                      </p>
                      <p>
                        <span className="text-warm-charcoal">
                          {BRAND.hours.sunday}:
                        </span>{" "}
                        <span className="text-muted-foreground">
                          {BRAND.hours.sundayHours}
                        </span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Social — with hover scale animation */}
                <div className="pt-8">
                  <h3 className="text-sm font-medium tracking-wider uppercase text-warm-charcoal mb-4">
                    Follow Us
                  </h3>
                  <div className="flex gap-3">
                    <a
                      href={BRAND.contact.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-terracotta transition-all duration-300 border border-border px-4 py-2 hover:scale-105 hover:border-terracotta/40"
                    >
                      <Instagram className="w-4 h-4" />
                      {BRAND.social.instagram}
                    </a>
                    <a
                      href={BRAND.contact.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-terracotta transition-all duration-300 border border-border px-4 py-2 hover:scale-105 hover:border-terracotta/40"
                    >
                      <Facebook className="w-4 h-4" />
                      {BRAND.social.facebook}
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form — Enhanced with double border, accent bar, hover anim, char count, loading state */}
            <motion.div {...fadeUp} className="lg:col-span-3">
              {/* Double border effect: outer wrapper + inner card with small gap */}
              <div className="border border-border/40 p-1.5">
                <div className="relative bg-card border border-border/60 p-8 sm:p-12">
                  {/* Terracotta accent bar at top */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-terracotta" />

                  <h2 className="font-serif text-2xl text-warm-charcoal mb-2">
                    Send us a message
                  </h2>
                  <p className="text-muted-foreground text-sm mb-8">
                    We&rsquo;ll get back to you within the day. For immediate reservations, please call or Viber us.
                  </p>

                  {formSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-center py-12"
                    >
                      <div className="w-12 h-12 bg-olive/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Check className="w-6 h-6 text-olive" />
                      </div>
                      <h3 className="font-serif text-xl text-warm-charcoal mb-2">
                        Message received
                      </h3>
                      <p className="text-muted-foreground text-sm">
                        Thank you for reaching out. We&rsquo;ll respond within the day.
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="name" className="text-sm">
                            Full name
                          </Label>
                          <Input
                            id="name"
                            required
                            value={formData.name}
                            onChange={(e) =>
                              setFormData({ ...formData, name: e.target.value })
                            }
                            className="rounded-none border-border/60"
                            placeholder="Your name"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email" className="text-sm">
                            Email
                          </Label>
                          <Input
                            id="email"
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
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="phone" className="text-sm">
                            Phone (optional)
                          </Label>
                          <Input
                            id="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={(e) =>
                              setFormData({ ...formData, phone: e.target.value })
                            }
                            className="rounded-none border-border/60"
                            placeholder="+63 9XX XXX XXXX"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="subject" className="text-sm">
                            Subject
                          </Label>
                          <select
                            id="subject"
                            value={formData.subject}
                            onChange={(e) =>
                              setFormData({ ...formData, subject: e.target.value })
                            }
                            className="w-full h-9 rounded-none border border-border/60 bg-background px-3 text-sm"
                          >
                            <option value="general">General inquiry</option>
                            <option value="reservation">Reservation</option>
                            <option value="gift">Gift certificate</option>
                            <option value="feedback">Feedback</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label htmlFor="message" className="text-sm">
                            Message
                          </Label>
                          <span className={`text-xs tabular-nums ${
                            formData.message.length > MESSAGE_MAX_LENGTH * 0.9
                              ? "text-terracotta"
                              : "text-muted-foreground"
                          }`}>
                            {formData.message.length}/{MESSAGE_MAX_LENGTH}
                          </span>
                        </div>
                        <Textarea
                          id="message"
                          required
                          value={formData.message}
                          onChange={(e) => {
                            const val = e.target.value;
                            if (val.length <= MESSAGE_MAX_LENGTH) {
                              setFormData({ ...formData, message: val });
                            }
                          }}
                          className="rounded-none border-border/60 min-h-[120px]"
                          placeholder="How can we help?"
                          maxLength={MESSAGE_MAX_LENGTH}
                        />
                      </div>
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="bg-terracotta hover:bg-terracotta/90 text-white px-8 rounded-none text-sm tracking-wider uppercase w-full sm:w-auto transition-all duration-300 hover:scale-[1.02] hover:shadow-lg active:scale-[0.98] disabled:opacity-70 disabled:hover:scale-100 disabled:hover:shadow-none"
                      >
                        {isSubmitting ? (
                          <span className="flex items-center gap-2">
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Sending…
                          </span>
                        ) : (
                          <span className="flex items-center gap-2">
                            <Send className="w-4 h-4" />
                            Send Message
                          </span>
                        )}
                      </Button>
                    </form>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map / Location Image — Enhanced with address overlay and pulse button */}
      <section className="mt-12">
        <div className="aspect-[21/9] sm:aspect-[21/7] relative overflow-hidden">
          <Image
            src="/spa/images/building-exterior.png"
            alt="One Bonifacio High Street, BGC - ANILA location"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-warm-charcoal/30" />
          {/* Address text overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <div className="text-center">
              <p className="font-serif text-2xl sm:text-3xl text-cream mb-2">ANILA</p>
              <p className="text-cream/80 text-sm sm:text-base max-w-md">
                {BRAND.location.full}
              </p>
            </div>
            <a
              href={BRAND.location.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative bg-terracotta hover:bg-terracotta/90 text-white px-8 py-4 text-sm tracking-wider uppercase transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              {/* Pulse ring animation */}
              <span className="absolute inset-0 rounded-none bg-terracotta/40 animate-ping" />
              <span className="relative flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Open in Google Maps
              </span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
