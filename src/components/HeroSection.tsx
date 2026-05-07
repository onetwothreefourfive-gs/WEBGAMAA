import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Zap } from "lucide-react";
import { Link } from "react-router-dom";

const heroImages = [
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80",
  "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1920&q=80",
  "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1920&q=80",
  "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1920&q=80",
];

const HeroSection = () => {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center section-padding pt-32 overflow-hidden">
      {/* Auto-changing background images */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentImage}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${heroImages[currentImage]})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      </AnimatePresence>
      {/* Dark overlay */}
      <div className="absolute inset-0 z-[1] bg-background/85" />

      {/* Background grid effect */}
      <div className="absolute inset-0 z-[2] opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(hsl(210 100% 56%) 1px, transparent 1px), linear-gradient(90deg, hsl(210 100% 56%) 1px, transparent 1px)`,
        backgroundSize: '60px 60px'
      }} />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 bg-secondary rounded-full px-4 py-1.5 mb-8">
            <Zap size={14} className="text-accent" />
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Innovative Tech Solutions</span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-[48px] font-bold leading-[1.1] mb-6">
            We Build{" "}
            <span className="text-gradient-primary">Digital Experiences</span>{" "}
            That Matter
          </h1>

          <p className="text-lg lg:text-xl text-muted-foreground max-w-xl mb-10" style={{ lineHeight: '1.6' }}>
            From concept to deployment, GaMaa Tech delivers cutting-edge software solutions,
            expert troubleshooting, and reliable tech partnerships.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="btn-hover bg-gradient-primary text-primary-foreground px-8 py-3.5 rounded-xl font-semibold text-sm uppercase tracking-wide flex items-center gap-2 glow-primary"
            >
              Start a Project <ArrowRight size={18} />
            </Link>
            <Link
              to="/services"
              className="btn-hover border border-border bg-secondary/50 text-foreground px-8 py-3.5 rounded-xl font-semibold text-sm uppercase tracking-wide"
            >
              Our Services
            </Link>
          </div>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 border-t border-border pt-10"
        >
          {[
            { value: "50+", label: "Projects Completed" },
            { value: "30+", label: "Happy Clients" },
            { value: "5+", label: "Years Experience" },
            { value: "24/7", label: "Support Available" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-accent text-3xl lg:text-[32px] font-bold text-gradient-primary">{stat.value}</p>
              <p className="text-xs uppercase font-medium tracking-wide text-muted-foreground mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
