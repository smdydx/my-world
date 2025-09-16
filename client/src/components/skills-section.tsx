import { motion } from "framer-motion";
import { useProgressBarAnimation } from "@/hooks/use-scroll-animation";
import AnimatedBackground from "@/components/animated-background";

export default function SkillsSection() {
  const { elementRef, isVisible } = useProgressBarAnimation();

  const floatingIcons = [
    { icon: "fab fa-python", color: "text-primary", delay: 0, left: "10%" },
    { icon: "fab fa-js", color: "text-yellow-500", delay: 0.5, left: "25%" },
    { icon: "fab fa-react", color: "text-blue-400", delay: 1, left: "40%" },
    { icon: "fas fa-database", color: "text-green-500", delay: 1.5, left: "55%" },
    { icon: "fab fa-docker", color: "text-blue-600", delay: 2, left: "70%" },
    { icon: "fab fa-git-alt", color: "text-orange-500", delay: 2.5, left: "85%" },
  ];

  const programmingSkills = [
    { name: "Python", percentage: 90 },
    { name: "JavaScript", percentage: 75 },
    { name: "SQL", percentage: 85 },
  ];

  const frameworkSkills = [
    { name: "Django", percentage: 85 },
    { name: "FastAPI", percentage: 80 },
    { name: "React.js", percentage: 70 },
  ];

  const techStack = [
    { icon: "fab fa-python", name: "Python", color: "text-primary" },
    { icon: "fas fa-server", name: "Django", color: "text-green-500" },
    { icon: "fas fa-bolt", name: "FastAPI", color: "text-yellow-500" },
    { icon: "fab fa-react", name: "React", color: "text-blue-400" },
    { icon: "fas fa-database", name: "PostgreSQL", color: "text-purple-500" },
    { icon: "fas fa-database", name: "MySQL", color: "text-orange-500" },
  ];

  return (
    <section
      id="skills"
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
          Skills & Technologies
        </motion.h2>

        {/* Floating Tech Icons */}
        <div className="relative mb-12 h-32 overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            {floatingIcons.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: item.delay }}
                className="floating-icon absolute animate-float"
                style={{ left: item.left, animationDelay: `${item.delay}s` }}
              >
                <i className={`${item.icon} text-3xl ${item.color}`}></i>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Programming Languages */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-card p-6 rounded-lg border border-border card-hover"
          >
            <h3 className="text-lg font-semibold mb-6 text-primary">Programming Languages</h3>
            <div className="space-y-4">
              {programmingSkills.map((skill, index) => (
                <div key={skill.name} className="skill-item">
                  <div className="flex justify-between text-sm mb-2">
                    <span>{skill.name}</span>
                    <span className="text-muted-foreground">{skill.percentage}%</span>
                  </div>
                  <div className="progress-bar h-2 bg-secondary rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      className="progress-fill h-full bg-primary rounded-full"
                      data-progress={skill.percentage}
                      animate={isVisible ? { width: `${skill.percentage}%` } : {}}
                      transition={{ duration: 2, delay: 0.5 + index * 0.2 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Frameworks & Tools */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-card p-6 rounded-lg border border-border card-hover"
          >
            <h3 className="text-lg font-semibold mb-6 text-primary">Frameworks & Tools</h3>
            <div className="space-y-4">
              {frameworkSkills.map((skill, index) => (
                <div key={skill.name} className="skill-item">
                  <div className="flex justify-between text-sm mb-2">
                    <span>{skill.name}</span>
                    <span className="text-muted-foreground">{skill.percentage}%</span>
                  </div>
                  <div className="progress-bar h-2 bg-secondary rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      className="progress-fill h-full bg-accent rounded-full"
                      data-progress={skill.percentage}
                      animate={isVisible ? { width: `${skill.percentage}%` } : {}}
                      transition={{ duration: 2, delay: 0.5 + index * 0.2 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Tech Stack Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4"
        >
          {techStack.map((tech, index) => (
            <motion.div
              key={tech.name}
              whileHover={{ scale: 1.05, y: -5 }}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
              className="bg-card p-4 rounded-lg border border-border text-center card-hover"
              data-testid={`tech-${tech.name.toLowerCase()}`}
            >
              <i className={`${tech.icon} text-2xl ${tech.color} mb-2`}></i>
              <div className="text-xs font-medium">{tech.name}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
