import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CTO, RetailMax",
    text: "GaMaa Tech transformed our entire digital infrastructure. Their team delivered beyond our expectations — on time and within budget.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Founder, PayFlow",
    text: "Working with GaMaa has been a game-changer. Their expertise in mobile development helped us launch our app in record time.",
    rating: 5,
  },
  {
    name: "Amara Williams",
    role: "Director, MedCare Inc.",
    text: "The healthcare dashboard they built streamlined our operations significantly. Professional, responsive, and incredibly talented team.",
    rating: 5,
  },
];

const TestimonialsSection = () => (
  <section className="section-padding">
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <p className="text-xs font-medium text-accent uppercase tracking-[2px] mb-3">Testimonials</p>
        <h2 className="font-heading text-[28px] lg:text-[32px] font-semibold">What Our <span className="text-gradient-primary">Clients Say</span></h2>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="bg-card border border-border rounded-2xl p-8 relative"
          >
            <Quote size={32} className="text-primary/10 absolute top-6 right-6" />
            <div className="flex gap-0.5 mb-4">
              {Array.from({ length: t.rating }).map((_, j) => (
                <Star key={j} size={14} className="fill-accent text-accent" />
              ))}
            </div>
            <p className="text-base text-muted-foreground mb-6" style={{ lineHeight: '1.7' }}>"{t.text}"</p>
            <div>
              <p className="font-heading font-semibold text-sm">{t.name}</p>
              <p className="text-xs text-muted-foreground">{t.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialsSection;
