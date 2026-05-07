import { motion } from "framer-motion";
import { Code2, Smartphone, Globe, ShieldCheck, Wrench, Cloud } from "lucide-react";

const services = [
  { icon: Code2, title: "Custom Software", desc: "Tailored solutions built with modern technologies to solve your unique challenges." },
  { icon: Globe, title: "Web Development", desc: "Responsive, fast, and scalable web applications that drive engagement." },
  { icon: Smartphone, title: "Mobile Apps", desc: "Native and cross-platform mobile apps for iOS and Android." },
  { icon: Cloud, title: "Cloud Solutions", desc: "Infrastructure setup, migration, and management on AWS, Azure & GCP." },
  { icon: ShieldCheck, title: "Cybersecurity", desc: "Protect your digital assets with our comprehensive security services." },
  { icon: Wrench, title: "Troubleshooting", desc: "Expert diagnosis and resolution for your tech issues — fast." },
];

const ServicesSection = () => (
  <section id="services" className="section-padding">
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <p className="text-xs font-medium text-accent uppercase tracking-[2px] mb-3">What We Do</p>
        <h2 className="font-heading text-[28px] lg:text-[32px] font-semibold">Our <span className="text-gradient-primary">Services</span></h2>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group bg-card border border-border rounded-2xl p-8 hover:border-primary/30 transition-all hover:shadow-[0_0_30px_hsl(210_100%_56%/0.08)]"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-gradient-primary group-hover:text-primary-foreground transition-all">
              <s.icon size={22} className="text-primary group-hover:text-primary-foreground" />
            </div>
            <h3 className="font-heading text-lg font-semibold mb-2">{s.title}</h3>
            <p className="text-base text-muted-foreground" style={{ lineHeight: '1.7' }}>{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
