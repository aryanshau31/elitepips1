import { motion } from "framer-motion";
import { Phone, MapPin, Send } from "lucide-react";
import { useState } from "react";
import { useContent } from "@/contexts/ContentContext";
import { useToast } from "@/hooks/use-toast";
import { Helmet } from "react-helmet-async";

const Contact = () => {
  const { addContactMessage } = useContent();
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) {
      toast({ title: "Please fill all fields", variant: "destructive" });
      return;
    }
    addContactMessage(form);
    toast({ title: "Message sent!", description: "We'll get back to you soon." });
    setForm({ name: "", phone: "", message: "" });
  };

  return (
    <>
      <Helmet>
        <title>Contact Elite Pips Academy | Trading Institute in Lucknow</title>
        <meta name="description" content="Contact Elite Pips Academy near Hazratganj Metro, Lucknow. Call +91-9648069161 for trading course enrollment. Visit us at Indra Karan Plaza 2nd Floor, Lalbagh." />
        <meta name="keywords" content="Elite Pips Academy contact, trading academy Lucknow address, trading course near Hazratganj, forex training Lucknow contact" />
        <link rel="canonical" href="https://elitepips.pro/contact" />
      </Helmet>

      <section className="section-padding">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
            <h1 className="text-3xl md:text-5xl font-display font-bold mb-4">
              Contact <span className="text-gradient-gold">Elite Pips Academy</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Visit our trading academy near Hazratganj Metro Station, Lucknow or reach out anytime.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Form */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
              <form onSubmit={handleSubmit} className="glass-card p-8 space-y-5">
                <h2 className="text-xl font-display font-bold text-foreground mb-4">Send Us a Message</h2>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                    className="w-full px-4 py-3 rounded-lg bg-secondary border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    placeholder="Your name"
                    maxLength={100}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Phone</label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
                    className="w-full px-4 py-3 rounded-lg bg-secondary border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    placeholder="Your phone number"
                    maxLength={15}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Message</label>
                  <textarea
                    value={form.message}
                    onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg bg-secondary border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                    placeholder="Your message"
                    maxLength={1000}
                  />
                </div>
                <button type="submit" className="btn-primary-glow px-8 py-3 text-sm inline-flex items-center gap-2 w-full justify-center">
                  Send Message <Send size={16} />
                </button>
              </form>
            </motion.div>

            {/* Info + Map */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="space-y-6">
              <div className="glass-card p-6 space-y-4">
                <h2 className="text-lg font-display font-bold text-foreground">Elite Pips Academy Lucknow</h2>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Phone size={18} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Phone</div>
                    <a href="tel:+919648069161" className="text-foreground font-medium hover:text-primary transition-colors">+91-9648069161</a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin size={18} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Location</div>
                    <div className="text-foreground font-medium">
                      Indra Karan Plaza 2nd Floor, Near Novelty Cinema,<br />
                      Hazratganj-Lalbagh, Lucknow 226001
                    </div>
                    <div className="text-xs text-primary mt-1">Near Hazratganj Metro Station</div>
                  </div>
                </div>
              </div>

              <div className="glass-card overflow-hidden rounded-xl h-64">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.5!2d80.9462!3d26.8505!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bfd0d0b0b0b0b%3A0x0!2sHazratganj%2C%20Lucknow!5e0!3m2!1sen!2sin!4v1700000000000"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Elite Pips Academy Location - Trading Academy near Hazratganj Metro, Lucknow"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
