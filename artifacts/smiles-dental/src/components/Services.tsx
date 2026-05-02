import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

import imgRct from "@assets/generated_images/service_rct.png";
import imgImplants from "@assets/generated_images/service_implants.png";
import imgCosmetic from "@assets/generated_images/service_cosmetic.png";
import imgCleaning from "@assets/generated_images/service_cleaning.png";
import imgBraces from "@assets/generated_images/service_braces.png";
import imgPediatric from "@assets/generated_images/service_pediatric.png";
import imgExtraction from "@assets/generated_images/service_extraction.png";
import imgGum from "@assets/generated_images/service_gum.png";

const services = [
  { num: "01", title: "Root Canal Treatment", tag: "Restorative", desc: "Painless, precision-guided endodontics to save your natural tooth — same-day relief.", img: imgRct },
  { num: "02", title: "Dental Implants",       tag: "Surgical",    desc: "Titanium-grade permanent replacements that look, feel, and function like real teeth.", img: imgImplants },
  { num: "03", title: "Cosmetic Dentistry",    tag: "Aesthetic",   desc: "Full smile makeovers, professional whitening, veneers — crafted for your face.", img: imgCosmetic },
  { num: "04", title: "Cleaning & Scaling",    tag: "Preventive",  desc: "Deep-clean technology that removes plaque, tartar, and restores your gum line.", img: imgCleaning },
  { num: "05", title: "Braces & Orthodontics", tag: "Orthodontic", desc: "Traditional braces and clear aligners for a perfectly straight, confident smile.", img: imgBraces },
  { num: "06", title: "Pediatric Dentistry",   tag: "Paediatric",  desc: "Gentle, playful care designed to make children feel safe from the very first visit.", img: imgPediatric },
  { num: "07", title: "Tooth Extraction",      tag: "Surgical",    desc: "Minimally invasive extraction with comfort-first protocols and fast recovery.", img: imgExtraction },
  { num: "08", title: "Gum Treatment",         tag: "Periodontic", desc: "Advanced periodontal therapy to reverse gum disease and protect bone health.", img: imgGum },
];

function SplitReveal({ text, inView, delay = 0 }: { text: string; inView: boolean; delay?: number }) {
  return (
    <span className="flex flex-wrap gap-x-[0.25em] overflow-hidden">
      {text.split(" ").map((word, wi) => (
        <span key={wi} className="overflow-hidden inline-block">
          <motion.span
            className="inline-block"
            initial={{ y: "110%", opacity: 0 }}
            animate={inView ? { y: "0%", opacity: 1 } : { y: "110%", opacity: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: delay + wi * 0.06 }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

function ServiceRow({ service, index }: { service: typeof services[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [hovered, setHovered] = useState(false);

  const isEven = index % 2 === 0;

  return (
    <div ref={ref}>
      {/* Divider */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
        className="h-px bg-foreground/10 origin-left"
      />

      <motion.div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={`relative flex flex-col md:flex-row items-stretch gap-0 py-10 md:py-0 group cursor-default ${isEven ? "md:flex-row" : "md:flex-row-reverse"}`}
        data-testid={`service-row-${index}`}
      >
        {/* Hover fill */}
        <motion.div
          className="absolute inset-0 bg-primary/[0.03] pointer-events-none rounded-xl"
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />

        {/* ── TEXT SIDE ─────────────────────────────────────── */}
        <div className={`flex-1 flex flex-col justify-center px-2 md:px-6 py-6 md:py-10 ${isEven ? "md:pr-10" : "md:pl-10"}`}>
          {/* number + tag row */}
          <div className="flex items-center gap-3 mb-4 overflow-hidden">
            <motion.span
              initial={{ opacity: 0, x: -8 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="text-xs font-mono text-muted-foreground/40 tracking-widest"
            >
              {service.num}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.14 }}
              className="text-[10px] font-semibold tracking-[0.22em] uppercase text-primary/70 border border-primary/25 rounded-full px-2.5 py-0.5"
            >
              {service.tag}
            </motion.span>
          </div>

          {/* Title */}
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground tracking-tight leading-[1.05] mb-4">
            <SplitReveal text={service.title} inView={inView} delay={0.1} />
          </h3>

          {/* Description */}
          <div className="overflow-hidden">
            <motion.p
              initial={{ y: 16, opacity: 0 }}
              animate={inView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.32 }}
              className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-sm"
            >
              {service.desc}
            </motion.p>
          </div>

          {/* Arrow */}
          <motion.div
            initial={{ opacity: 0, x: -6 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.42 }}
            className="mt-6"
          >
            <span className="inline-flex items-center gap-2 text-xs font-medium tracking-widest uppercase text-primary/50 group-hover:text-primary transition-colors duration-300">
              Learn more
              <motion.span
                animate={{ x: hovered ? 4 : 0 }}
                transition={{ duration: 0.25 }}
              >
                →
              </motion.span>
            </span>
          </motion.div>
        </div>

        {/* ── IMAGE SIDE ────────────────────────────────────── */}
        <div className="flex-1 relative overflow-hidden md:my-6 h-56 md:h-auto min-h-[220px] md:min-h-[280px] rounded-2xl">
          {/* Clip-path wipe reveal */}
          <motion.div
            className="absolute inset-0 bg-background z-10 pointer-events-none origin-left"
            initial={{ scaleX: 1 }}
            animate={inView ? { scaleX: 0 } : { scaleX: 1 }}
            transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1], delay: 0.15 }}
          />

          {/* Image */}
          <motion.img
            src={service.img}
            alt={service.title}
            className="w-full h-full object-cover rounded-2xl"
            initial={{ scale: 1.08 }}
            animate={inView ? { scale: 1 } : { scale: 1.08 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          />

          {/* Subtle teal overlay on hover */}
          <motion.div
            className="absolute inset-0 rounded-2xl bg-primary/10 pointer-events-none"
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </motion.div>
    </div>
  );
}

export function Services() {
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, margin: "-60px" });

  return (
    <section id="services" className="relative py-24 md:py-32 bg-background" data-testid="section-services">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">

        {/* Heading */}
        <div ref={headingRef} className="mb-16 md:mb-20">
          <div className="overflow-hidden mb-3">
            <motion.p
              initial={{ y: "100%", opacity: 0 }}
              animate={headingInView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs tracking-[0.25em] uppercase text-primary/70 font-medium"
            >
              What We Offer
            </motion.p>
          </div>
          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: "100%", opacity: 0 }}
              animate={headingInView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground tracking-tight leading-[1.05]"
            >
              Our Services
            </motion.h2>
          </div>
          <div className="overflow-hidden mt-4">
            <motion.p
              initial={{ y: "100%", opacity: 0 }}
              animate={headingInView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.18 }}
              className="text-base text-muted-foreground max-w-xl"
            >
              From routine prevention to complete smile transformations — every treatment delivered with 20+ years of expertise.
            </motion.p>
          </div>
        </div>

        {/* Rows */}
        <div>
          {services.map((service, index) => (
            <ServiceRow key={index} service={service} index={index} />
          ))}
          <div className="h-px bg-foreground/10" />
        </div>
      </div>
    </section>
  );
}
