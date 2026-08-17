// ============================================================
// ANILA — A Filipino Wellness House
// Complete brand data, treatments, packages, team, and content
// ============================================================

export const BRAND = {
  name: "ANILA",
  tagline: "Return to yourself.",
  description:
    "A Filipino wellness house where traditional healing meets contemporary practice.",
  longDescription:
    "ANILA takes its name from anil — the gentle breeze that carries the scent of healing herbs through open windows. We believe wellness is not something you acquire; it is something you return to. Our practice draws from centuries of Filipino healing tradition — hilot, dagdagay, and the restorative power of local botanicals — refined with evidence-based techniques and delivered in a space designed for calm.",
  location: {
    name: "One Bonifacio High Street",
    floor: "5th Floor",
    area: "BGC, Taguig City",
    full: "5th Floor, One Bonifacio High Street, BGC, Taguig City 1634",
    mapUrl:
      "https://www.google.com/maps?q=One+Bonifacio+High+Street+BGC+Taguig",
  },
  contact: {
    phone: "+63 2 8856 1200",
    mobile: "+63 917 812 3456",
    email: "hello@anila.ph",
    viber: "+63 917 812 3456",
    instagram: "https://instagram.com/anila.wellness",
    facebook: "https://facebook.com/anilawellness",
    instagramHandle: "@anila.wellness",
  },
  hours: {
    weekdays: "Monday – Thursday",
    weekdayHours: "10:00 AM – 9:00 PM",
    weekends: "Friday – Saturday",
    weekendHours: "10:00 AM – 10:00 PM",
    sunday: "Sunday",
    sundayHours: "10:00 AM – 8:00 PM",
    lastAppointment: "Last appointment accepted 1 hour before closing.",
  },
  social: {
    instagram: "@anila.wellness",
    facebook: "anilawellness",
  },
} as const;

// ── TREATMENT CATEGORIES ──

export type Treatment = {
  id: string;
  name: string;
  subtitle?: string;
  description: string;
  duration: number; // minutes
  price: number; // Philippine Peso
  image?: string;
  benefits?: string[];
  isSignature?: boolean;
};

export type TreatmentCategory = {
  id: string;
  name: string;
  description: string;
  treatments: Treatment[];
};

export const TREATMENT_CATEGORIES: TreatmentCategory[] = [
  {
    id: "massage",
    name: "Massage & Body",
    description:
      "From our signature hilot restoration to targeted deep tissue work, each session is tailored to how your body feels today.",
    treatments: [
      {
        id: "hilot-restoration",
        name: "Hilot Restoration",
        subtitle: "Signature",
        description:
          "The Filipino art of hilot uses slow, intentional strokes with warmed virgin coconut oil to release deep-seated tension. Our therapists are trained in the traditional upward stroke method — working with the body's natural flow to encourage circulation and restoration. This is not a routine massage; it is a practice rooted in centuries of Filipino healing.",
        duration: 60,
        price: 1800,
        image: "/spa/images/hilot-massage.png",
        benefits: [
          "Deep muscle tension release",
          "Improved circulation",
          "Traditional Filipino healing technique",
          "Warm virgin coconut oil application",
        ],
        isSignature: true,
      },
      {
        id: "hilot-90",
        name: "Hilot Restoration",
        subtitle: "Extended",
        description:
          "The full hilot experience with additional time for focused work on areas of chronic holding. The extended session allows your therapist to work more deeply through layers of tension, particularly in the shoulders, lower back, and legs.",
        duration: 90,
        price: 2500,
        image: "/spa/images/hilot-massage.png",
        benefits: [
          "Extended deep tissue work",
          "Targeted tension release",
          "Full-body restoration",
        ],
      },
      {
        id: "deep-tissue",
        name: "Deep Tissue Therapy",
        description:
          "Direct, firm pressure applied to specific areas of chronic tension. Your therapist will work with you to identify problem areas and apply targeted techniques to release adhesions and restore range of motion. Communication is encouraged throughout — this is collaborative work.",
        duration: 60,
        price: 1600,
        image: "/spa/images/deep-tissue.png",
        benefits: [
          "Targeted tension relief",
          "Improved mobility",
          "Pain reduction in chronic areas",
        ],
      },
      {
        id: "deep-tissue-90",
        name: "Deep Tissue Therapy",
        subtitle: "Extended",
        description:
          "Extended deep tissue session for comprehensive work across multiple areas of tension.",
        duration: 90,
        price: 2200,
        image: "/spa/images/deep-tissue.png",
        benefits: [
          "Comprehensive tension relief",
          "Multi-area focused work",
          "Full mobility restoration",
        ],
      },
      {
        id: "anila-signature",
        name: "The Anila Massage",
        subtitle: "Signature",
        description:
          "A bespoke session that begins with a brief consultation about how your body feels today. Your therapist then draws from hilot, Swedish, and myofascial techniques to create a treatment that is entirely yours. No two sessions are the same — because no two days in your body are the same.",
        duration: 60,
        price: 1900,
        image: "/spa/images/treatment-room.png",
        benefits: [
          "Fully customized approach",
          "Multi-technique blend",
          "Based on daily body assessment",
        ],
        isSignature: true,
      },
      {
        id: "anila-signature-90",
        name: "The Anila Massage",
        subtitle: "Extended",
        description:
          "Extended bespoke session with additional time for your therapist to work through complex tension patterns.",
        duration: 90,
        price: 2600,
        image: "/spa/images/treatment-room.png",
        benefits: [
          "Extended customized work",
          "Deeper tension resolution",
          "Full-body bespoke treatment",
        ],
      },
      {
        id: "warm-bamboo",
        name: "Warm Bamboo Massage",
        description:
          "Smooth, heated bamboo sticks are rolled and pressed along muscle lines, providing a unique combination of deep pressure and broad surface contact. The warmth penetrates deeply while the rolling action helps release fascial adhesions. Particularly effective for tight calves, IT band, and back tension.",
        duration: 60,
        price: 1700,
        image: "/spa/images/bamboo-stones.png",
        benefits: [
          "Deep penetrating warmth",
          "Fascial release",
          "Effective for chronic tightness",
        ],
      },
      {
        id: "prenatal",
        name: "Pre-Natal Care",
        description:
          "Gentle, supportive massage designed specifically for expecting mothers. Side-lying positioning with full pillow support ensures comfort and safety. Focus areas include lower back, hips, and swollen legs. Available from the second trimester onward with clearance from your OB-GYN.",
        duration: 60,
        price: 1800,
        image: "/spa/images/spa-experience.png",
        benefits: [
          "Safe for expecting mothers",
          "Lower back and hip relief",
          "Reduces swelling",
        ],
      },
    ],
  },
  {
    id: "facial",
    name: "Facial Treatments",
    description:
      "Our facials are treatment-focused, not relaxation-only. Each one addresses specific skin concerns using professional-grade formulations.",
    treatments: [
      {
        id: "restorative-facial",
        name: "Restorative Facial",
        description:
          "Deep hydration and barrier repair for skin that has been exposed to Metro Manila's heat, pollution, and air conditioning. Double cleanse, enzymatic exfoliation, intensive mask, and sealed with a protective moisture complex. Includes neck and shoulder massage.",
        duration: 60,
        price: 2200,
        image: "/spa/images/facial-treatment.png",
        benefits: [
          "Deep hydration",
          "Barrier repair",
          "Pollution recovery",
        ],
      },
      {
        id: "restorative-facial-90",
        name: "Restorative Facial",
        subtitle: "Extended",
        description:
          "Extended restorative facial with added LED therapy and extra massage time for comprehensive skin recovery.",
        duration: 90,
        price: 2800,
        image: "/spa/images/facial-treatment.png",
        benefits: [
          "LED light therapy included",
          "Extended massage",
          "Maximum skin recovery",
        ],
      },
      {
        id: "brightening-vitamin-c",
        name: "Brightening Vitamin C Facial",
        description:
          "High-concentration vitamin C treatment to address uneven tone and dullness from sun exposure. Professional-grade L-ascorbic acid is applied in layers, followed by a brightening mask and SPF finish. Visible luminosity improvement after one session.",
        duration: 60,
        price: 2400,
        image: "/spa/images/facial-treatment.png",
        benefits: [
          "Uneven tone correction",
          "Sun damage repair",
          "Visible brightening",
        ],
      },
      {
        id: "signature-lift",
        name: "Anila Signature Lift",
        subtitle: "Signature",
        description:
          "Our non-invasive facial contouring treatment combines buccal massage (intra-oral release of jaw tension), Gua Sha sculpting, and microcurrent stimulation. The result is a visible lift and definition that improves with regular sessions. Includes shoulder and décolleté work.",
        duration: 75,
        price: 3200,
        image: "/spa/images/facial-treatment.png",
        benefits: [
          "Non-invasive lifting",
          "Jaw tension release",
          "Visible contouring",
        ],
        isSignature: true,
      },
      {
        id: "gentlemen-facial",
        name: "Gentlemen's Facial",
        description:
          "Deep-cleansing facial designed for men's thicker skin and specific concerns — razor irritation, larger pores, and oil regulation. Includes extractions if needed, a cooling mask, and quick shoulder release.",
        duration: 60,
        price: 1800,
        image: "/spa/images/facial-treatment.png",
        benefits: [
          "Deep pore cleansing",
          "Razor burn relief",
          "Oil balance",
        ],
      },
    ],
  },
  {
    id: "body",
    name: "Body Treatments",
    description:
      "Full-body rituals that exfoliate, nourish, and restore. Each uses locally sourced Filipino ingredients.",
    treatments: [
      {
        id: "coffee-coconut-polish",
        name: "Coffee & Coconut Polish",
        subtitle: "Signature",
        description:
          "A full-body exfoliation using finely ground Philippine coffee beans blended with virgin coconut oil and raw sugar. The caffeine stimulates circulation while the coconut oil deeply nourishes. Finished with a warm shower and body hydration. Leaves skin remarkably soft — the kind of result that makes you look down and think, is that my skin?",
        duration: 60,
        price: 2000,
        image: "/spa/images/body-scrub.png",
        benefits: [
          "Full-body exfoliation",
          "Circulation stimulation",
          "Deep nourishment",
        ],
        isSignature: true,
      },
      {
        id: "volcanic-clay-wrap",
        name: "Volcanic Clay Wrap",
        description:
          "Mineral-rich volcanic clay from the Philippine archipelago is warmed and applied to the full body. The clay draws out impurities while its mineral content — magnesium, calcium, and silica — is absorbed through the skin. You're wrapped in warm linens while the clay works, followed by a gentle rinse and hydration. Deeply purifying.",
        duration: 75,
        price: 2600,
        image: "/spa/images/clay-wrap.png",
        benefits: [
          "Deep purification",
          "Mineral absorption",
          "Impurity draw-out",
        ],
      },
      {
        id: "herbal-steam",
        name: "Herbal Steam Bath",
        description:
          "A traditional Filipino herbal steam using fresh lagundi, tanglad, and sambong leaves. The warm steam opens pores and respiratory passages while the medicinal herbs work to clear congestion and relax tight muscles. Often added before a massage to prepare the body for deeper work.",
        duration: 30,
        price: 800,
        image: "/spa/images/spa-products.png",
        benefits: [
          "Respiratory clearing",
          "Pore opening",
          "Muscle preparation",
        ],
      },
    ],
  },
  {
    id: "foot-hand",
    name: "Foot & Hand",
    description:
      "Focused care for hardworking hands and feet. These are not luxury add-ons — they are essential maintenance for anyone who stands, types, or commutes in this city.",
    treatments: [
      {
        id: "foot-restoration",
        name: "Foot Restoration",
        description:
          "Therapeutic foot and lower leg massage that goes beyond relaxation. Addresses plantar fascia tension, arch fatigue, and calf tightness — the specific complaints of anyone who walks on concrete or stands for work. Includes warm towel compress and targeted pressure work.",
        duration: 60,
        price: 1200,
        image: "/spa/images/foot-treatment.png",
        benefits: [
          "Plantar fascia relief",
          "Arch and calf recovery",
          "Lower leg tension release",
        ],
      },
      {
        id: "hand-nail-care",
        name: "Hand & Nail Care",
        description:
          "Conditioning treatment for hands that work hard. Cuticle care, nail shaping, hand massage, and moisturizing mask. Choose from our neutral polish collection or go bare — we won't judge.",
        duration: 45,
        price: 900,
        image: "/spa/images/spa-products.png",
        benefits: [
          "Cuticle and nail health",
          "Hand conditioning",
          "Tension relief",
        ],
      },
    ],
  },
];

// ── SPA PACKAGES ──

export type SpaPackage = {
  id: string;
  name: string;
  tagalogName: string;
  tagalogMeaning: string;
  description: string;
  inclusions: string[];
  duration: string;
  price: number;
  image: string;
  isPopular?: boolean;
};

export const SPA_PACKAGES: SpaPackage[] = [
  {
    id: "gising",
    name: "Gising",
    tagalogName: "Gising",
    tagalogMeaning: "To awaken",
    description:
      "A focused two-hour experience that wakes up your body and clears your mind. Begin with our signature hilot massage to release overnight tension, followed by a restorative facial that refreshes your skin for the day ahead. Served with light merienda in our relaxation lounge.",
    inclusions: [
      "Hilot Restoration (60 min)",
      "Restorative Facial (60 min)",
      "Light merienda",
      "Use of relaxation lounge",
    ],
    duration: "2 hours 30 min",
    price: 3800,
    image: "/spa/images/hilot-massage.png",
  },
  {
    id: "ginhawa",
    name: "Ginhawa",
    tagalogName: "Ginhawa",
    tagalogMeaning: "Comfort, relief",
    description:
      "When comfort is what you need. This three-hour journey takes you from tension to ease — starting with our bespoke Anila massage, followed by the invigorating Coffee & Coconut Polish, and closing with time in the herbal steam bath. The kind of afternoon that recalibrates your entire week.",
    inclusions: [
      "The Anila Massage (90 min)",
      "Coffee & Coconut Polish (60 min)",
      "Herbal Steam Bath (30 min)",
      "Use of relaxation lounge",
    ],
    duration: "3 hours",
    price: 4800,
    image: "/spa/images/body-scrub.png",
    isPopular: true,
  },
  {
    id: "pahinga",
    name: "Pahinga",
    tagalogName: "Pahinga",
    tagalogMeaning: "To rest, to pause",
    description:
      "Half a day dedicated to rest. Choose your massage, choose your facial, and let us take care of the rest — including a body polish and a proper merienda in our lounge. This is not rushed. This is the pause your schedule keeps insisting you don't have time for.",
    inclusions: [
      "Choice of 90-min massage",
      "Choice of 60-min facial",
      "Coffee & Coconut Polish (60 min)",
      "Full merienda service",
      "Use of relaxation lounge & steam bath",
    ],
    duration: "4 hours 30 min",
    price: 6500,
    image: "/spa/images/relaxation-lounge.png",
  },
  {
    id: "galing",
    name: "Galing",
    tagalogName: "Galing",
    tagalogMeaning: "To heal; excellence",
    description:
      "Our most complete experience — named for the Filipino word that means both 'to heal' and 'excellence.' A full day at ANILA: our signature massage, our signature lift, the volcanic clay wrap, and uninterrupted time in our steam bath and relaxation lounge. Merienda is served. Robe and slippers are waiting. Stay as long as you need after your treatments.",
    inclusions: [
      "The Anila Massage (90 min)",
      "Anila Signature Lift (75 min)",
      "Volcanic Clay Wrap (75 min)",
      "Herbal Steam Bath",
      "Full merienda service",
      "Extended relaxation lounge access",
      "Complimentary ANILA wellness kit",
    ],
    duration: "Full day",
    price: 9800,
    image: "/spa/images/hero-interior.png",
  },
];

// ── TEAM ──

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  bio: string;
  specialties: string[];
  image: string;
  yearsExperience: number;
};

export const TEAM: TeamMember[] = [
  {
    id: "maria-santos",
    name: "Maria Santos",
    role: "Spa Director",
    bio: "Maria opened ANILA in 2019 after twelve years in wellness hospitality — first at a resort spa in Palawan, then as operations head at a premium day spa in Makati. She holds certifications in spa management from Cornell and CIBTAC. Her vision for ANILA was simple: a space in the city that doesn't feel like the city, staffed by therapists who are true practitioners, not just service providers.",
    specialties: ["Operations", "Guest Experience", "Brand Development"],
    image: "/spa/images/therapist-4.png",
    yearsExperience: 15,
  },
  {
    id: "rosa-dela-cruz",
    name: "Rosa de la Cruz",
    role: "Lead Therapist",
    bio: "Rosa grew up watching her lola practice hilot in their province in Quezon. She formalized her training at the Philippine Institute of Traditional and Alternative Health Care, then spent six years at a wellness retreat in Cebu before joining ANILA at its opening. She leads our hilot program and trains every new therapist in the traditional techniques that form our foundation.",
    specialties: ["Hilot", "Deep Tissue", "Traditional Filipino Healing"],
    image: "/spa/images/therapist-1.png",
    yearsExperience: 10,
  },
  {
    id: "camille-reyes",
    name: "Camille Reyes",
    role: "Senior Therapist",
    bio: "Camille specializes in facial treatments and has advanced certifications in microcurrent therapy and Gua Sha from the International Dermal Institute in Singapore. She developed our Signature Lift protocol and is the therapist our regular facial clients request by name. She also leads our product selection, sourcing local botanical ingredients wherever possible.",
    specialties: [
      "Advanced Facials",
      "Signature Lift",
      "Microcurrent Therapy",
    ],
    image: "/spa/images/therapist-2.png",
    yearsExperience: 8,
  },
  {
    id: "david-mendoza",
    name: "David Mendoza",
    role: "Senior Therapist",
    bio: "David brings a sports therapy background to ANILA. A licensed physical therapist who transitioned to spa work, he understands the body mechanically as well as intuitively. His deep tissue and warm bamboo sessions are particularly sought after by clients with athletic or desk-work strain. He also leads our pre-natal program.",
    specialties: ["Deep Tissue", "Warm Bamboo", "Pre-Natal", "Sports Recovery"],
    image: "/spa/images/therapist-3.png",
    yearsExperience: 7,
  },
  {
    id: "ana-velasco",
    name: "Ana Velasco",
    role: "Therapist",
    bio: "Ana trained at the Asian Academy of Massage and joined ANILA after three years at a premium spa in Alabang. She has a natural talent for reading tension patterns and adjusting pressure intuitively. Clients frequently describe her sessions as 'exactly what I didn't know I needed.' She specializes in our bespoke Anila Massage.",
    specialties: ["Anila Massage", "Swedish", "Aromatherapy"],
    image: "/spa/images/therapist-2.png",
    yearsExperience: 5,
  },
  {
    id: "james-panganiban",
    name: "James Panganiban",
    role: "Therapist",
    bio: "James came to spa work through an unexpected path — a background in nursing that gave him a deep understanding of anatomy and circulation. He completed his massage certification while working as a nurse, then made the full transition. His clinical precision combined with genuine warmth makes him especially effective for therapeutic-focused sessions.",
    specialties: ["Therapeutic Massage", "Foot Restoration", "Hilot"],
    image: "/spa/images/therapist-3.png",
    yearsExperience: 4,
  },
];

// ── TESTIMONIALS ──

export type Testimonial = {
  id: string;
  name: string;
  initials: string;
  quote: string;
  treatment: string;
  location: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Cara M.",
    initials: "CM",
    quote:
      "I've been to spas all over Metro Manila and ANILA is genuinely different. The hilot session with Rosa released tension I didn't even know I was carrying. It's the only place where I don't feel like I'm on a conveyor belt of treatments.",
    treatment: "Hilot Restoration",
    location: "Makati",
  },
  {
    id: "t2",
    name: "Rafael D.",
    initials: "RD",
    quote:
      "The Signature Lift is real. I was skeptical about non-invasive facial work, but Camille knows exactly what she's doing. My jawline looked visibly different after the first session, and it's gotten better with regular visits. Worth every peso.",
    treatment: "Anila Signature Lift",
    location: "BGC",
  },
  {
    id: "t3",
    name: "Patricia L.",
    initials: "PL",
    quote:
      "My husband gave me the Galing package for my birthday. I spent an entire Saturday at ANILA and came out feeling like a different person. The volcanic clay wrap was something I'd never experienced before — my skin felt incredible for days.",
    treatment: "Galing Package",
    location: "San Juan",
  },
  {
    id: "t4",
    name: "Miguel A.",
    initials: "MA",
    quote:
      "I see David every two weeks for deep tissue work on my shoulders and lower back. As someone who sits at a desk 10 hours a day, these sessions aren't a luxury — they're maintenance. ANILA gets that. No upselling, no pressure, just good work.",
    treatment: "Deep Tissue Therapy",
    location: "Pasig",
  },
  {
    id: "t5",
    name: "Angela T.",
    initials: "AT",
    quote:
      "The space itself is part of the experience. Walking in from the BGC heat into ANILA is already a shift. Then the herbal steam bath, then the massage — by the time I leave, whatever was weighing on me has literally left my body.",
    treatment: "Ginhawa Package",
    location: "Quezon City",
  },
  {
    id: "t6",
    name: "Jonathan R.",
    initials: "JR",
    quote:
      "I brought my mother here for the Pahinga package. She's in her 60s and has never been to a spa — she was nervous. The team was so patient and thoughtful with her. She's now a regular and brings her friends every month. That says everything.",
    treatment: "Pahinga Package",
    location: "Mandaluyong",
  },
];

// ── FAQs ──

export type FAQ = {
  question: string;
  answer: string;
};

export const FAQS: FAQ[] = [
  {
    question: "Do I need to make a reservation?",
    answer:
      "Yes, we recommend booking at least one day in advance, especially for weekends and signature treatments. Walk-ins are welcome when availability allows, but we cannot guarantee a therapist will be free without a reservation.",
  },
  {
    question: "What should I wear?",
    answer:
      "We provide a robe, slippers, and disposable undergarments. You may undress to your comfort level — your therapist will step out while you prepare and drape you properly throughout the session. For facials, you'll change into a robe; for body treatments, disposable undergarments are provided.",
  },
  {
    question: "How early should I arrive?",
    answer:
      "Please arrive 15 minutes before your appointment. This gives you time to check in, change, and begin to settle in before your treatment. If you're booking a package, arriving 20 minutes early lets you enjoy the steam bath first.",
  },
  {
    question: "Can I choose my therapist?",
    answer:
      "Yes, you may request a specific therapist when booking. We'll accommodate your preference when their schedule allows. If your preferred therapist is unavailable, we'll suggest someone with similar specializations.",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "We ask for at least 24 hours' notice for cancellations or rescheduling. Late cancellations or no-shows will be charged 50% of the treatment price. We understand emergencies happen — please call us directly and we'll do our best to accommodate.",
  },
  {
    question: "Do you accept walk-ins?",
    answer:
      "Walk-ins are welcome, but availability is not guaranteed. For the best experience and to secure your preferred time and therapist, we recommend booking ahead through our website, phone, or Messenger.",
  },
  {
    question: "Is there parking available?",
    answer:
      "Yes, One Bonifacio High Street has basement parking with ample space. We validate parking for up to 4 hours for treatments, and up to 8 hours for package guests. Simply bring your parking ticket to reception.",
  },
  {
    question: "Can I use my phone in the spa?",
    answer:
      "We ask that phones are set to silent mode throughout the spa. For calls, please step into the lobby area. The treatment rooms and relaxation lounge are device-free spaces — this protects the experience for everyone.",
  },
  {
    question: "Do you offer gift certificates?",
    answer:
      "Yes, gift certificates are available for any treatment or package, or in custom amounts. They're beautifully presented and can be purchased at reception or by contacting us. Valid for 6 months from purchase.",
  },
  {
    question: "Are gratuities included?",
    answer:
      "Gratuities are not included in our prices and are not expected. If you'd like to acknowledge exceptional service, tips are gratefully received — 10–15% is customary if you choose to give one.",
  },
];

// ── POLICIES ──

export const POLICIES = {
  cancellation:
    "24-hour cancellation policy. Late cancellations charged at 50% of service price.",
  arrival: "Please arrive 15 minutes before your scheduled appointment.",
  gratuity:
    "Gratuities are not expected. If you choose to tip, 10–15% is customary.",
  health:
    "Please inform us of any health conditions, allergies, or pregnancy at the time of booking so we can prepare appropriately.",
  products:
    "We use professional-grade products and locally sourced ingredients where possible. Product lists are available on request for allergy concerns.",
  parking:
    "Complimentary parking validation for up to 4 hours (treatments) or 8 hours (packages).",
  giftCertificates:
    "Available for any treatment, package, or custom amount. Valid 6 months from purchase.",
  children:
    "ANILA is an adult wellness space. Guests must be 18 or older.",
} as const;

// ── HELPER: Format price in Philippine Peso ──

export function formatPrice(price: number): string {
  return `₱${price.toLocaleString()}`;
}

// ── HELPER: Format duration ──

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const remaining = minutes % 60;
  if (remaining === 0) return `${hours} hr${hours > 1 ? "s" : ""}`;
  return `${hours} hr ${remaining} min`;
}

// ── ALL TREATMENTS FLAT ──

export const ALL_TREATMENTS = TREATMENT_CATEGORIES.flatMap((c) => c.treatments);

// ── WELLNESS JOURNAL ──

export type JournalEntry = {
  id: string;
  title: string;
  excerpt: string;
  body: string[];
  category: "Tradition" | "Skin Care" | "Wellness" | "Practice" | "Local";
  readTime: string;
  date: string;
  author: string;
  image: string;
};

export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: "j1",
    title: "Understanding Hilot: The Filipino Art of Healing Through Touch",
    excerpt:
      "Hilot is more than massage — it's a diagnostic practice where the therapist reads the body's tension patterns through their hands. We explain what makes it different from Swedish or deep tissue, and why it's experiencing a renaissance in modern wellness.",
    body: [
      "Before the Spanish arrived in the Philippines, the hilot was the village's primary healer. They were not just massage technicians — they were diagnosticians, bonesetters, herbalists, and midwives. The practice was passed down orally, often through families, and the techniques varied from province to province.",
      "What makes hilot distinct from other massage traditions is its diagnostic intent. A skilled hilot doesn't apply a routine sequence of strokes. They begin by reading the body — feeling for lamig (cold spots indicating stagnation), pilay (subtle misalignments), and areas where tension has settled deep into the fascia. Only then do they decide where and how to work.",
      "The signature upward stroke method, which we practice at ANILA, works with the body's natural circulatory flow. Unlike Swedish massage, which generally pushes toward the heart, hilot strokes follow the body's meridians — lines of energy flow that traditional Filipino medicine has mapped for centuries. This is why clients often describe feeling 'lighter' rather than simply relaxed.",
      "At ANILA, every therapist trains in hilot for at least six months before performing the treatment on guests. We've integrated the traditional technique with a contemporary understanding of anatomy and circulation. The result is a massage that is both deeply rooted in Filipino heritage and genuinely effective by modern standards.",
      "If you've never tried hilot, expect something different from a typical spa massage. Your therapist will ask questions about how your body feels today. They'll work slowly. They'll pause. They'll let their hands tell them where to go next. It's a conversation, not a procedure.",
    ],
    category: "Tradition",
    readTime: "5 min read",
    date: "May 14, 2025",
    author: "Maria Santos",
    image: "/spa/images/hilot-massage.png",
  },
  {
    id: "j2",
    title: "Why Your Skin Needs Different Care in Manila's Climate",
    excerpt:
      "Between the humidity, the air conditioning, and the pollution index, Manila skin faces unique challenges. Our lead facialist Camille breaks down what actually works — and what's just marketing.",
    body: [
      "Manila's climate is a paradox for skin. The humidity outside should mean hydration is easy — but most of us move between hot, humid streets and aggressively air-conditioned offices multiple times a day. This constant swing is more stressful for skin than a stable cold or warm climate would be.",
      "The humidity also means sweat and sebum sit on the skin longer, mixing with particulate pollution from traffic. This is why Manila residents often experience a specific kind of congestion — not deep acne, but a persistent dullness and uneven texture that no single product seems to fix.",
      "What actually works isn't complicated. First, double-cleanse in the evening — an oil-based cleanser lifts sebum and pollution particles, then a gentle water-based cleanser removes the residue. Second, don't over-exfoliate. Manila skin is already stressed; aggressive scrubs or daily acids make it worse. Twice a week is enough.",
      "Third — and this surprises people — focus on barrier repair rather than hydration. Hyaluronic acid in humid climates can actually pull moisture from deeper skin layers if the surface barrier is compromised. Niacinamide, ceramides, and squalane are more useful here.",
      "Finally, sun protection matters more than any single treatment. UV index in Manila regularly hits 11+ during summer. A mineral sunscreen (zinc oxide) is more stable in heat and humidity than chemical filters, which can break down. Reapply every two hours if you're outdoors.",
      "Our Signature Lift facial was designed with Manila skin in mind. We focus on lymphatic drainage (which helps with the puffiness from humidity), gentle extraction (not aggressive), and barrier-strengthening serums. It's not about dramatic transformation — it's about giving your skin what it needs to function well in this specific environment.",
    ],
    category: "Skin Care",
    readTime: "4 min read",
    date: "May 2, 2025",
    author: "Camille Reyes",
    image: "/spa/images/facial-treatment.png",
  },
  {
    id: "j3",
    title: "The Science Behind Coffee Body Scrubs (And Why Ours Uses Local Beans)",
    excerpt:
      "Coffee scrubs are everywhere now, but most use generic commodity beans. We source from a small cooperative in Benguet — and the difference is measurable in caffeine content and antioxidant activity.",
    body: [
      "The caffeine in coffee is genuinely effective when applied topically. It's a vasoconstrictor — meaning it temporarily narrows blood vessels at the skin's surface, which reduces puffiness and the appearance of cellulite. It also stimulates microcirculation in the deeper layers, which is why a coffee scrub feels so invigorating.",
      "But not all coffee is equal. Commodity robusta beans — the kind used in most commercial scrubs — have a caffeine content around 2.5%. Arabica, which is what we use, sits between 1.2% and 1.8%. So why choose arabica? Because caffeine isn't the only active compound. Chlorogenic acid, which has documented anti-inflammatory properties, is significantly higher in arabica.",
      "We source our coffee from a small cooperative in Benguet, in the Cordillera mountains. The beans are grown at 1,200+ meters, which slows the maturation of the cherry and concentrates the aromatic and bioactive compounds. The cooperative practices shade-grown cultivation, which means the coffee plants grow under a canopy of native trees — better for the soil, better for the beans.",
      "When we developed our coffee scrub, we tested four formulations. The one we use has a specific grind size — coarse enough to provide mechanical exfoliation without micro-tears, fine enough that the active compounds release during the massage. We blend it with virgin coconut oil (sourced from a different cooperative in Quezon Province) for slip and added moisturization.",
      "The result is a scrub that does three things: exfoliates mechanically, delivers caffeine topically, and leaves the skin's moisture barrier intact. Most commercial coffee scrubs achieve only the first. This is what 'considered formulation' looks like in practice — every ingredient is there for a reason.",
    ],
    category: "Wellness",
    readTime: "6 min read",
    date: "April 22, 2025",
    author: "Camille Reyes",
    image: "/spa/images/body-scrub.png",
  },
  {
    id: "j4",
    title: "The Role of Silence in a Wellness Practice",
    excerpt:
      "Wellness is often framed as accumulation — more treatments, more products, more routines. But the most underrated practice is silence. Here's why we built a device-free space at ANILA.",
    body: [
      "The modern wellness industry has a contradiction at its core. We sell experiences designed to reduce stress, but we market them through channels that thrive on stress — social media, urgency-driven advertising, the constant hum of digital life. The result is that 'wellness' itself can become a source of anxiety.",
      "When we designed the ANILA space, we made an unusual decision for a Manila business: no phones in the treatment rooms or relaxation lounge. This wasn't about being precious or traditional. It was about giving guests something they genuinely cannot get elsewhere — a continuous period of silence.",
      "Silence is not the same as quietness. Quietness is the absence of loud sound. Silence is the absence of demands. When your phone is on, even on silent, part of your attention is allocated to the possibility of a notification. This is a well-documented cognitive cost — the brain is constantly checking, even when no check is occurring consciously.",
      "A 60-minute massage without a phone is qualitatively different from a 60-minute massage with a phone in your bag, even if you never look at it. The nervous system can settle more deeply. The therapist can work more effectively. The after-effects last longer.",
      "This is also why we don't play music in the relaxation lounge — only the ambient sound of the steam bath and the soft hum of the building. We've had guests tell us they didn't realize how much they needed silence until they experienced it here. That's not a marketing line. It's a real thing that happens.",
      "If you can't come to ANILA, you can practice this at home. Pick one hour this week. Put your phone in another room — not just on silent, in another room. Sit. Walk. Do nothing in particular. The first ten minutes will feel uncomfortable. That discomfort is the point.",
    ],
    category: "Practice",
    readTime: "4 min read",
    date: "April 8, 2025",
    author: "Maria Santos",
    image: "/spa/images/relaxation-lounge.png",
  },
  {
    id: "j5",
    title: "Virgin Coconut Oil: Why Local Sourcing Matters More Than You Think",
    excerpt:
      "Coconut oil is coconut oil, right? Not quite. The way the oil is extracted — cold-pressed vs. refined — changes everything about its therapeutic properties. Here's our sourcing story.",
    body: [
      "Virgin coconut oil has become a wellness buzzword, but the term is loosely regulated. Cold-pressed virgin coconut oil — what we use at ANILA — is extracted from fresh coconut meat at temperatures below 60°C. Refined coconut oil, which is what most commercial products use, is extracted from dried copra and processed at high temperatures with chemical solvents.",
      "The difference matters. Cold-pressed virgin coconut oil retains its full profile of medium-chain fatty acids — particularly lauric acid, which has documented antimicrobial and anti-inflammatory properties. Refined oil loses a significant portion of these compounds during processing. For cooking, the difference is marginal. For therapeutic use on skin, it's substantial.",
      "We source our virgin coconut oil from a women's cooperative in Quezon Province. The cooperative was established in 2008 and now includes over 200 members. They use a wet-process method — fresh coconut meat is grated, pressed, and the oil is separated from the coconut milk through a gentle centrifugation process. No heat, no chemicals.",
      "What this means in practice: the oil we use in our hilot sessions has a measurable difference in lauric acid content (around 50% by weight, compared to 35-40% in refined commercial oils). It smells like fresh coconut. It absorbs cleanly without leaving a heavy film. And it supports a supply chain that pays women fairly for skilled work.",
      "Local sourcing is sometimes framed as a marketing choice or a sustainability gesture. At ANILA, it's a quality choice first. The best virgin coconut oil in the world is produced in the Philippines — it would be strange to source it anywhere else. The fact that doing so also supports local livelihoods is a bonus, not the primary motivation.",
    ],
    category: "Local",
    readTime: "5 min read",
    date: "March 26, 2025",
    author: "Maria Santos",
    image: "/spa/images/spa-products.png",
  },
  {
    id: "j6",
    title: "Reading Your Body: A Therapist's Guide to Self-Assessment",
    excerpt:
      "Most people don't know what their body actually needs on a given day. Our senior therapist David Mendoza shares a simple self-assessment you can do in five minutes each morning.",
    body: [
      "When guests ask me what treatment they should book, my first question is always: how does your body feel today? Most people pause — and that pause tells me something. We're not trained to check in with our bodies. We push through tension, ignore subtle signals, and only notice when something hurts enough to stop us.",
      "A useful practice is a five-minute morning body scan. Sit comfortably. Close your eyes. Starting from the top of your head, move your attention slowly down through your body. Notice where you feel ease. Notice where you feel tension. Don't try to change anything — just observe.",
      "Common patterns I see in clients: tension in the jaw and shoulders (stress), tightness in the lower back (sitting), heaviness in the legs (poor circulation), constriction in the chest (shallow breathing). The pattern tells you what kind of work would help today.",
      "If the tension is mostly in the upper body — jaw, shoulders, neck — a hilot session or our Anila Massage would be appropriate. These focus on the upper body's stress patterns. If the tightness is in the lower back and legs, deep tissue work would be more useful. If you feel generally depleted rather than tight, a gentler aromatherapy session would serve you better than deep work.",
      "One thing I tell every client: don't book the same treatment every time just because it's the one you know. Your body's needs change. A skilled therapist will adjust within a session, but choosing the right starting point matters. If you're not sure, that's exactly when to call us and ask.",
      "Wellness is not a routine. It's a relationship — between you, your body, and the practitioner working with you. Self-assessment is how you participate actively in that relationship rather than showing up as a passive recipient.",
    ],
    category: "Practice",
    readTime: "5 min read",
    date: "March 12, 2025",
    author: "David Mendoza",
    image: "/spa/images/deep-tissue.png",
  },
];

// ── STATS (for About page animated counters) ──

export type Stat = {
  id: string;
  value: number;
  suffix?: string;
  label: string;
  sublabel?: string;
};

export const STATS: Stat[] = [
  {
    id: "years",
    value: 6,
    label: "Years in practice",
    sublabel: "Since 2019",
  },
  {
    id: "therapists",
    value: 8,
    label: "Practitioner therapists",
    sublabel: "All trained in hilot",
  },
  {
    id: "treatments",
    value: 12000,
    suffix: "+",
    label: "Treatments delivered",
    sublabel: "As of 2025",
  },
  {
    id: "local",
    value: 90,
    suffix: "%",
    label: "Locally sourced ingredients",
    sublabel: "By volume",
  },
];

// ── GIFT CARD DENOMINATIONS ──

export type GiftCardDenomination = {
  amount: number;
  label: string;
  description: string;
};

export const GIFT_CARD_DENOMINATIONS: GiftCardDenomination[] = [
  { amount: 2000, label: "Foot Restoration", description: "A 60-minute foot and lower leg treatment — perfect for first-time guests." },
  { amount: 3500, label: "Hilot Restoration", description: "Our signature 90-minute Filipino traditional massage with extended focus work." },
  { amount: 4800, label: "Ginhawa Package", description: "Half-day package — massage, facial, and herbal steam bath." },
  { amount: 9800, label: "Galing Package", description: "Full-day experience — the most complete way to experience ANILA." },
];

// ── ADD-ON SERVICES ──
// Optional enhancements that can be added to any booking. These are realistic
// upsell items for a Filipino spa — priced in PHP, durations in minutes.

export type AddOnService = {
  id: string;
  name: string;
  description: string;
  duration: number; // minutes added to total
  price: number; // PHP
  icon: string; // lucide icon name (mapped in component)
  popular?: boolean;
};

export const ADD_ON_SERVICES: AddOnService[] = [
  {
    id: "herbal-steam",
    name: "Herbal Steam Bath",
    description:
      "A 30-minute private steam session using a blend of local Filipino herbs — tanglad (lemongrass), sambong, and lagundi. Opens pores, relaxes muscles, and prepares the body for deeper bodywork.",
    duration: 30,
    price: 450,
    icon: "Wind",
    popular: true,
  },
  {
    id: "hot-stone",
    name: "Hot Stone Upgrade",
    description:
      "Warm basalt stones from Albay province are incorporated into your massage to melt deep muscle tension. Adds 15 minutes to any massage treatment.",
    duration: 15,
    price: 350,
    icon: "Flame",
    popular: true,
  },
  {
    id: "aromatherapy",
    name: "Aromatherapy Blend",
    description:
      "Your choice of three custom essential oil blends: Pampalakas (energizing — ylang-ylang, citrus), Pampakalma (calming — lavender, chamomile), or Pampaginhawa (restorative — peppermint, eucalyptus).",
    duration: 0,
    price: 250,
    icon: "Flower2",
  },
  {
    id: "scalp-massage",
    name: "Filipino Scalp & Hair Treatment",
    description:
      "A 20-minute scalp massage with cold-pressed virgin coconut oil sourced from Quezon Province. Promotes circulation and deep relaxation. Hair is left soft and conditioned.",
    duration: 20,
    price: 400,
    icon: "Sparkles",
  },
  {
    id: "eye-treatment",
    name: "Cucumber Eye Compress",
    description:
      "Fresh local cucumber slices with chilled green tea bags — a 10-minute restorative compress for tired eyes, perfect after a long flight or screen-heavy week.",
    duration: 10,
    price: 150,
    icon: "Eye",
  },
  {
    id: "ginger-tea",
    name: "Luya-Tanglad Tea Service",
    description:
      "A pot of warm ginger-lemongrass tea with native honey, served in the relaxation lounge before or after your treatment. Made fresh on-site.",
    duration: 0,
    price: 120,
    icon: "Coffee",
  },
];

// ── ETIQUETTE & PREPARATION GUIDE ──
// Educational content for first-time guests. Displayed in a modal accessible
// from the booking page header.

export type EtiquetteSection = {
  id: string;
  title: string;
  icon: string;
  items: { heading: string; body: string }[];
};

export const ETIQUETTE_GUIDE: EtiquetteSection[] = [
  {
    id: "arrival",
    title: "Arrival",
    icon: "Clock",
    items: [
      {
        heading: "Arrive 15 minutes early",
        body: "This gives you time to check in, change into your robe, and settle in. Guests booking a package should arrive 20 minutes early to enjoy the steam bath first.",
      },
      {
        heading: "Late arrivals",
        body: "If you arrive late, your treatment may be shortened to keep the next guest on schedule. You'll still be charged the full price. We don't rush — we simply end on time.",
      },
    ],
  },
  {
    id: "attire",
    title: "What to Wear",
    icon: "Shirt",
    items: [
      {
        heading: "We provide everything",
        body: "A clean robe, slippers, and disposable undergarments are provided. You may undress to your comfort level — your therapist will step out while you prepare.",
      },
      {
        heading: "For facials",
        body: "You'll change into a robe and lie down. Remove makeup is not necessary — our facialist will cleanse your skin thoroughly before treatment.",
      },
      {
        heading: "For body treatments",
        body: "Disposable undergarments are provided. You'll always be properly draped — only the area being worked on is uncovered.",
      },
    ],
  },
  {
    id: "during",
    title: "During Your Treatment",
    icon: "Hand",
    items: [
      {
        heading: "Communicate with your therapist",
        body: "Tell your therapist if the pressure is too much or too little, if you're cold, or if you'd like to focus on a specific area. This is your time — feedback is welcome.",
      },
      {
        heading: "Silence is part of the practice",
        body: "ANILA is a device-free space in treatment rooms and the relaxation lounge. Phones should be on silent. For calls, please step into the lobby.",
      },
      {
        heading: "Breathe naturally",
        body: "Many guests hold their breath when they're tense. Your therapist may gently remind you to breathe — this isn't criticism, it's part of helping your body release.",
      },
    ],
  },
  {
    id: "after",
    title: "After Your Treatment",
    icon: "Coffee",
    items: [
      {
        heading: "Take your time",
        body: "There's no rush. We encourage you to spend 10–15 minutes in the relaxation lounge after your treatment. Tea and water are complimentary.",
      },
      {
        heading: "Hydrate",
        body: "Drink extra water for the rest of the day. Massage releases metabolic waste from muscle tissue — water helps your body clear it efficiently.",
      },
      {
        heading: "Avoid heavy exertion",
        body: "Skip the gym for the rest of the day if possible. A walk is fine; intense exercise may bring back the tension your therapist just released.",
      },
    ],
  },
];

// ── SPA DAY PLANNER PRESETS ──
// Curated itinerary suggestions for the home page "Plan Your Day" interactive.
// Each preset is a list of treatment IDs (or package IDs) that work well together.

export type DayPlannerPreset = {
  id: string;
  name: string;
  tagalog: string;
  description: string;
  durationLabel: string;
  treatmentIds: string[]; // treatments to add to the planner
};

export const DAY_PLANNER_PRESETS: DayPlannerPreset[] = [
  {
    id: "quick-reset",
    name: "The Quick Reset",
    tagalog: "Mabilis na Pahinga",
    description: "A focused escape for busy weekdays. Bodywork that targets where you carry tension most.",
    durationLabel: "Half morning",
    treatmentIds: ["hilot-restoration", "foot-restoration"],
  },
  {
    id: "skin-deep",
    name: "Skin Deep",
    tagalog: "Balat at Kaluluwa",
    description: "A two-part ritual that begins with our signature facial and ends with a full-body massage.",
    durationLabel: "Half day",
    treatmentIds: ["signature-lift", "anila-signature"],
  },
  {
    id: "full-day",
    name: "The Full Day",
    tagalog: "Buong Araw",
    description: "The complete ANILA experience — body, face, and feet. Plan for an unhurried afternoon.",
    durationLabel: "Full day",
    treatmentIds: ["hilot-90", "signature-lift", "foot-restoration"],
  },
];


