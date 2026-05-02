import { motion } from "framer-motion";
import { Tooth3D } from "./Tooth3D";

export function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-[100dvh] pt-20 flex items-center overflow-hidden bg-background" data-testid="section-hero">
      {/* Background gradients */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute top-40 -left-40 w-[500px] h-[500px] bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-64 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center lg:text-left pt-12 lg:pt-0"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6 border border-primary/20"
          >
            Premium Dental Care in Visakhapatnam
          </motion.div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-foreground leading-tight tracking-tight mb-6">
            Your Smile, <br />
            <span className="text-primary relative inline-block">
              Our Priority
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.8, duration: 0.8, ease: "easeInOut" }}
                className="absolute -bottom-2 left-0 w-full h-2 bg-accent/40 rounded-full origin-left"
              />
            </span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            Experience precision, comfort, and advanced technology in a quietly luxurious setting. 20+ years of crafting confident smiles in Dwaraka Nagar.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10">
            <button
              onClick={() => scrollTo("contact")}
              className="w-full sm:w-auto px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold text-lg hover:bg-primary/90 hover:shadow-[0_0_28px_rgba(13,148,136,0.45)] transition-all active:scale-95"
              data-testid="hero-btn-book"
            >
              Book Appointment
            </button>
            <a
              href="tel:+910000000000"
              className="w-full sm:w-auto px-8 py-4 bg-white text-foreground border border-border rounded-full font-semibold text-lg hover:bg-muted hover:border-muted-foreground/30 transition-all active:scale-95 text-center flex items-center justify-center gap-2"
              data-testid="hero-btn-call"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.07 4.07a2 2 0 0 1 2-1.87h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              Call Now
            </a>
          </div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-muted-foreground"
          >
            {[
              { icon: "✓", label: "Free Consultation" },
              { icon: "✓", label: "Same Day Appointment" },
              { icon: "✓", label: "20+ Years Experience" },
            ].map((badge) => (
              <div key={badge.label} className="flex items-center gap-1.5">
                <span className="text-primary font-bold">{badge.icon}</span>
                <span>{badge.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="h-[400px] lg:h-[580px] w-full relative"
          data-testid="hero-3d-element"
        >
          <Tooth3D />
        </motion.div>
      </div>
    </section>
  );
}
