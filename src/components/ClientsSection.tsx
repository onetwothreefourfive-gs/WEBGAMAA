import { motion } from "framer-motion";

const clients = ["RetailMax", "MedCare Inc.", "PayFlow", "SwiftShip", "TalkSmart", "HomeNest", "DataVault", "CloudPeak"];

const ClientsSection = () => (
  <section className="section-padding bg-card/50">
    <div className="max-w-7xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="text-xs font-medium text-accent uppercase tracking-[2px] mb-3">Trusted By</p>
        <h2 className="font-heading text-[28px] lg:text-[32px] font-semibold mb-14">Clients We've <span className="text-gradient-primary">Worked With</span></h2>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {clients.map((c, i) => (
          <motion.div
            key={c}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="bg-background border border-border rounded-xl py-6 px-4 flex items-center justify-center hover:border-primary/20 transition-colors"
          >
            <span className="font-heading font-semibold text-muted-foreground">{c}</span>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ClientsSection;
