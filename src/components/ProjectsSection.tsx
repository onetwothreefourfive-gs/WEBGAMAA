import { motion } from "framer-motion";
import { ExternalLink, Clock, CheckCircle2 } from "lucide-react";

const projects = [
  { title: "E-Commerce Platform", client: "RetailMax", status: "completed", tech: ["React", "Node.js", "AWS"] },
  { title: "Healthcare Dashboard", client: "MedCare Inc.", status: "completed", tech: ["Next.js", "Python", "GCP"] },
  { title: "FinTech Mobile App", client: "PayFlow", status: "ongoing", tech: ["React Native", "Firebase"] },
  { title: "Logistics Tracking System", client: "SwiftShip", status: "completed", tech: ["Vue.js", "Go", "Docker"] },
  { title: "AI Chatbot Integration", client: "TalkSmart", status: "ongoing", tech: ["Python", "OpenAI", "Azure"] },
  { title: "Real Estate Portal", client: "HomeNest", status: "completed", tech: ["React", "Supabase"] },
];

const ProjectsSection = () => (
  <section className="section-padding bg-card/50">
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <p className="text-xs font-medium text-accent uppercase tracking-[2px] mb-3">Our Work</p>
        <h2 className="font-heading text-[28px] lg:text-[32px] font-semibold">Featured <span className="text-gradient-primary">Projects</span></h2>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="bg-background border border-border rounded-2xl p-6 hover:border-primary/20 transition-all group"
          >
            <div className="flex items-center justify-between mb-4">
              <span className={`inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide px-3 py-1 rounded-full ${
                p.status === "completed"
                  ? "bg-primary/10 text-primary"
                  : "bg-accent/10 text-accent"
              }`}>
                {p.status === "completed" ? <CheckCircle2 size={12} /> : <Clock size={12} />}
                {p.status === "completed" ? "Completed" : "Ongoing"}
              </span>
              <ExternalLink size={16} className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <h3 className="font-heading text-lg font-semibold mb-1">{p.title}</h3>
            <p className="text-sm text-muted-foreground mb-4">Client: <span className="font-semibold text-accent">{p.client}</span></p>
            <div className="flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <span key={t} className="text-xs bg-secondary text-secondary-foreground px-2.5 py-1 rounded-md">{t}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsSection;
