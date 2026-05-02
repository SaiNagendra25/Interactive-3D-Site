import { motion } from "framer-motion";
import { MapPin, Clock, Phone, Mail } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

export function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-background relative overflow-hidden" data-testid="section-contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Book Your Visit</h2>
          <p className="text-lg text-muted-foreground">
            Ready for a better dental experience? Reach out to us to schedule your appointment or consult with our experts.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-card rounded-3xl p-8 md:p-10 border border-border shadow-md"
          >
            <h3 className="text-2xl font-bold text-foreground mb-6">Send us a message</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-foreground">Full Name</label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
                  placeholder="John Doe"
                  data-testid="input-name"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="phone" className="text-sm font-medium text-foreground">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
                  placeholder="+91 0000000000"
                  data-testid="input-phone"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-foreground">Message / Concern</label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow resize-none"
                  placeholder="How can we help you?"
                  data-testid="input-message"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-primary text-primary-foreground rounded-xl font-bold text-lg hover:bg-primary/90 transition-all active:scale-[0.98] shadow-sm"
                data-testid="button-submit-contact"
              >
                Request Appointment
              </button>
            </form>
          </motion.div>

          {/* Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-foreground">Visit Us</h4>
                  <p className="text-muted-foreground mt-1 leading-relaxed">
                    Smiles Dental Clinic, Eshwar Palace, 1st Lane, Dwaraka Nagar, near Sangam Sarat Theatre, Visakhapatnam
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-foreground">Timings</h4>
                  <p className="text-muted-foreground mt-1">Morning: 9:30 AM – 1:30 PM</p>
                  <p className="text-muted-foreground">Evening: 4:00 PM – 8:30 PM</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="tel:+910000000000"
                className="flex-1 px-6 py-4 bg-card border border-border text-foreground rounded-xl font-semibold flex items-center justify-center gap-3 hover:bg-muted transition-colors"
                data-testid="contact-call-btn"
              >
                <Phone className="w-5 h-5" />
                Call Clinic
              </a>
              <a
                href="https://wa.me/910000000000"
                target="_blank"
                rel="noreferrer"
                className="flex-1 px-6 py-4 bg-[#25D366]/10 border border-[#25D366]/20 text-[#25D366] rounded-xl font-semibold flex items-center justify-center gap-3 hover:bg-[#25D366]/20 transition-colors"
                data-testid="contact-whatsapp-btn"
              >
                <SiWhatsapp className="w-5 h-5" />
                WhatsApp
              </a>
            </div>

            {/* Map Embed Placeholder */}
            <div className="w-full h-[250px] bg-muted rounded-2xl overflow-hidden border border-border relative">
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15200.089851601053!2d83.3005886!3d17.7317774!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a39433c2e17627d%3A0xc3b092f694639912!2sDwaraka%20Nagar%2C%20Visakhapatnam%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps Location"
                data-testid="map-iframe"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
