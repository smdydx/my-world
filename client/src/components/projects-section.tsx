import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

export default function ProjectsSection() {
  const { elementRef, isVisible } = useScrollAnimation();
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0);

  const projects = [
    {
      title: "OTT Platform Backend",
      description: "High-performance backend for streaming platform with JWT auth and optimized APIs.",
      icon: "fas fa-video",
      gradient: "from-primary/20 to-accent/20",
      iconColor: "text-primary",
      technologies: ["Django", "FastAPI", "PostgreSQL"],
      techColors: ["bg-primary/20 text-primary", "bg-accent/20 text-accent", "bg-green-500/20 text-green-500"],
    },
    {
      title: "Speech Emotion Recognition",
      description: "ML system for emotion classification in speech with 70.17% accuracy using CNN.",
      icon: "fas fa-brain",
      gradient: "from-accent/20 to-primary/20",
      iconColor: "text-accent",
      technologies: ["Python", "TensorFlow", "Flask"],
      techColors: ["bg-primary/20 text-primary", "bg-accent/20 text-accent", "bg-yellow-500/20 text-yellow-500"],
    },
    {
      title: "Learning Analytics Tool",
      description: "Analytics dashboard for educational insights with interactive data visualization.",
      icon: "fas fa-chart-line",
      gradient: "from-green-500/20 to-blue-500/20",
      iconColor: "text-green-500",
      technologies: ["Flask", "Chart.js", "MySQL"],
      techColors: ["bg-primary/20 text-primary", "bg-green-500/20 text-green-500", "bg-blue-500/20 text-blue-500"],
    },
  ];

  const nextProject = () => {
    setCurrentProjectIndex((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setCurrentProjectIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  return (
    <section
      id="projects"
      ref={elementRef}
      className={`py-20 px-4 section-fade ${isVisible ? "visible" : ""}`}
    >
      <div className="container mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-2xl md:text-3xl font-bold text-center mb-12 gradient-text"
        >
          Featured Projects
        </motion.h2>

        <div className="project-cards-container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="wait">
              {projects.map((project, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="project-card bg-card rounded-lg border border-border overflow-hidden card-hover"
                  data-testid={`project-${project.title.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <div className={`h-40 bg-gradient-to-br ${project.gradient} flex items-center justify-center`}>
                    <motion.i
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className={`${project.icon} text-4xl ${project.iconColor}`}
                    ></motion.i>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold mb-2">{project.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-1 mb-4">
                      {project.technologies.map((tech, techIndex) => (
                        <span key={tech} className={`${project.techColors[techIndex]} px-2 py-1 rounded text-xs`}>
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex space-x-3">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="text-primary hover:text-primary/80 text-sm"
                        data-testid={`button-demo-${project.title.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        <i className="fas fa-external-link-alt mr-1"></i>Live Demo
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="text-muted-foreground hover:text-foreground text-sm"
                        data-testid={`button-code-${project.title.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        <i className="fab fa-github mr-1"></i>Code
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Card Swap Controls */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex justify-center mt-8 space-x-4"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={prevProject}
            className="bg-secondary text-foreground px-4 py-2 rounded-lg hover:bg-muted transition-colors"
            data-testid="button-prev-project"
          >
            <i className="fas fa-chevron-left mr-2"></i>Previous
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={nextProject}
            className="bg-secondary text-foreground px-4 py-2 rounded-lg hover:bg-muted transition-colors"
            data-testid="button-next-project"
          >
            Next<i className="fas fa-chevron-right ml-2"></i>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
