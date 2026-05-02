import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Rahul Verma",
    treatment: "Dental Implants",
    text: "The clinic is spotless and the technology is top-notch. I had an implant done and the process was so smooth and practically painless. Highly recommend!",
    rating: 5
  },
  {
    name: "Sneha Reddy",
    treatment: "Cosmetic Dentistry",
    text: "Got my smile makeover here. The doctors really listen to what you want. It doesn't feel like a scary hospital, it feels very premium and calm.",
    rating: 5
  },
  {
    name: "Kiran Kumar",
    treatment: "Root Canal Treatment",
    text: "I was terrified of RCTs, but the team here made me so comfortable. 20 years of experience really shows in how they handle patients. Fantastic clinic.",
    rating: 5
  }
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-card" data-testid="section-testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Patient Stories</h2>
            <p className="text-lg text-muted-foreground">
              Don't just take our word for it. Here's what our patients have to say about their experience at Smiles Dental Clinic.
            </p>
          </div>
          
          <div className="flex items-center gap-3 bg-background px-6 py-3 rounded-full border border-border shadow-sm w-max">
            <div className="flex items-center text-yellow-500">
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
            </div>
            <span className="font-bold text-foreground">4.8/5</span>
            <span className="text-muted-foreground text-sm">Avg. Rating</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="bg-background rounded-2xl p-8 border border-border hover:shadow-lg transition-all duration-300"
              data-testid={`testimonial-card-${idx}`}
            >
              <div className="flex items-center gap-1 text-yellow-500 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-foreground text-lg leading-relaxed mb-8 italic">
                "{testimonial.text}"
              </p>
              <div className="mt-auto">
                <h4 className="font-bold text-foreground">{testimonial.name}</h4>
                <p className="text-sm text-primary">{testimonial.treatment}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
