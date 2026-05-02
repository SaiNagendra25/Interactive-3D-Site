import { useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

const services = [
  {
    num: "01",
    title: "Root Canal Treatment",
    short: "RCT",
    desc: "Painless, precision-guided endodontics to save your natural tooth — same-day relief.",
    tag: "Restorative",
  },
  {
    num: "02",
    title: "Dental Implants",
    short: "Implants",
    desc: "Titanium-grade permanent replacements that look, feel, and function like real teeth.",
    tag: "Surgical",
  },
  {
    num: "03",
    title: "Cosmetic Dentistry",
    short: "Smile Design",
    desc: "Full smile makeovers, professional whitening, veneers — crafted for your face.",
    tag: "Aesthetic",
  },
  {
    num: "04",
    title: "Cleaning & Scaling",
    short: "Prophylaxis",
    desc: "Deep-clean technology that removes plaque, tartar, and restores your gum line.",
    tag: "Preventive",
  },
  {
    num: "05",
    title: "Braces & Orthodontics",
    short: "Alignment",
    desc: "Traditional braces and clear aligners for a perfectly straight, confident smile.",
    tag: "Orthodontic",
  },
  {
    num: "06",
    title: "Pediatric Dentistry",
    short: "Kids Care",
    desc: "Gentle, playful care designed to make children feel safe from the very first visit.",
    tag: "Paediatric",
  },
  {
    num: "07",
    title: "Tooth Extraction",
    short: "Oral Surgery",
    desc: "Minimally invasive extraction with comfort-first protocols and fast recovery.",
    tag: "Surgical",
  },
  {
    num: "08",
    title: "Gum Treatment",
    short: "Periodontics",
    desc: "Advanced periodontal therapy to reverse gum disease and protect bone health.",
    tag: "Periodontic",
  },
];

function SplitReveal({ text, inView, delay = 0 }: { text: string; inView: boolean; delay?: number }) {
  const words = text.split(" ");
  return (
    <span className="flex flex-wrap gap-x-[0.28em] overflow-hidden">
      {words.map((word, wi) => (
        <span key={wi} className="overflow-hidden inline-block">
          <motion.span
            className="inline-block"
            initial={{ y: "110%", opacity: 0 }}
            animate={inView ? { y: "0%", opacity: 1 } : { y: "110%", opacity: 0 }}
            transition={{
              duration: 0.72,
              ease: [0.16, 1, 0.3, 1],
              delay: delay + wi * 0.055,
            }}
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
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [hovered, setHovered] = useState(false);

  return (
    <div ref={ref}>
      {/* top divider */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: index * 0.04 }}
        className="h-px bg-foreground/10 origin-left"
      />

      <motion.div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="relative grid grid-cols-[3rem_1fr_auto] md:grid-cols-[4rem_1fr_9rem_11rem] items-center gap-6 md:gap-10 py-7 md:py-8 cursor-default group"
        data-testid={`service-row-${index}`}
      >
        {/* hover fill */}
        <motion.div
          className="absolute inset-0 bg-primary/[0.04] rounded-xl pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />

        {/* number */}
        <div className="overflow-hidden">
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: index * 0.05 + 0.1 }}
            className="block text-xs font-mono text-muted-foreground/50 tracking-widest"
          >
            {service.num}
          </motion.span>
        </div>

        {/* title + desc */}
        <div>
          <h3 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-foreground leading-none tracking-tight">
            <SplitReveal text={service.title} inView={inView} delay={index * 0.04 + 0.05} />
          </h3>
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: index * 0.05 + 0.35 }}
            className="mt-2 text-sm text-muted-foreground leading-relaxed max-w-lg hidden md:block"
          >
            {service.desc}
          </motion.p>
        </div>

        {/* tag — desktop */}
        <div className="hidden md:block overflow-hidden">
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, delay: index * 0.05 + 0.25 }}
            className="inline-block text-[11px] font-medium tracking-widest uppercase text-primary/70 border border-primary/20 rounded-full px-3 py-1"
          >
            {service.tag}
          </motion.span>
        </div>

        {/* arrow — desktop */}
        <div className="hidden md:flex justify-end overflow-hidden">
          <motion.span
            initial={{ opacity: 0, x: 10 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.45, delay: index * 0.05 + 0.3 }}
            className="text-muted-foreground/30 group-hover:text-primary group-hover:translate-x-1 transition-all duration-300 text-lg"
          >
            →
          </motion.span>
        </div>

        {/* mobile tag */}
        <span className="md:hidden text-[10px] font-medium tracking-widest uppercase text-primary/60 text-right self-start pt-1">
          {service.tag}
        </span>
      </motion.div>
    </div>
  );
}

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, margin: "-60px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "6%"]);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative py-24 md:py-32 overflow-hidden"
      data-testid="section-services"
    >
      {/* Subtle parallax tint */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-primary/[0.03] to-background pointer-events-none"
      />

      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        {/* Section heading */}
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

        {/* Service rows */}
        <div>
          {services.map((service, index) => (
            <ServiceRow key={index} service={service} index={index} />
          ))}
          {/* bottom rule */}
          <div className="h-px bg-foreground/10" />
        </div>
      </div>
    </section>
  );
}
