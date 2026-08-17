"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, Maximize, Minimize } from "lucide-react";
import { BRAND } from "@/lib/spa-data";

interface TourSlide {
  src: string;
  alt: string;
  caption: string;
  description: string;
}

const TOUR_SLIDES: TourSlide[] = [
  {
    src: "/spa/images/hero-interior.png",
    alt: "The Reception at ANILA",
    caption: "The Reception",
    description: "A warm welcome awaits. Our reception space sets the tone — warm wood, natural light, and the quiet hum of something about to begin.",
  },
  {
    src: "/spa/images/treatment-room.png",
    alt: "Treatment Suite at ANILA",
    caption: "Treatment Suite",
    description: "Each of our six treatment rooms is designed for privacy and calm. Soft lighting, heated tables, and the faint scent of lemongrass.",
  },
  {
    src: "/spa/images/relaxation-lounge.png",
    alt: "Relaxation Lounge at ANILA",
    caption: "Relaxation Lounge",
    description: "Arrive early, stay after. Our lounge offers herbal tea, warm neck wraps, and a quiet space to let the treatment settle.",
  },
  {
    src: "/spa/images/building-exterior.png",
    alt: "One Bonifacio High Street exterior",
    caption: "Our Location",
    description: "Fifth floor, One Bonifacio High Street, BGC. In the heart of the city, yet a world away once you step inside.",
  },
  {
    src: "/spa/images/spa-products.png",
    alt: "Locally sourced spa products",
    caption: "Locally Sourced Products",
    description: "Virgin coconut oil, volcanic clay, medicinal herbs — sourced from Filipino communities and used in every treatment we offer.",
  },
  {
    src: "/spa/images/bamboo-stones.png",
    alt: "Warm bamboo and stones used in treatments",
    caption: "Tools of Practice",
    description: "Warm bamboo, basalt stones, and hand-crafted wooden tools. Each chosen for its therapeutic purpose, not its novelty.",
  },
];

interface VirtualTourProps {
  open: boolean;
  onClose: () => void;
  /** Start at a specific slide index */
  startIndex?: number;
}

export function VirtualTour({ open, onClose, startIndex = 0 }: VirtualTourProps) {
  const [current, setCurrent] = useState(startIndex);
  const [fullscreen, setFullscreen] = useState(false);
  const [direction, setDirection] = useState<number>(0);

  const goTo = useCallback(
    (index: number) => {
      const len = TOUR_SLIDES.length;
      const next = ((index % len) + len) % len;
      setDirection(next > current ? 1 : -1);
      setCurrent(next);
    },
    [current]
  );

  const goNext = useCallback(() => goTo(current + 1), [current, goTo]);
  const goPrev = useCallback(() => goTo(current - 1), [current, goTo]);

  // Keyboard navigation
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowRight":
          e.preventDefault();
          goNext();
          break;
        case "ArrowLeft":
          e.preventDefault();
          goPrev();
          break;
        case "Escape":
          e.preventDefault();
          onClose();
          break;
        case "f":
        case "F":
          e.preventDefault();
          setFullscreen((v) => !v);
          break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, goNext, goPrev, onClose]);

  // Lock body scroll when open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const slide = TOUR_SLIDES[current];

  // Slide animation variants
  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -300 : 300,
      opacity: 0,
    }),
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className={`fixed inset-0 z-[60] flex flex-col ${
            fullscreen ? "bg-black" : "bg-warm-charcoal/95"
          }`}
          role="dialog"
          aria-modal="true"
          aria-label="Virtual tour of ANILA spa"
        >
          {/* Top bar */}
          <div className="flex items-center justify-between px-4 sm:px-8 py-4 shrink-0">
            {/* Branding */}
            <span className="font-serif text-xl sm:text-2xl tracking-wide text-cream">
              {BRAND.name}
            </span>

            {/* Controls */}
            <div className="flex items-center gap-2">
              {/* Fullscreen toggle */}
              <button
                onClick={() => setFullscreen(!fullscreen)}
                className="w-9 h-9 flex items-center justify-center text-cream/70 hover:text-cream transition-colors"
                aria-label={fullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                title={fullscreen ? "Exit fullscreen (F)" : "Fullscreen (F)"}
              >
                {fullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
              </button>

              {/* Close */}
              <button
                onClick={onClose}
                className="w-9 h-9 flex items-center justify-center text-cream/70 hover:text-cream transition-colors"
                aria-label="Close virtual tour"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Image area */}
          <div className="flex-1 flex items-center justify-center px-4 sm:px-8 relative min-h-0">
            {/* Left arrow */}
            <button
              onClick={goPrev}
              className="absolute left-2 sm:left-6 z-10 w-12 h-12 flex items-center justify-center text-cream/60 hover:text-cream transition-colors group/arrow"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-8 h-8 group-hover/arrow:scale-110 transition-transform" />
            </button>

            {/* Image with animation */}
            <div className="relative w-full max-w-5xl" style={{ maxHeight: "80vh" }}>
              <AnimatePresence initial={false} custom={direction} mode="popLayout">
                <motion.div
                  key={current}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.4, ease: "easeInOut" as const }}
                  className="w-full"
                  style={{ maxHeight: "80vh" }}
                >
                  <div
                    className={`relative w-full overflow-hidden ${
                      fullscreen ? "aspect-auto" : "aspect-[16/10]"
                    }`}
                    style={fullscreen ? { maxHeight: "75vh" } : {}}
                  >
                    <Image
                      src={slide.src}
                      alt={slide.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 80vw"
                      priority
                    />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right arrow */}
            <button
              onClick={goNext}
              className="absolute right-2 sm:right-6 z-10 w-12 h-12 flex items-center justify-center text-cream/60 hover:text-cream transition-colors group/arrow"
              aria-label="Next image"
            >
              <ChevronRight className="w-8 h-8 group-hover/arrow:scale-110 transition-transform" />
            </button>
          </div>

          {/* Caption and info */}
          <div className="shrink-0 px-4 sm:px-8 pb-4 sm:pb-6">
            <div className="max-w-5xl mx-auto text-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="font-serif text-xl sm:text-2xl text-cream mb-2">
                    {slide.caption}
                  </h3>
                  <p className="text-cream/60 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
                    {slide.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Progress & Dot indicators */}
              <div className="mt-4 sm:mt-6 flex flex-col items-center gap-3">
                {/* Progress text */}
                <span className="text-cream/40 text-xs tracking-wider uppercase">
                  {current + 1} of {TOUR_SLIDES.length}
                </span>

                {/* Dot indicators */}
                <div className="flex items-center gap-2">
                  {TOUR_SLIDES.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => goTo(i)}
                      className={`transition-all duration-300 rounded-full ${
                        i === current
                          ? "w-8 h-2 bg-terracotta"
                          : "w-2 h-2 bg-cream/30 hover:bg-cream/50"
                      }`}
                      aria-label={`Go to slide ${i + 1}: ${TOUR_SLIDES[i].caption}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Keyboard hint (desktop only) */}
          <div className="hidden sm:flex shrink-0 justify-center pb-3">
            <p className="text-cream/20 text-xs tracking-wide">
              Use arrow keys to navigate · F for fullscreen · Esc to close
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
