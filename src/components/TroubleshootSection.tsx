import { motion } from "framer-motion";
import { Bug, Server, Wifi, Database, Monitor, HelpCircle } from "lucide-react";
import { Link } from "react-router-dom";

const issues = [
  { icon: Bug, title: "Software Bugs", desc: "Quick identification and resolution of application bugs and errors." },
  { icon: Server, title: "Server Issues", desc: "Downtime recovery, server optimization, and infrastructure fixes." },
  { icon: Wifi, title: "Network Problems", desc: "Connectivity troubleshooting and network performance tuning." },
  { icon: Database, title: "Database Recovery", desc: "Data recovery, migration issues, and database optimization." },
  { icon: Monitor, title: "Performance Tuning", desc: "Speed up slow applications and optimize resource usage." },
  { icon: HelpCircle, title: "General IT Support", desc: "End-to-end technical support for your entire tech stack." },
];

const TroubleshootSection = () => (
  <section className="section-padding">
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <p className="text-xs font-medium text-accent uppercase tracking-[2px] mb-3">Support</p>
        <h2 className="font-heading text-[28px] lg:text-[32px] font-semibold">Expert <span className="text-gradient-primary">Troubleshooting</span></h2>
        <p className="text-muted-foreground mt-4 max-w-lg mx-auto text-base" style={{ lineHeight: '1.7' }}>Got a tech issue? We diagnose and fix problems fast so you can focus on your business.</p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {issues.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="flex gap-4 bg-card border border-border rounded-2xl p-6 hover:border-primary/20 transition-all"
          >
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <item.icon size={18} className="text-primary" />
            </div>
            <div>
              <h3 className="font-heading font-semibold mb-1">{item.title}</h3>
              <p className="text-base text-muted-foreground" style={{ lineHeight: '1.7' }}>{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mt-12"
      >
        <Link
          to="/contact"
          className="btn-hover bg-gradient-primary text-primary-foreground px-8 py-3.5 rounded-xl font-semibold text-sm uppercase tracking-wide inline-block"
        >
          Get Support Now
        </Link>
      </motion.div>
    </div>
  </section>
);

export default TroubleshootSection;
