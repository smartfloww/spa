"use client";

import { TEAM, BRAND } from "@/lib/spa-data";
import { motion } from "framer-motion";
import Image from "next/image";
import { Award } from "lucide-react";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export function TeamPage() {
  const director = TEAM[0];
  const therapists = TEAM.slice(1);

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
              Our Team
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-warm-charcoal leading-tight mb-4 text-balance">
              Practitioners, not providers
            </h1>
            <p className="text-body max-w-2xl text-lg leading-relaxed">
              Every therapist at ANILA understands why they do what they do. They can explain the physiology behind their techniques, and they adapt each session to how your body feels today.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="tag-pill">Licensed by DOH</span>
              <span className="tag-pill">5+ yrs avg experience</span>
              <span className="tag-pill"> Filipino & intl. trained</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Director - Featured */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            {...fadeUp}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center bg-secondary/50 p-8 sm:p-12 relative border-t-[3px] border-t-terracotta"
          >
            <div className="aspect-[3/4] sm:aspect-[4/5] relative overflow-hidden max-w-md mx-auto lg:mx-0">
              <Image
                src={director.image}
                alt={director.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="relative">
              {/* Decorative quote mark overlay */}
              <div className="absolute -top-4 -left-2 font-serif text-8xl text-terracotta/10 leading-none select-none pointer-events-none">
                &ldquo;
              </div>
              <span className="text-terracotta text-xs tracking-widest uppercase font-medium">
                Spa Director
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-warm-charcoal mt-2 mb-4">
                {director.name}
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6 relative z-10">
                {director.bio}
              </p>
              {/* Years of experience - more visually prominent */}
              <div className="flex items-center gap-4">
                <div className="flex flex-col items-center justify-center bg-terracotta/5 border border-terracotta/15 px-4 py-2 rounded-sm">
                  <span className="font-serif text-3xl text-terracotta leading-none">
                    {director.yearsExperience}
                  </span>
                  <span className="text-[9px] tracking-widest uppercase text-terracotta/70 mt-1">
                    Years
                  </span>
                </div>
                <span className="text-sm text-muted-foreground">of experience in wellness</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Lead Therapist */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp}>
            <h3 className="text-terracotta text-xs tracking-widest uppercase font-medium mb-8">
              Lead Therapist
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="order-2 lg:order-1">
                <h2 className="font-serif text-2xl sm:text-3xl text-warm-charcoal mb-4">
                  {therapists[0].name}
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {therapists[0].bio}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {therapists[0].specialties.map((s) => (
                    <span
                      key={s}
                      className="text-xs border border-border px-3 py-1.5 text-muted-foreground hover:scale-105 hover:border-terracotta/30 hover:text-terracotta transition-all cursor-default"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Award className="w-4 h-4 text-terracotta" />
                    <span>{therapists[0].yearsExperience} years of experience</span>
                  </div>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="aspect-[3/4] relative overflow-hidden max-w-md mx-auto lg:ml-auto lg:mx-0 group">
                  <Image
                    src={therapists[0].image}
                    alt={therapists[0].name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  {/* Role overlay on hover */}
                  <div className="absolute inset-0 bg-warm-charcoal/0 group-hover:bg-warm-charcoal/40 transition-colors duration-500 flex items-center justify-center">
                    <span className="text-cream font-serif text-lg tracking-wider uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      {therapists[0].role}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Other Therapists Grid */}
      <section className="py-20 sm:py-28 bg-secondary/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="mb-12">
            <h3 className="text-terracotta text-xs tracking-widest uppercase font-medium mb-4">
              Our Therapists
            </h3>
            <h2 className="font-serif text-3xl sm:text-4xl text-warm-charcoal">
              The hands that heal
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {therapists.slice(1).map((member, i) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15, ease: "easeOut" as const }}
                className="group card-lift bg-card border border-border/60 p-5 relative overflow-hidden"
              >
                {/* Decorative accent line at top */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-terracotta/0 via-terracotta/40 to-terracotta/0" />

                <div className="aspect-[3/4] relative overflow-hidden mb-6">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {/* Role overlay on hover */}
                  <div className="absolute inset-0 bg-warm-charcoal/0 group-hover:bg-warm-charcoal/40 transition-colors duration-500 flex items-center justify-center">
                    <span className="text-cream font-serif text-base tracking-wider uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      {member.role}
                    </span>
                  </div>
                </div>
                <h3 className="font-serif text-xl text-warm-charcoal mb-1">
                  {member.name}
                </h3>
                <p className="text-terracotta text-xs tracking-wider uppercase font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3">
                  {member.bio}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {member.specialties.map((s) => (
                    <span
                      key={s}
                      className="text-[10px] border border-border/60 px-2 py-1 text-muted-foreground hover:scale-105 hover:border-terracotta/30 hover:text-terracotta transition-all cursor-default"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Training Note / Quote Section */}
      <motion.section {...fadeUp} className="py-20 sm:py-28 relative overflow-hidden">
        {/* Decorative background pattern */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
          backgroundSize: '32px 32px',
        }} />

        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="w-12 h-px bg-terracotta mx-auto mb-8" />
          {/* Large decorative quotation marks */}
          <div className="relative">
            <span className="absolute -top-10 -left-4 sm:-left-8 font-serif text-[80px] sm:text-[100px] text-terracotta/10 leading-none select-none pointer-events-none">
              &ldquo;
            </span>
            <p className="font-serif text-2xl sm:text-3xl text-warm-charcoal leading-relaxed mb-6 relative z-10">
              We don&rsquo;t hire massage technicians. We hire practitioners who are passionate about understanding the body and committed to their craft.
            </p>
            <span className="absolute -bottom-10 -right-4 sm:-right-8 font-serif text-[80px] sm:text-[100px] text-terracotta/10 leading-none select-none pointer-events-none">
              &rdquo;
            </span>
          </div>
          <p className="text-muted-foreground text-sm mt-8">
            — Maria Santos, Spa Director
          </p>
        </div>
      </motion.section>
    </div>
  );
}
