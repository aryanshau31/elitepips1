import { motion } from "framer-motion";
import { Check, ArrowRight, Clock, Users, Award, BookOpen, Target, Phone } from "lucide-react";
import { useContent } from "@/contexts/ContentContext";
import { Helmet } from "react-helmet-async";

const TradingCourseLucknow = () => {
  const { content } = useContent();
  const { course } = content;
  const whatsappUrl = `https://wa.me/919648069161?text=${encodeURIComponent("Hello, I want to buy the Master Trading: All-in-One SMC + ICT Program.")}`;

  const courseModules = [
    { title: "Foundation of Trading", desc: "Understanding markets, charts, and basic terminology" },
    { title: "Smart Money Concepts (SMC)", desc: "Learn how institutions move the market" },
    { title: "ICT Strategy Mastery", desc: "Inner Circle Trader concepts and execution" },
    { title: "Risk Management", desc: "Protect your capital with proven risk strategies" },
    { title: "Live Market Analysis", desc: "Real-time trading sessions with mentorship" },
    { title: "Psychology & Discipline", desc: "Master the mental game of trading" },
  ];

  return (
    <>
      <Helmet>
        <title>Trading Course in Lucknow | Stock Market & Forex Training | Elite Pips Academy</title>
        <meta name="description" content="Best trading course in Lucknow with lifetime access. Learn SMC & ICT strategies at Elite Pips Academy near Hazratganj. Call +91-9648069161." />
        <meta name="keywords" content="trading course Lucknow, stock market course Lucknow, forex training Lucknow, SMC course, ICT trading course, best trading institute Lucknow" />
        <link rel="canonical" href="https://elitepips.pro/trading-course-lucknow" />
      </Helmet>

      <section className="section-padding">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
            <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-primary/40 bg-primary/10 text-primary text-sm font-medium">
              Best Trading Course in Lucknow
            </div>
            <h1 className="text-3xl md:text-5xl font-display font-bold mb-4">
              <span className="text-gradient-gold">Trading Course in Lucknow</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Master stock market and forex trading with our comprehensive SMC + ICT program at Elite Pips Academy near Hazratganj Metro Station.
            </p>
          </motion.div>

          {/* Course Overview */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card overflow-hidden mb-12"
          >
            {/* Price header */}
            <div className="bg-gradient-to-r from-primary/10 to-accent/5 border-b border-border/50 p-8 text-center">
              <h2 className="text-2xl font-display font-bold text-foreground mb-2">{course.title}</h2>
              <div className="text-5xl md:text-6xl font-bold text-gradient-gold font-sans mb-2">{course.price}</div>
              <div className="text-muted-foreground">{course.duration}</div>
            </div>

            {/* Key highlights */}
            <div className="p-8 border-b border-border/50">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { icon: Clock, label: "Lifetime Access" },
                  { icon: Users, label: "Personal Mentorship" },
                  { icon: Award, label: "Certificate" },
                  { icon: BookOpen, label: "Beginner Friendly" },
                ].map((item, i) => (
                  <div key={i} className="text-center p-4 rounded-lg bg-secondary/30">
                    <item.icon className="mx-auto mb-2 text-primary" size={24} />
                    <div className="text-sm text-foreground font-medium">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Features */}
            <div className="p-8">
              <h3 className="font-sans font-semibold text-lg mb-6 text-foreground">What's Included in This Trading Course:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                {course.features.map((f, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + i * 0.05 }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={12} className="text-primary" />
                    </div>
                    <span className="text-foreground/90 text-sm">{f}</span>
                  </motion.div>
                ))}
              </div>

              <div className="text-center">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-glow px-10 py-4 text-base inline-flex items-center gap-2"
                >
                  Enroll Now <ArrowRight size={18} />
                </a>
                <p className="text-xs text-muted-foreground mt-3">You'll be redirected to WhatsApp to complete enrollment</p>
              </div>
            </div>
          </motion.div>

          {/* Course Modules */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-2xl md:text-3xl font-display font-bold mb-8 text-center">
              <span className="text-gradient-gold">Course Curriculum</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {courseModules.map((module, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card-hover p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Target className="text-primary" size={20} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">{module.title}</h3>
                      <p className="text-sm text-muted-foreground">{module.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Why This Course */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 mb-12"
          >
            <h2 className="text-2xl font-display font-bold mb-6 text-center">
              Why Choose Our <span className="text-gradient-gold">Trading Course in Lucknow?</span>
            </h2>
            <div className="prose prose-invert max-w-none text-muted-foreground">
              <p className="mb-4">
                Elite Pips Academy offers the best trading course in Lucknow, designed for both beginners and experienced traders. Located near Hazratganj Metro Station at Indra Karan Plaza 2nd Floor, Lalbagh, we provide comprehensive training in stock market trading and forex trading.
              </p>
              <p className="mb-4">
                Our curriculum covers Smart Money Concepts (SMC) and ICT (Inner Circle Trader) strategies that are used by professional traders worldwide. Unlike other trading institutes in Lucknow, we offer lifetime access to all course materials and continuous mentorship support.
              </p>
              <p>
                Whether you're looking for beginner trading classes in Lucknow or advanced forex training, our structured program takes you from zero knowledge to confident trading with practical, real-market experience.
              </p>
            </div>
          </motion.div>

          {/* Contact CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 text-center"
          >
            <h2 className="text-xl font-display font-bold mb-4 text-foreground">
              Ready to Start Your Trading Journey?
            </h2>
            <p className="text-muted-foreground mb-6">
              Contact us today for enrollment details or visit our academy near Hazratganj Metro Station.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-glow px-8 py-3 text-base inline-flex items-center gap-2"
              >
                Enroll via WhatsApp <ArrowRight size={16} />
              </a>
              <a
                href="tel:+919648069161"
                className="btn-outline-glow px-8 py-3 text-base inline-flex items-center gap-2"
              >
                <Phone size={16} /> Call +91-9648069161
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default TradingCourseLucknow;
