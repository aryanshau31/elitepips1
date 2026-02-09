import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Timer, Target, Users, GraduationCap, TrendingUp, Award, BookOpen, Phone } from "lucide-react";
import { useContent } from "@/contexts/ContentContext";
import heroBg from "@/assets/hero-bg.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
  }),
};

const benefits = [
  { icon: Timer, title: "Lifetime Access", desc: "One-time investment for permanent access to all course materials and future updates." },
  { icon: Target, title: "Practical Training", desc: "Learn with real market examples, live sessions, and hands-on strategy building." },
  { icon: Users, title: "Long-Term Support", desc: "Personal mentorship and community support that lasts beyond the course." },
  { icon: GraduationCap, title: "Beginner to Advanced", desc: "Structured roadmap that takes you from zero knowledge to confident trading." },
];

const stats = [
  { value: "500+", label: "Students Trained" },
  { value: "95%", label: "Success Rate" },
  { value: "5+", label: "Years Experience" },
  { value: "24/7", label: "Support Available" },
];

const Index = () => {
  const { content } = useContent();

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={heroBg} 
            alt="Elite Pips Trading Academy in Lucknow - Professional trading education" 
            className="w-full h-full object-cover opacity-40" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-20">
          <motion.div
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >
            <motion.div custom={0} variants={fadeUp} className="inline-block mb-6 px-4 py-1.5 rounded-full border border-primary/40 bg-primary/10 text-primary text-sm font-medium">
              Best Trading Institute in Lucknow
            </motion.div>
            <motion.h1 custom={1} variants={fadeUp} className="text-4xl md:text-6xl lg:text-7xl font-display font-bold leading-tight mb-6">
              <span className="text-gradient-gold">Elite Pips Trading Academy in Lucknow</span>
            </motion.h1>
            <motion.p custom={2} variants={fadeUp} className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
              Learn practical trading with lifetime access at Lucknow's premier stock market and forex training institute near Hazratganj Metro Station.
            </motion.p>
            <motion.div custom={3} variants={fadeUp} className="flex flex-wrap gap-4">
              <a
                href="https://wa.me/919648069161?text=Hello%2C%20I%20want%20to%20buy%20the%20Master%20Trading%3A%20All-in-One%20SMC%20%2B%20ICT%20Program."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-glow px-8 py-3.5 text-base"
              >
                Enroll Now
              </a>
              <Link to="/trading-course-lucknow" className="btn-outline-glow px-8 py-3.5 text-base">
                View Course
              </Link>
              <Link to="/contact" className="btn-outline-glow px-8 py-3.5 text-base">
                Contact Us
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Floating decorative elements */}
        <motion.div
          animate={{ y: [-10, 10, -10] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="hidden lg:block absolute right-20 top-1/3 w-20 h-20 rounded-2xl bg-primary/10 border border-primary/20 backdrop-blur-sm"
        />
        <motion.div
          animate={{ y: [10, -10, 10] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="hidden lg:block absolute right-40 bottom-1/3 w-14 h-14 rounded-xl bg-accent/10 border border-accent/20 backdrop-blur-sm"
        />
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-card/50 border-y border-border/50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-gradient-gold mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Trading Course */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Our <span className="text-gradient-gold">Trading Course</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Comprehensive stock market course in Lucknow covering SMC & ICT strategies with lifetime access.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 md:p-12 max-w-3xl mx-auto"
          >
            <div className="text-center mb-8">
              <h3 className="text-2xl font-display font-bold text-foreground mb-2">Master Trading: All-in-One SMC + ICT Program</h3>
              <div className="text-4xl font-bold text-gradient-gold">₹24,999</div>
              <p className="text-muted-foreground mt-2">Lifetime Access • Beginner to Advanced</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {[
                "Complete SMC Training",
                "ICT Strategy Mastery",
                "Live Market Sessions",
                "Personal Mentorship",
                "Community Access",
                "Certificate Included"
              ].map((feature, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                    <Award size={12} className="text-primary" />
                  </div>
                  <span className="text-foreground/90 text-sm">{feature}</span>
                </div>
              ))}
            </div>
            <div className="text-center">
              <Link to="/trading-course-lucknow" className="btn-primary-glow px-8 py-3 text-base inline-block">
                View Full Course Details
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Elite Pips Academy */}
      <section className="section-padding bg-card/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Why Choose <span className="text-gradient-gold">Elite Pips Academy?</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              We provide everything you need to become a profitable, confident trader in Lucknow.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card-hover p-6 text-center"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <b.icon className="text-primary" size={28} />
                </div>
                <h3 className="font-sans font-semibold text-lg mb-2 text-foreground">{b.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lifetime Learning Support */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
              <span className="text-gradient-gold">Lifetime Learning Support</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8 text-lg">
              {content.home.aboutPreview}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/about" className="btn-outline-glow px-8 py-3 text-base">
                Learn More About Us
              </Link>
              <Link to="/student-results" className="btn-outline-glow px-8 py-3 text-base">
                View Student Results
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Student Results Preview */}
      <section className="section-padding bg-card/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              <span className="text-gradient-gold">Student Results</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Our students have gone from complete beginners to consistently profitable traders.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[
              { name: "Rahul S.", result: "From beginner to ₹50,000/month profit", period: "6 months" },
              { name: "Priya M.", result: "Successfully trading forex full-time", period: "1 year" },
              { name: "Amit K.", result: "Quit job to trade professionally", period: "8 months" },
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <TrendingUp size={18} className="text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                    <div className="text-xs text-muted-foreground">After {testimonial.period}</div>
                  </div>
                </div>
                <p className="text-foreground/90 text-sm">{testimonial.result}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/student-results" className="btn-outline-glow px-8 py-3 text-base inline-block">
              View All Success Stories
            </Link>
          </div>
        </div>
      </section>

      {/* Contact & Location */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Contact & <span className="text-gradient-gold">Location</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Visit us at our trading academy near Hazratganj Metro Station, Lucknow.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8"
            >
              <h3 className="font-display font-bold text-xl mb-6 text-foreground">Elite Pips Academy Lucknow</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <BookOpen size={20} className="text-primary mt-1 shrink-0" />
                  <div>
                    <div className="font-medium text-foreground">Address</div>
                    <p className="text-muted-foreground text-sm">
                      Indra Karan Plaza 2nd Floor, Near Novelty Cinema,<br />
                      Hazratganj-Lalbagh, Lucknow 226001
                    </p>
                    <p className="text-xs text-primary mt-1">Near Hazratganj Metro Station</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={20} className="text-primary shrink-0" />
                  <div>
                    <div className="font-medium text-foreground">Phone</div>
                    <a href="tel:+919648069161" className="text-muted-foreground text-sm hover:text-primary transition-colors">
                      +91-9648069161
                    </a>
                  </div>
                </div>
              </div>
              <div className="mt-6">
                <Link to="/contact" className="btn-primary-glow px-6 py-2.5 text-sm inline-block">
                  Get in Touch
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card overflow-hidden rounded-xl h-64 md:h-auto"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.5!2d80.9462!3d26.8505!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bfd0d0b0b0b0b%3A0x0!2sHazratganj%2C%20Lucknow!5e0!3m2!1sen!2sin!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "250px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Elite Pips Academy Location - Trading Academy near Hazratganj Metro, Lucknow"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-card/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card p-10 md:p-16 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                Ready to Start Your <span className="text-gradient-gold">Trading Journey?</span>
              </h2>
              <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                Join hundreds of students who have transformed their trading at Elite Pips Academy Lucknow.
              </p>
              <a
                href="https://wa.me/919648069161?text=Hello%2C%20I%20want%20to%20buy%20the%20Master%20Trading%3A%20All-in-One%20SMC%20%2B%20ICT%20Program."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-glow px-10 py-4 text-base inline-block"
              >
                Enroll Now via WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Index;
