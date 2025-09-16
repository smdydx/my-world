import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import AnimatedBackground from "@/components/animated-background";

export default function ExperienceSection() {
  const { elementRef, isVisible } = useScrollAnimation();

  return (
    <section
      id="experience"
      ref={elementRef}
      className={`relative py-20 px-4 section-fade ${isVisible ? "visible" : ""} overflow-hidden`}
    >
      {/* Animated Background */}
      <AnimatedBackground className="opacity-90" />
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-2xl md:text-3xl font-bold text-center mb-12 gradient-text"
        >
          Work Experience
        </motion.h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-px h-full w-0.5 bg-border"></div>

          {/* Current Job */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative mb-12 md:mb-8"
          >
            <div className="flex items-center md:justify-center">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute left-6 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background z-10"
              ></motion.div>
            </div>

            <div className="ml-16 md:ml-0 md:grid md:grid-cols-2 md:gap-8">
              <div className="md:text-right md:pr-8">
                <motion.div
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="bg-card p-6 rounded-lg border border-border card-hover"
                >
                  <div className="text-xs text-primary font-medium mb-1">Aug 2024 - Present</div>
                  <h3 className="text-lg font-semibold mb-2">SDE-I, Python & Django Developer</h3>
                  <p className="text-sm text-muted-foreground mb-4">Ramaera Legal InfoTech Pvt.Ltd</p>

                  <div className="space-y-2 text-xs">
                    <div className="flex items-start">
                      <i className="fas fa-check text-primary mt-1 mr-2 text-xs"></i>
                      <span>Designed backend workflows for OTT platform with &lt;100ms response time</span>
                    </div>
                    <div className="flex items-start">
                      <i className="fas fa-check text-primary mt-1 mr-2 text-xs"></i>
                      <span>Developed RESTful APIs with JWT authentication</span>
                    </div>
                    <div className="flex items-start">
                      <i className="fas fa-check text-primary mt-1 mr-2 text-xs"></i>
                      <span>Optimized database queries and system performance</span>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1">
                    <span className="bg-primary/20 text-primary px-2 py-1 rounded text-xs">Django</span>
                    <span className="bg-primary/20 text-primary px-2 py-1 rounded text-xs">FastAPI</span>
                    <span className="bg-primary/20 text-primary px-2 py-1 rounded text-xs">JWT</span>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative"
          >
            <div className="flex items-center md:justify-center">
              <div className="absolute left-6 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-accent rounded-full border-4 border-background z-10"></div>
            </div>

            <div className="ml-16 md:ml-0 md:grid md:grid-cols-2 md:gap-8">
              <div className="md:col-start-2 md:pl-8">
                <motion.div
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="bg-card p-6 rounded-lg border border-border card-hover"
                >
                  <div className="text-xs text-accent font-medium mb-1">2021 - 2023</div>
                  <h3 className="text-lg font-semibold mb-2">Master of Computer Application</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    B.P. Poddar Institute of Management & Technology, Kolkata
                  </p>
                  <div className="text-accent font-semibold text-sm">CGPA: 8.96</div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
