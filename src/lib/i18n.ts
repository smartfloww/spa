import { useSyncExternalStore } from "react";

// ============================================================
// ANILA — Lightweight English / Tagalog i18n
// Built for the Filipino market. Uses an external store with
// useSyncExternalStore so any component can subscribe and
// re-render when the language changes.
// ============================================================

export type Language = "en" | "tl";

const STORAGE_KEY = "anila-lang";
const DEFAULT_LANGUAGE: Language = "en";

// ── Translation dictionary ──
// Only key UI strings are translated; long-form content (treatment
// descriptions, journal articles) stays in English to keep the
// codebase maintainable and because most spa guests in BGC read
// English comfortably.
export const TRANSLATIONS: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    "nav.home": "Home",
    "nav.treatments": "Treatments",
    "nav.packages": "Packages",
    "nav.about": "About",
    "nav.team": "Our Team",
    "nav.journal": "Journal",
    "nav.contact": "Contact",
    "nav.tour": "Tour",
    "nav.quiz": "Quiz",
    "nav.more": "More",
    "nav.bookNow": "Book Now",
    "nav.book": "Book",
    "nav.findTreatment": "Find Your Treatment",

    // Header / Announcement
    "announcement.text": "✦ Free herbal steam bath with any 90-min treatment this June — Book now ✦",
    "header.appearance": "Appearance",
    "header.currency": "Currency",
    "header.language": "Language",

    // Hero
    "hero.eyebrow": "A Filipino Wellness House",
    "hero.title": "Return to yourself.",
    "hero.subtitle": "Where traditional Filipino healing meets contemporary practice. In the heart of BGC.",
    "hero.bookSession": "Book a Session",
    "hero.viewTreatments": "View Treatments",
    "hero.quizCta": "Not sure? Take the 30-sec quiz",
    "hero.location": "One Bonifacio High Street, BGC",

    // Promo
    "promo.summer": "Summer Refresh —",
    "promo.summerDesc": "Book any 90-minute treatment this June and receive a complimentary 30-min herbal steam bath.",
    "promo.bookNow": "Book now →",

    // Common
    "common.from": "From",
    "common.openDaily": "Open daily",
    "common.viewDetails": "View Details",
    "common.bookThis": "Book This",
    "common.compare": "Compare Treatments",
    "common.signature": "Signature",
    "common.booked": "Booked",
    "common.onWaitlist": "On waitlist",
    "common.available": "available",
    "common.of": "of",

    // Treatments page
    "treatments.eyebrow": "Treatment Menu",
    "treatments.title": "Our Treatments",
    "treatments.subtitle": "Every treatment at ANILA is designed with intention. We don’t offer a generic spa menu — we offer considered care for specific needs.",
    "treatments.searchPlaceholder": "Search treatments…",
    "treatments.maxPrice": "Max price",
    "treatments.all": "All",
    "treatments.recentlyViewed": "Recently viewed",
    "treatments.clear": "Clear",
    "treatments.noMatch": "No treatments match",
    "treatments.tryDifferent": "Try a different search or price filter.",
    "treatments.resetFilters": "Reset filters",
    "treatments.needHand": "Need a hand?",
    "treatments.notSure": "Not sure which treatment is right for you?",
    "treatments.notSureDesc": "Take our 30-second quiz for a personalised shortlist — or call us on Viber and our team will help you choose based on how your body feels today.",
    "treatments.takeQuiz": "Take the Quiz",
    "treatments.bookConsultation": "Book a Consultation",

    // Book page
    "book.eyebrow": "Reservations",
    "book.title": "Book a Session",
    "book.subtitle": "Select your treatment, choose your time, and we’ll confirm within 2 hours. For immediate booking, call or Viber us.",
    "book.step.service": "Service",
    "book.step.datetime": "Date & Time",
    "book.step.details": "Your Details",
    "book.step.confirm": "Confirm",
    "book.treatment": "Treatment",
    "book.treatmentDesc": "Choose an individual treatment from our menu — from signature hilot to targeted deep tissue.",
    "book.browseTreatments": "Browse treatments",
    "book.package": "Package",
    "book.packageDesc": "Book a complete spa experience — curated rituals for half-day or full-day wellness journeys.",
    "book.browsePackages": "Browse packages",
    "book.backToOptions": "← Back to options",
    "book.selectTreatment": "Select a treatment",
    "book.selectPackage": "Select a package",
    "book.chooseDate": "Choose date & time",
    "book.bookingFor": "Booking for:",
    "book.preferredDate": "Preferred date",
    "book.preferredTime": "Preferred time",
    "book.selectDatePrompt": "Select a date to see available time slots.",
    "book.guests": "Number of guests",
    "book.yourDetails": "Your details",
    "book.fullName": "Full name",
    "book.email": "Email address",
    "book.phone": "Phone (mobile preferred)",
    "book.specialRequests": "Special requests (optional)",
    "book.specialRequestsPlaceholder": "Allergies, preferred therapist, celebrations…",
    "book.reviewTitle": "Review your reservation",
    "book.continue": "Continue",
    "book.back": "Back",
    "book.confirmReservation": "Confirm Reservation",
    "book.waitlistTitle": "Join waitlist for",
    "book.waitlistDesc": "This slot is currently booked. If it opens up, we’ll text you immediately and hold it for 15 minutes.",
    "book.waitlistNote": "No charge to join. We typically see ~30% of bookings shift.",
    "book.joinWaitlist": "Join waitlist",
    "book.maybeLater": "Maybe later",
    "book.joining": "Joining…",
    "book.waitlistJoined": "You’re on the waitlist for",
    "book.waitlistNotify": "We’ll text you if one opens up.",

    // Contact
    "contact.eyebrow": "Get in touch",
    "contact.title": "Contact",
    "contact.subtitle": "Questions, special requests, or just want to say hello? We respond to every message.",
    "contact.phone": "Phone",
    "contact.email": "Email",
    "contact.visit": "Visit",
    "contact.hours": "Hours",
    "contact.responseTime": "We typically respond within 4 hours.",
    "contact.openMaps": "Open in Google Maps",

    // Cookie consent
    "cookie.message": "We use cookies to enhance your experience and analyze site traffic. By continuing, you agree to our use of cookies in compliance with the Philippine Data Privacy Act of 2012 (RA 10173).",
    "cookie.accept": "Accept",
    "cookie.manage": "Manage Preferences",
    "cookie.essential": "Essential",
    "cookie.analytics": "Analytics",
    "cookie.marketing": "Marketing",
    "cookie.save": "Save Preferences",
    "cookie.acceptAll": "Accept All",
    "cookie.title": "Cookie Preferences",

    // Footer
    "footer.tagline": "Return to yourself.",
    "footer.quickLinks": "Quick Links",
    "footer.getInTouch": "Get in Touch",
    "footer.newsletter": "Wellness tips, seasonal offers, no spam.",
    "footer.subscribe": "Subscribe",
    "footer.subscribed": "Thank you for subscribing!",
    "footer.emailPlaceholder": "Your email",
  },
  tl: {
    // Navigation
    "nav.home": "Home",
    "nav.treatments": "Mga Gamot",
    "nav.packages": "Mga Pakete",
    "nav.about": "Tungkol",
    "nav.team": "Aming Koponan",
    "nav.journal": "Talaarawan",
    "nav.contact": "Tawag",
    "nav.tour": "Tour",
    "nav.quiz": "Quiz",
    "nav.more": "Iba pa",
    "nav.bookNow": "Mag-book Ngayon",
    "nav.book": "Book",
    "nav.findTreatment": "Hanapin ang Gamot Mo",

    // Header / Announcement
    "announcement.text": "✦ Libreng herbal steam bath sa anumang 90-min gamot ngayong Hunyo — Mag-book na ✦",
    "header.appearance": "Anyo",
    "header.currency": "Pera",
    "header.language": "Wika",

    // Hero
    "hero.eyebrow": "Isang Filipino Wellness House",
    "hero.title": "Balik sa sarili.",
    "hero.subtitle": "Saan ang tradisyonal na Filipino pagpapagaling ay nakakasalubong ng kontemporaryong praktis. Sa puso ng BGC.",
    "hero.bookSession": "Mag-book ng Sesyon",
    "hero.viewTreatments": "Tingnan ang Mga Gamot",
    "hero.quizCta": "Hindi sigurado? 30-seg lang ang quiz",
    "hero.location": "One Bonifacio High Street, BGC",

    // Promo
    "promo.summer": "Summer Refresh —",
    "promo.summerDesc": "Mag-book ng anumang 90-minutong gamot ngayong Hunyo at makatanggap ng libreng 30-min herbal steam bath.",
    "promo.bookNow": "Mag-book na →",

    // Common
    "common.from": "Mula",
    "common.openDaily": "Bukas araw-araw",
    "common.viewDetails": "Tingnan ang Detalye",
    "common.bookThis": "I-book Ito",
    "common.compare": "Ihambing ang Mga Gamot",
    "common.signature": "Signature",
    "common.booked": "Naka-book na",
    "common.onWaitlist": "Sa waitlist",
    "common.available": "bakante",
    "common.of": "ng",

    // Treatments page
    "treatments.eyebrow": "Menu ng Gamot",
    "treatments.title": "Aming Mga Gamot",
    "treatments.subtitle": "Bawat gamot sa ANILA ay dinisenyo ng intensyon. Hindi kami nag-aalok ng generic spa menu — nag-aalok kami ng maingat na pangangalaga para sa mga partikular na pangangailangan.",
    "treatments.searchPlaceholder": "Maghanap ng gamot…",
    "treatments.maxPrice": "Pinakamataas na presyo",
    "treatments.all": "Lahat",
    "treatments.recentlyViewed": "Kamakailang tiningnan",
    "treatments.clear": "Burahin",
    "treatments.noMatch": "Walang gamot na tugma",
    "treatments.tryDifferent": "Subukan ibang search o price filter.",
    "treatments.resetFilters": "I-reset ang filters",
    "treatments.needHand": "Kailangan ng tulong?",
    "treatments.notSure": "Hindi sigurado kung aling gamot ang tama para sa iyo?",
    "treatments.notSureDesc": "Kumuha ng aming 30-segundong quiz para sa personalised shortlist — o tawagan kami sa Viber at tutulungan ka ng aming koponan.",
    "treatments.takeQuiz": "Kunin ang Quiz",
    "treatments.bookConsultation": "Mag-book ng Konsulta",

    // Book page
    "book.eyebrow": "Mga Reserbasyon",
    "book.title": "Mag-book ng Sesyon",
    "book.subtitle": "Piliin ang gamot, piliin ang oras, at kukumpirma kami sa loob ng 2 oras. Para sa agarang booking, tawag o Viber kami.",
    "book.step.service": "Serbisyo",
    "book.step.datetime": "Petsa & Oras",
    "book.step.details": "Iyong Detalye",
    "book.step.confirm": "Kumpirmahin",
    "book.treatment": "Gamot",
    "book.treatmentDesc": "Pumili ng indibidwal na gamot mula sa aming menu — mula sa signature hilot hanggang targeted deep tissue.",
    "book.browseTreatments": "Tingnan ang mga gamot",
    "book.package": "Pakete",
    "book.packageDesc": "Mag-book ng kumpletong spa experience — curated rituals para sa half-day o full-day wellness.",
    "book.browsePackages": "Tingnan ang mga pakete",
    "book.backToOptions": "← Bumalik sa options",
    "book.selectTreatment": "Pumili ng gamot",
    "book.selectPackage": "Pumili ng pakete",
    "book.chooseDate": "Piliin ang petsa & oras",
    "book.bookingFor": "Booking para sa:",
    "book.preferredDate": "Preferred na petsa",
    "book.preferredTime": "Preferred na oras",
    "book.selectDatePrompt": "Pumili ng petsa para makita ang bakanteng time slots.",
    "book.guests": "Bilang ng bisita",
    "book.yourDetails": "Iyong detalye",
    "book.fullName": "Buong pangalan",
    "book.email": "Email address",
    "book.phone": "Telepono (mobile preferred)",
    "book.specialRequests": "Espesyal na hiling (opsyonal)",
    "book.specialRequestsPlaceholder": "Allergies, preferred therapist, pagdiriwang…",
    "book.reviewTitle": "Suriin ang iyong reserbasyon",
    "book.continue": "Magpatuloy",
    "book.back": "Bumalik",
    "book.confirmReservation": "Kumpirmahin ang Reserbasyon",
    "book.waitlistTitle": "Sumali sa waitlist para sa",
    "book.waitlistDesc": "Kasalukuyang naka-book ang slot na ito. Kung magbakante, tatawagan ka agad at hahawakan namin ng 15 minuto.",
    "book.waitlistNote": "Walang bayad sumali. ~30% ng bookings ay nagbabago.",
    "book.joinWaitlist": "Sumali sa waitlist",
    "book.maybeLater": "Siguro mamaya",
    "book.joining": "Kasali…",
    "book.waitlistJoined": "Nasa waitlist ka para sa",
    "book.waitlistNotify": "Tatawagan ka namin kung may magbakante.",

    // Contact
    "contact.eyebrow": "Makipag-ugnayan",
    "contact.title": "Tawag",
    "contact.subtitle": "Mga tanong, espesyal na hiling, o gustong magpaalam? Tumutugon kami sa bawat mensahe.",
    "contact.phone": "Telepono",
    "contact.email": "Email",
    "contact.visit": "Bisitahin",
    "contact.hours": "Oras",
    "contact.responseTime": "Karaniwang tumutugon kami sa loob ng 4 oras.",
    "contact.openMaps": "Buksan sa Google Maps",

    // Cookie consent
    "cookie.message": "Gumagamit kami ng cookies para mapahusay ang iyong karanasan at masuri ang trapiko ng site. Sa pagpapatuloy, sumasang-ayon ka sa aming paggamit ng cookies alinsunod sa Philippine Data Privacy Act of 2012 (RA 10173).",
    "cookie.accept": "Tanggapin",
    "cookie.manage": "Pamahalaan ang Preferences",
    "cookie.essential": "Essential",
    "cookie.analytics": "Analytics",
    "cookie.marketing": "Marketing",
    "cookie.save": "I-save ang Preferences",
    "cookie.acceptAll": "Tanggapin Lahat",
    "cookie.title": "Cookie Preferences",

    // Footer
    "footer.tagline": "Balik sa sarili.",
    "footer.quickLinks": "Mga Quick Link",
    "footer.getInTouch": "Makipag-ugnayan",
    "footer.newsletter": "Wellness tips, seasonal offers, walang spam.",
    "footer.subscribe": "Mag-subscribe",
    "footer.subscribed": "Salamat sa pag-subscribe!",
    "footer.emailPlaceholder": "Iyong email",
  },
};

// ── External store (same pattern as currency.ts) ──

type Listener = () => void;

let currentLang: Language = DEFAULT_LANGUAGE;
const listeners = new Set<Listener>();

function notify() {
  for (const l of listeners) l();
}

function subscribe(listener: Listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return currentLang;
}

/** Initialise from localStorage on the client (call once on app mount). */
export function initLanguageFromStorage() {
  if (typeof window === "undefined") return;
  try {
    const stored = localStorage.getItem(STORAGE_KEY) as Language | null;
    if (stored === "en" || stored === "tl") {
      currentLang = stored;
      notify();
    }
  } catch {
    // ignore
  }
}

export function setLanguage(lang: Language) {
  if (currentLang === lang) return;
  currentLang = lang;
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // ignore
  }
  notify();
}

/** React hook — re-renders the component when language changes. */
export function useLanguage(): Language {
  return useSyncExternalStore(subscribe, getSnapshot, () => DEFAULT_LANGUAGE);
}

/**
 * Translation hook — returns a `t(key)` function that looks up the string
 * for the current language. Falls back to English if the key is missing.
 */
export function useTranslation() {
  const lang = useLanguage();
  return function t(key: string): string {
    return TRANSLATIONS[lang]?.[key] ?? TRANSLATIONS.en[key] ?? key;
  };
}

/** Non-hook translation function for places that can't use hooks. */
export function translate(key: string): string {
  return TRANSLATIONS[currentLang]?.[key] ?? TRANSLATIONS.en[key] ?? key;
}
