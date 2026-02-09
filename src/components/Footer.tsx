import { Link } from "react-router-dom";
import { MapPin, Phone } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border/50 bg-card/40">
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center font-bold text-primary-foreground text-sm">EP</div>
            <span className="font-display text-lg font-bold text-foreground">Elite Pips Academy Lucknow</span>
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Lucknow's premier trading education institute. Empowering traders with practical skills, SMC & ICT strategies, and lifetime mentorship support.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
          <div className="flex flex-col gap-2">
            {[
              { l: "Home", t: "/" },
              { l: "Trading Course", t: "/trading-course-lucknow" },
              { l: "Student Results", t: "/student-results" },
              { l: "About Us", t: "/about" },
              { l: "Contact", t: "/contact" },
            ].map(i => (
              <Link key={i.t} to={i.t} className="text-sm text-muted-foreground hover:text-primary transition-colors">{i.l}</Link>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold text-foreground mb-4">Contact Elite Pips Academy</h4>
          <div className="flex flex-col gap-3 text-sm text-muted-foreground">
            <div className="flex items-start gap-2">
              <MapPin size={16} className="text-primary mt-0.5 shrink-0" />
              <div>
                <span>Indra Karan Plaza 2nd Floor, Near Novelty Cinema,</span>
                <br />
                <span>Hazratganj-Lalbagh, Lucknow 226001</span>
                <br />
                <span className="text-xs text-primary">Near Hazratganj Metro Station</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={16} className="text-primary shrink-0" />
              <a href="tel:+919648069161" className="hover:text-primary transition-colors">+91-9648069161</a>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 pt-6 border-t border-border/50 text-center text-xs text-muted-foreground">
        <span>© {new Date().getFullYear()} Elite Pips Academy Lucknow. Best Trading Institute in Lucknow. All rights reserved.</span>
        <span className="mx-2">·</span>
        <Link to="/admin" className="text-muted-foreground/40 hover:text-muted-foreground/60 transition-colors">Site Admin</Link>
      </div>
    </div>
  </footer>
);

export default Footer;
