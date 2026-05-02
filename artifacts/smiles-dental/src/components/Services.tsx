import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Shield, Sparkles, Activity, Stethoscope, Activity as ToothIcon, Baby, Scissors, Droplets } from "lucide-react";
import React, { useRef } from "react";

const services = [
  { icon: Shield, title: "Root Canal Treatment", desc: "Painless, precise RCT to save your natural teeth." },
  { icon: ToothIcon, title: "Dental Implants", desc: "Permanent, natural-looking tooth replacements." },
  { icon: Sparkles, title: "Cosmetic Dentistry", desc: "Smile makeovers and professional whitening." },
  { icon: Droplets, title: "Cleaning & Scaling", desc: "Deep cleaning for healthy gums and fresh breath." },
  { icon: Activity, title: "Braces & Orthodontics", desc: "Aligners and braces for perfectly straight teeth." },
  { icon: Baby, title: "Pediatric Dentistry", desc: "Gentle, friendly care for little smiles." },
  { icon: Scissors, title: "Tooth Extraction", desc: "Safe and comfortable removal when necessary." },
  { icon: Stethoscope, title: "Gum Treatment", desc: "Comprehensive care for periodontal health." },
];

function ServiceCard({ service, index }: { service: any, index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const Icon = service.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      style={{ perspective: 1000 }}
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="bg-card h-full p-8 rounded-2xl border border-border shadow-sm hover:shadow-xl transition-shadow duration-300 relative group cursor-pointer"
        data-testid={`service-card-${index}`}
      >
        <div 
          className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300 text-primary"
          style={{ transform: "translateZ(30px)" }}
        >
          <Icon className="w-7 h-7" />
        </div>
        <h3 
          className="text-xl font-bold text-foreground mb-3"
          style={{ transform: "translateZ(20px)" }}
        >
          {service.title}
        </h3>
        <p 
          className="text-muted-foreground leading-relaxed"
          style={{ transform: "translateZ(10px)" }}
        >
          {service.desc}
        </p>
      </motion.div>
    </motion.div>
  );
}

export function Services() {
  return (
    <section id="services" className="py-24 bg-background" data-testid="section-services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Comprehensive Care</h2>
          <p className="text-lg text-muted-foreground">
            From routine checkups to complete smile makeovers, we offer everything you need under one roof with uncompromised quality.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
