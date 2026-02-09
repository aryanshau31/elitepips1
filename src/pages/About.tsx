import { motion } from "framer-motion";
import { Target, BookOpen, TrendingUp, Award } from "lucide-react";
import { Helmet } from "react-helmet-async";

const sections = [
  {
    icon: Target,
    title: "Our Mission",
    text: "To help students become confident, self-sufficient traders equipped with real market skills — not just theory. We believe everyone deserves access to quality trading education in Lucknow.",
  },
  {
    icon: BookOpen,
    title: "Teaching Approach",
    text: "We focus on practical examples, live market concepts, and step-by-step learning. Our curriculum is designed around Smart Money Concepts and ICT strategies that actually work in real markets.",
  },
  {
    icon: TrendingUp,
    title: "Success Stories",
    text: "Our students have gone from complete beginners to consistently profitable traders. With lifetime access and ongoing support, they continue to grow and adapt to evolving markets.",
  },
  {
    icon: Award,
    title: "Lifetime Advantage",
    text: "Unlike other trading academies in Lucknow, we don't charge subscriptions. Pay once and get lifetime access to course materials, community, mentorship, and all future updates.",
  },
];

const About = () => (
  <>
    <Helmet>
      <title>About Elite Pips Academy | Best Trading Institute in Lucknow</title>
      <meta name="description" content="Learn about Elite Pips Academy, Lucknow's premier trading education institute. We offer lifetime access trading courses with SMC & ICT strategies near Hazratganj." />
      <meta name="keywords" content="about Elite Pips Academy, trading institute Lucknow, trading education Lucknow, stock market training Lucknow" />
      <link rel="canonical" href="https://elitepips.pro/about" />
    </Helmet>

    <section className="section-padding">
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="text-3xl md:text-5xl font-display font-bold mb-4">
            About <span className="text-gradient-gold">Elite Pips Academy Lucknow</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Building confident traders through practical education and lifetime mentorship at Lucknow's best trading institute.
          </p>
        </motion.div>

        {/* About Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-8 mb-12"
        >
          <h2 className="text-2xl font-display font-bold mb-4 text-foreground">
            Lucknow's Premier <span className="text-gradient-gold">Trading Academy</span>
          </h2>
          <div className="prose prose-invert max-w-none text-muted-foreground space-y-4">
            <p>
              Elite Pips Academy is Lucknow's leading trading education institute, located near Hazratganj Metro Station at Indra Karan Plaza 2nd Floor, Lalbagh. We specialize in providing comprehensive stock market and forex trading courses that transform beginners into confident, profitable traders.
            </p>
            <p>
              Founded with a mission to democratize trading education, we offer practical, hands-on training that goes beyond theoretical knowledge. Our curriculum is built around proven strategies including Smart Money Concepts (SMC) and ICT (Inner Circle Trader) methodologies used by professional traders worldwide.
            </p>
            <p>
              What sets us apart from other trading institutes in Lucknow is our commitment to student success through lifetime access and continuous mentorship. When you join Elite Pips Academy, you become part of a supportive community of traders dedicated to helping each other succeed.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sections.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card-hover p-8"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <s.icon className="text-primary" size={24} />
              </div>
              <h3 className="font-sans font-semibold text-xl mb-3 text-foreground">{s.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{s.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default About;
