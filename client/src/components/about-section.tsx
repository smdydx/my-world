import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import AnimatedBackground from "@/components/animated-background";

export default function AboutSection() {
  const { elementRef, isVisible } = useScrollAnimation();

  return (
    <section
      id="about"
      ref={elementRef}
      className={`relative py-20 px-4 section-fade ${isVisible ? "visible" : ""} overflow-hidden`}
    >
      {/* Animated Background */}
      <AnimatedBackground className="opacity-90" />

      <div className="container mx-auto max-w-4xl relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-2xl md:text-3xl font-bold text-center mb-12 gradient-text"
        >
          About Me
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4 text-sm md:text-base"
          >
            <p className="text-muted-foreground leading-relaxed">
              Passionate Python Developer with 1+ years of experience in backend development,
              currently working as SDE-I at Ramaera Legal InfoTech. Specialized in Django,
              FastAPI, and building scalable web applications.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Strong background in server-side logic development, API creation, and database
              optimization. Experienced in handling high-concurrency applications and implementing
              secure authentication systems.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-6">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-card p-4 rounded-lg border border-border card-hover"
              >
                <div className="text-primary font-semibold text-lg">1+</div>
                <div className="text-xs text-muted-foreground">Years Experience</div>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-card p-4 rounded-lg border border-border card-hover"
              >
                <div className="text-primary font-semibold text-lg">4+</div>
                <div className="text-xs text-muted-foreground">Projects Delivered</div>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-card p-6 rounded-lg border border-border card-hover"
          >
            <h3 className="text-lg font-semibold mb-4 text-primary">Quick Info</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center">
                <i className="fas fa-map-marker-alt text-primary w-5"></i>
                <span className="text-muted-foreground">New Delhi, India</span>
              </div>
              <div className="flex items-center">
                <i className="fas fa-graduation-cap text-primary w-5"></i>
                <span className="text-muted-foreground">Master of Computer Application (8.96 CGPA)</span>
              </div>
              <div className="flex items-center">
                <i className="fas fa-code text-primary w-5"></i>
                <span className="text-muted-foreground">Full Stack Developer</span>
              </div>
              <div className="flex items-center">
                <i className="fas fa-language text-primary w-5"></i>
                <span className="text-muted-foreground">English, Hindi</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}