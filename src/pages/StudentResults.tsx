import { motion } from "framer-motion";
import { TrendingUp, Star, Quote, ArrowRight } from "lucide-react";
import { Helmet } from "react-helmet-async";

const testimonials = [
  {
    name: "Rahul Sharma",
    location: "Lucknow",
    result: "From complete beginner to earning ₹50,000/month consistently",
    period: "6 months",
    story: "I had zero knowledge about trading when I joined Elite Pips Academy. The structured approach from SMC basics to advanced ICT concepts helped me understand how markets actually work. Now I trade full-time from home.",
    rating: 5,
  },
  {
    name: "Priya Mishra",
    location: "Lucknow",
    result: "Successfully trading forex full-time after leaving corporate job",
    period: "1 year",
    story: "The lifetime mentorship support made all the difference. Whenever I was stuck, the mentors were always available. I now trade forex professionally and have the financial freedom I always wanted.",
    rating: 5,
  },
  {
    name: "Amit Kumar",
    location: "Kanpur",
    result: "Quit my 9-5 job to trade professionally",
    period: "8 months",
    story: "Best investment I ever made. The practical live market sessions taught me more than any book could. Elite Pips Academy truly delivers on their promise of lifetime support.",
    rating: 5,
  },
  {
    name: "Sneha Gupta",
    location: "Lucknow",
    result: "Built a second income stream while working full-time",
    period: "4 months",
    story: "As a working professional, I needed flexible learning. The course materials are accessible anytime, and the community support helped me learn at my own pace while maintaining my job.",
    rating: 5,
  },
  {
    name: "Vikash Yadav",
    location: "Gorakhpur",
    result: "Recovered initial investment within 3 months of completing course",
    period: "5 months",
    story: "The risk management module alone was worth the entire course fee. I learned to protect my capital while growing it steadily. Highly recommend to anyone serious about trading.",
    rating: 5,
  },
  {
    name: "Ananya Singh",
    location: "Lucknow",
    result: "From housewife to independent trader earning ₹30,000/month",
    period: "7 months",
    story: "I was looking for something to do from home. Trading seemed complicated until I joined Elite Pips. The beginner-friendly approach and patient mentorship helped me become financially independent.",
    rating: 5,
  },
];

const stats = [
  { value: "500+", label: "Students Trained" },
  { value: "95%", label: "Success Rate" },
  { value: "₹2Cr+", label: "Student Profits" },
  { value: "5★", label: "Average Rating" },
];

const StudentResults = () => {
  const whatsappUrl = `https://wa.me/919648069161?text=${encodeURIComponent("Hello, I want to know more about Elite Pips Academy course.")}`;

  return (
    <>
      <Helmet>
        <title>Student Results & Success Stories | Elite Pips Academy Lucknow</title>
        <meta name="description" content="See real success stories from Elite Pips Academy students. Our trading course in Lucknow has helped 500+ students become profitable traders. View testimonials." />
        <meta name="keywords" content="trading academy reviews Lucknow, Elite Pips Academy testimonials, stock market course results, forex training success stories" />
        <link rel="canonical" href="https://elitepips.pro/student-results" />
      </Helmet>

      <section className="section-padding">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
            <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-primary/40 bg-primary/10 text-primary text-sm font-medium">
              Real Results, Real Students
            </div>
            <h1 className="text-3xl md:text-5xl font-display font-bold mb-4">
              <span className="text-gradient-gold">Student Success Stories</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              See how our students at Elite Pips Academy Lucknow have transformed their trading careers with our comprehensive course.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card p-8 mb-12"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-gradient-gold mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card-hover p-6"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <TrendingUp size={24} className="text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-foreground">{testimonial.name}</h3>
                        <p className="text-xs text-muted-foreground">{testimonial.location} • {testimonial.period}</p>
                      </div>
                      <div className="flex gap-0.5">
                        {Array.from({ length: testimonial.rating }).map((_, j) => (
                          <Star key={j} size={14} className="fill-primary text-primary" />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="text-sm font-medium text-primary mb-2">{testimonial.result}</div>
                  <div className="relative">
                    <Quote size={16} className="absolute -left-1 -top-1 text-primary/30" />
                    <p className="text-sm text-muted-foreground pl-4">{testimonial.story}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-10 text-center"
          >
            <h2 className="text-2xl md:text-3xl font-display font-bold mb-4">
              Ready to Write Your <span className="text-gradient-gold">Success Story?</span>
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Join Elite Pips Academy Lucknow and become our next success story. Start your trading journey today.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-glow px-10 py-4 text-base inline-flex items-center gap-2"
            >
              Start Your Journey <ArrowRight size={18} />
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default StudentResults;
