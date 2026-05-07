import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border bg-card/50 px-6 py-16 md:px-12 lg:px-20">
    <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10">
      <div>
        <Link to="/" className="font-heading text-xl font-bold">
          <span className="text-gradient-primary">GaMaa</span> Tech
        </Link>
        <p className="text-sm text-muted-foreground mt-3" style={{ lineHeight: '1.6' }}>
          Building digital solutions that drive growth and innovation.
        </p>
      </div>

      <div>
        <h4 className="font-heading font-semibold mb-4 text-sm">Quick Links</h4>
        <div className="flex flex-col gap-2.5">
          {["Home", "Services", "Contact Us"].map((l) => (
            <Link
              key={l}
              to={l === "Home" ? "/" : `/${l.toLowerCase().replace(" ", "")}`}
              className="text-xs text-muted-foreground hover:text-primary transition-colors" style={{ lineHeight: '1.5' }}
            >
              {l}
            </Link>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-heading font-semibold mb-4 text-sm">Services</h4>
        <div className="flex flex-col gap-2.5">
          {["Web Development", "Mobile Apps", "Cloud Solutions", "Troubleshooting"].map((s) => (
            <span key={s} className="text-xs text-muted-foreground" style={{ lineHeight: '1.5' }}>{s}</span>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-heading font-semibold mb-4 text-sm">Contact</h4>
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Mail size={14} className="text-primary" /> hello@gamaatech.com
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Phone size={14} className="text-primary" /> +1 (555) 123-4567
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <MapPin size={14} className="text-primary" /> San Francisco, CA
          </div>
        </div>
      </div>
    </div>

    <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-border text-center">
      <p className="text-[11px] text-muted-foreground font-light">© 2026 GaMaa Tech. All rights reserved.</p>
    </div>
  </footer>
);

export default Footer;
