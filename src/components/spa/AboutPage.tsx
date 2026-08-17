"use client";

import { BRAND, POLICIES, FAQS, STATS } from "@/lib/spa-data";
import { ChevronDown, Maximize2, Play } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import { AnimatedCounter } from "./AnimatedCounter";
import { Lightbox, type LightboxImage } from "./Lightbox";
import { VirtualTour } from "./VirtualTour";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

function FAQItem({ faq, index }: { faq: { question: string; answer: string }; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className={`border-b border-border/60 transition-all duration-300 ${
        open ? "border-l-2 border-l-terracotta" : "border-l-2 border-l-transparent"
      }`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left group min-h-[44px] focus-ring pl-4"
        aria-expanded={open}
      >
        <span className="font-medium text-warm-charcoal group-hover:text-terracotta transition-colors pr-4">
          {faq.question}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-muted-foreground shrink-0 transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="text-muted-foreground text-sm leading-relaxed pb-5 pl-4">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const FACILITY_IMAGES: LightboxImage[] = [
  { src: "/spa/images/treatment-room.png", alt: "Treatment room at ANILA", caption: "Treatment Rooms" },
  { src: "/spa/images/relaxation-lounge.png", alt: "Relaxation lounge", caption: "Relaxation Lounge" },
  { src: "/spa/images/building-exterior.png", alt: "One Bonifacio High Street exterior", caption: "Our Location" },
  { src: "/spa/images/hero-interior.png", alt: "ANILA spa interior", caption: "The Reception" },
  { src: "/spa/images/spa-products.png", alt: "ANILA locally-sourced spa products", caption: "Locally-Sourced Products" },
  { src: "/spa/images/bamboo-stones.png", alt: "Warm bamboo and stones", caption: "Tools of Practice" },
];

const TIMELINE_ITEMS = [
  { year: "2017", title: "The idea takes hold", text: "After twelve years in wellness hospitality across Palawan and Makati, Maria Santos begins planning a spa that would honor Filipino healing traditions rather than import foreign ones." },
  { year: "2018", title: "Finding the space", text: "A fifth-floor unit in One Bonifacio High Street becomes available — the natural light, warm wood ceilings, and BGC location make it the right home for ANILA." },
  { year: "2019", title: "ANILA opens", text: "Six treatment rooms, a relaxation lounge, and a team of five therapists trained in both hilot and modern modalities. The first signature treatments are the Hilot Restoration and the Anila Massage." },
  { year: "2020", title: "Adapting with care", text: "During the pandemic, ANILA introduces virtual wellness consultations and develops its retail line of locally sourced coconut oil and volcanic clay products." },
  { year: "2022", title: "The Signature Lift", text: "Camille Reyes develops the Anila Signature Lift — a non-invasive facial contouring treatment that becomes the most-requested service. The team grows to eight therapists." },
  { year: "2024", title: "Membership launch", text: "Three membership tiers are introduced, making regular wellness more accessible. ANILA is named one of the top five day spas in Metro Manila by a leading lifestyle publication." },
];

const PHILOSOPHY_ITEMS = [
  {
    title: "Rooted First",
    text: "We start with Filipino tradition — hilot, local botanicals, the healing practices that have served this culture for centuries. Then we refine with contemporary methods, not the other way around.",
  },
  {
    title: "Practitioner, Not Provider",
    text: "Our therapists are practitioners who understand why they do what they do. They can explain the physiology behind their techniques. They adapt each session to how your body feels today.",
  },
  {
    title: "Considered, Not Copied",
    text: "Every treatment on our menu exists because it serves a specific need. We don't offer treatments because other spas have them. We offer treatments because our clients need them and our practitioners are expert in them.",
  },
];

export function AboutPage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [tourOpen, setTourOpen] = useState(false);

  return (
    <div className="overflow-x-clip">
      <Lightbox
        images={FACILITY_IMAGES}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />

      <VirtualTour
        open={tourOpen}
        onClose={() => setTourOpen(false)}
      />

      {/* Hero */}
      <section className="relative pt-24 sm:pt-32 pb-0 mesh-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="eyebrow-label mb-4">
              About ANILA
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-warm-charcoal leading-tight max-w-3xl text-balance">
              A Filipino wellness house, rooted in tradition and designed for today
            </h1>
            <p className="text-body max-w-2xl text-lg leading-relaxed mt-5">
              Tucked into a quiet corner of BGC, ANILA is a small, deliberate practice.
              We honour centuries-old Filipino healing — and translate it for the way
              you live now.
            </p>
          </motion.div>
        </div>

        {/* Full-width image */}
        <div className="aspect-[21/9] sm:aspect-[21/7] relative overflow-hidden">
          <Image
            src="/spa/images/hero-interior.png"
            alt="ANILA spa interior"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-warm-charcoal/30 via-transparent to-transparent" />
        </div>
      </section>

      {/* Stats Counter */}
      <section className="py-12 sm:py-16 bg-warm-charcoal text-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center sm:text-left"
              >
                <div className="font-serif text-4xl sm:text-5xl text-cream mb-2">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                  />
                </div>
                <p className="text-cream/80 text-sm font-medium tracking-wide">
                  {stat.label}
                </p>
                {stat.sublabel && (
                  <p className="text-cream/40 text-xs mt-1">{stat.sublabel}</p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
            <motion.div {...fadeUp} className="lg:col-span-3">
              <h2 className="font-serif text-3xl sm:text-4xl text-warm-charcoal leading-tight mb-8 text-balance">
                The practice of returning
              </h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  ANILA opened in 2019 in BGC with a simple belief: that the best
                  wellness experiences are not imported — they are rooted. The
                  Philippines has a rich tradition of healing that spans
                  centuries, from the deep intuitive strokes of hilot to the
                  restorative properties of local botanicals like virgin coconut
                  oil, volcanic clay, and medicinal herbs.
                </p>
                <p>
                  Our founder, Maria Santos, spent over a decade in wellness
                  hospitality before opening ANILA. She saw that most premium
                  spas in Manila offered generic international menus — Swedish,
                  Balinese, Thai — without acknowledging the powerful healing
                  tradition that already existed in Filipino culture. ANILA was
                  created to change that.
                </p>
                <p>
                  We are not a theme park of Filipino culture. We are a working
                  spa where traditional techniques are practiced with genuine
                  expertise and integrated with evidence-based methods. Every
                  therapist at ANILA is trained in hilot alongside modern
                  modalities. Every product choice considers local sourcing
                  first. Every treatment is designed with intention, not copied
                  from a spa school curriculum.
                </p>
              </div>
            </motion.div>

            <motion.div {...fadeUp} className="lg:col-span-2">
              <div className="sticky top-32">
                <div className="aspect-[3/4] relative overflow-hidden mb-8">
                  <Image
                    src="/spa/images/spa-experience.png"
                    alt="Guest experience at ANILA"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline — Enhanced with decorative dots, gradient line, hover effect */}
      <section className="py-20 sm:py-28 bg-secondary/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="mb-12">
            <p className="text-terracotta text-sm tracking-[0.15em] uppercase mb-4 font-medium">
              Our Journey
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-warm-charcoal text-balance">
              From vision to practice
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            {TIMELINE_ITEMS.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group/timeline flex gap-6 sm:gap-8 mb-10 last:mb-0"
              >
                <div className="shrink-0 flex flex-col items-center">
                  {/* Decorative terracotta dot/circle at each year point */}
                  <div className="w-10 h-10 rounded-full bg-terracotta/10 border-2 border-terracotta flex items-center justify-center group-hover/timeline:bg-terracotta/20 transition-colors duration-300">
                    <span className="font-serif text-xs text-terracotta font-semibold">{item.year}</span>
                  </div>
                  {/* Thicker gradient timeline line from terracotta to gold */}
                  <div
                    className="w-0.5 flex-1 mt-2"
                    style={{
                      backgroundImage: i < TIMELINE_ITEMS.length - 1
                        ? "linear-gradient(to bottom, #b85c38, #c4a265)"
                        : "none",
                      backgroundSize: "100% 100%",
                    }}
                  />
                </div>
                <div className="pb-2 border-l-2 border-transparent group-hover/timeline:border-l-terracotta/40 pl-4 transition-all duration-300">
                  <h3 className="font-serif text-lg text-warm-charcoal mb-2 group-hover/timeline:text-terracotta transition-colors duration-300">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section — Enhanced with top-border accent, index numbers, hover lift */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-16">
            <p className="text-terracotta text-sm tracking-[0.15em] uppercase mb-4 font-medium">
              Our Approach
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-warm-charcoal text-balance">
              What guides our practice
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PHILOSOPHY_ITEMS.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="group/phil relative p-8 bg-card border border-border/60 hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
              >
                {/* Terracotta top-border accent */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-terracotta" />
                {/* Large faint index number */}
                <span className="absolute top-4 right-4 font-serif text-6xl text-terracotta/8 leading-none select-none pointer-events-none">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="w-8 h-px bg-terracotta mb-6" />
                <h3 className="font-serif text-xl text-warm-charcoal mb-4">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities — Enhanced with corner frame accents and prominent expand icon */}
      <section className="py-20 sm:py-28 bg-secondary/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="mb-12">
            <p className="text-terracotta text-sm tracking-[0.15em] uppercase mb-4 font-medium">
              The Space
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-warm-charcoal mb-4 text-balance">
              Designed for calm
            </h2>
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
              <p className="text-muted-foreground max-w-2xl">
                Five treatment rooms, a relaxation lounge, herbal steam bath, and a
                small retail selection. Click any image to view full size.
              </p>
              <button
                onClick={() => setTourOpen(true)}
                className="inline-flex items-center gap-2 border border-terracotta text-terracotta hover:bg-terracotta hover:text-white rounded-none text-xs tracking-wider uppercase px-4 py-2 transition-colors shrink-0"
              >
                <Play className="w-3 h-3" />
                Virtual Tour
              </button>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FACILITY_IMAGES.map((img, i) => (
              <motion.button
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (i % 3) * 0.1 }}
                onClick={() => setLightboxIndex(i)}
                className={`group relative overflow-hidden focus-ring ${
                  i === 0 ? "sm:col-span-2 lg:col-span-2 sm:row-span-2 aspect-[4/3] sm:aspect-auto" : "aspect-[4/3]"
                }`}
                aria-label={`Open ${img.caption} in lightbox`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-warm-charcoal/70 via-warm-charcoal/10 to-transparent transition-opacity group-hover:from-warm-charcoal/80" />

                {/* Corner frame accents — L-shapes in cream/white */}
                {/* Top-left corner */}
                <div className="absolute top-3 left-3 w-6 h-6 pointer-events-none">
                  <div className="absolute top-0 left-0 w-6 h-px bg-cream/50" />
                  <div className="absolute top-0 left-0 w-px h-6 bg-cream/50" />
                </div>
                {/* Top-right corner */}
                <div className="absolute top-3 right-3 w-6 h-6 pointer-events-none">
                  <div className="absolute top-0 right-0 w-6 h-px bg-cream/50" />
                  <div className="absolute top-0 right-0 w-px h-6 bg-cream/50" />
                </div>
                {/* Bottom-left corner */}
                <div className="absolute bottom-3 left-3 w-6 h-6 pointer-events-none">
                  <div className="absolute bottom-0 left-0 w-6 h-px bg-cream/50" />
                  <div className="absolute bottom-0 left-0 w-px h-6 bg-cream/50" />
                </div>
                {/* Bottom-right corner */}
                <div className="absolute bottom-3 right-3 w-6 h-6 pointer-events-none">
                  <div className="absolute bottom-0 right-0 w-6 h-px bg-cream/50" />
                  <div className="absolute bottom-0 right-0 w-px h-6 bg-cream/50" />
                </div>

                <span className="absolute bottom-4 left-4 font-serif text-lg text-cream">
                  {img.caption}
                </span>
                {/* More prominent expand icon */}
                <span className="absolute top-4 right-4 w-10 h-10 rounded-full bg-cream/15 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:scale-110">
                  <Maximize2 className="w-5 h-5 text-cream" />
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Policies */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl text-warm-charcoal mb-4 text-balance">
              Good to know
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-6">
            {Object.entries(POLICIES).map(([key, value]) => (
              <div key={key} className="flex items-start gap-4">
                <div className="w-1.5 h-1.5 rounded-full bg-terracotta mt-2 shrink-0" />
                <div>
                  <h4 className="text-sm font-medium text-warm-charcoal capitalize mb-1">
                    {key.replace(/([A-Z])/g, " $1").trim()}
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs — Enhanced with count indicator, left-border accent, smooth chevron */}
      <section className="py-20 sm:py-28 bg-secondary/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="mb-12">
            <p className="text-terracotta text-sm tracking-[0.15em] uppercase mb-4 font-medium">
              Frequently Asked
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-warm-charcoal text-balance">
              Questions &amp; Answers
            </h2>
            {/* Count indicator */}
            <p className="text-muted-foreground text-sm mt-3">
              {FAQS.length} questions answered
            </p>
          </motion.div>
          <div className="max-w-3xl">
            {FAQS.map((faq, i) => (
              <FAQItem key={i} faq={faq} index={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
