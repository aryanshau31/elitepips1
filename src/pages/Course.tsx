import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { useContent } from "@/contexts/ContentContext";

const Course = () => {
  const { content } = useContent();
  const { course } = content;
  const whatsappUrl = `https://wa.me/919648069161?text=${encodeURIComponent("Hello, I want to buy the Master Trading: All-in-One SMC + ICT Program.")}`;

  return (
    <section className="section-padding">
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-primary/40 bg-primary/10 text-primary text-sm font-medium">
            Our Flagship Program
          </div>
          <h1 className="text-3xl md:text-5xl font-display font-bold mb-4">
            <span className="text-gradient-gold">{course.title}</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">{course.subtitle}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card overflow-hidden"
        >
          {/* Price header */}
          <div className="bg-gradient-to-r from-primary/10 to-accent/5 border-b border-border/50 p-8 text-center">
            <div className="text-5xl md:text-6xl font-bold text-gradient-gold font-sans mb-2">{course.price}</div>
            <div className="text-muted-foreground">{course.duration}</div>
          </div>

          {/* Features */}
          <div className="p-8">
            <h3 className="font-sans font-semibold text-lg mb-6 text-foreground">What's Included:</h3>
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
      </div>
    </section>
  );
};

export default Course;
