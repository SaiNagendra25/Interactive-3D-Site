import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { value: "20+", label: "Years Experience", desc: "Trusted care in Visakhapatnam" },
    { value: "10k+", label: "Happy Patients", desc: "Smiles restored & enhanced" },
    { value: "100%", label: "Advanced Tech", desc: "Precision and comfort" },
  ];

  return (
    <section id="about" className="py-24 bg-card" data-testid="section-about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
              A patient-centric approach to modern dentistry.
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Located in the heart of Dwaraka Nagar, Smiles Dental Clinic blends decades of experience with state-of-the-art technology. We believe in dentistry that feels precise, clean, and genuinely caring.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Whether it's preventive care, complex restorative procedures, or cosmetic enhancements, our focus remains on your comfort and long-term oral health. No cold corporate vibes—just warm, expert care.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-6">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.2 + idx * 0.1 }}
                className={`bg-background rounded-2xl p-8 border border-border shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 ${
                  idx === 2 ? "sm:col-span-2" : ""
                }`}
                data-testid={`about-stat-card-${idx}`}
              >
                <div className="text-4xl font-extrabold text-primary mb-2">{stat.value}</div>
                <div className="text-lg font-semibold text-foreground mb-1">{stat.label}</div>
                <div className="text-sm text-muted-foreground">{stat.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
