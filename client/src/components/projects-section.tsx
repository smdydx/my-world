import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import AnimatedBackground from "@/components/animated-background";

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
      pattern: "M10,10 L40,10 L40,30 L10,30 Z M15,15 L35,15 M15,20 L30,20 M15,25 L25,25",
      accentColor: "hsl(217, 91%, 60%)",
    },
    {
      title: "Speech Emotion Recognition",
      description: "ML system for emotion classification in speech with 70.17% accuracy using CNN.",
      icon: "fas fa-brain",
      gradient: "from-accent/20 to-primary/20",
      iconColor: "text-accent",
      technologies: ["Python", "TensorFlow", "Flask"],
      techColors: ["bg-primary/20 text-primary", "bg-accent/20 text-accent", "bg-yellow-500/20 text-yellow-500"],
      pattern: "M15,15 Q25,5 35,15 Q25,25 15,15 M20,12 L20,18 M25,12 L25,18 M30,12 L30,18",
      accentColor: "hsl(262, 83%, 65%)",
    },
    {
      title: "Learning Analytics Tool",
      description: "Analytics dashboard for educational insights with interactive data visualization.",
      icon: "fas fa-chart-line",
      gradient: "from-green-500/20 to-blue-500/20",
      iconColor: "text-green-500",
      technologies: ["Flask", "Chart.js", "MySQL"],
      techColors: ["bg-primary/20 text-primary", "bg-green-500/20 text-green-500", "bg-blue-500/20 text-blue-500"],
      pattern: "M10,30 L15,25 L20,28 L25,20 L30,22 L35,15 L40,18 M10,35 L40,35 M15,35 L15,30 M25,35 L25,20 M35,35 L35,15",
      accentColor: "hsl(142, 76%, 36%)",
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
      className={`relative py-20 px-4 section-fade ${isVisible ? "visible" : ""} overflow-hidden`}
    >
      {/* Animated Background */}
      <AnimatedBackground className="opacity-70" />
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-2xl md:text-3xl font-bold text-center mb-12 gradient-text"
        >
          Featured Projects
        </motion.h2>

        <div className="project-cards-container relative">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="project-card group bg-card/95 backdrop-blur-sm rounded-lg border border-border/50 overflow-hidden card-hover relative shadow-lg hover:shadow-xl hover:shadow-primary/20 transition-all duration-300"
                data-testid={`project-${project.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <div className={`h-40 bg-gradient-to-br ${project.gradient} flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-300`}>
                  {/* SVG Pattern Background */}
                  <svg className="absolute inset-0 w-full h-full opacity-20">
                    <defs>
                      <linearGradient id={`pattern-gradient-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor={project.accentColor} stopOpacity="0.3" />
                        <stop offset="100%" stopColor={project.accentColor} stopOpacity="0.1" />
                      </linearGradient>
                    </defs>
                    <motion.path
                      d={project.pattern}
                      fill="none"
                      stroke={`url(#pattern-gradient-${index})`}
                      strokeWidth="1"
                      animate={{
                        pathLength: [0, 1, 0],
                        opacity: [0.3, 0.8, 0.3],
                      }}
                      transition={{
                        duration: 3 + index,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  </svg>
                  
                  {/* Animated Icon */}
                  <motion.i
                    animate={{ 
                      scale: [1, 1.1, 1],
                      rotateY: [0, 5, 0]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className={`${project.icon} text-4xl ${project.iconColor} relative z-10 drop-shadow-lg`}
                  ></motion.i>
                  
                  {/* Floating Particles */}
                  {Array.from({ length: 3 }).map((_, particleIndex) => (
                    <motion.div
                      key={`particle-${index}-${particleIndex}`}
                      className="absolute w-1 h-1 bg-current rounded-full opacity-60"
                      style={{
                        left: `${20 + particleIndex * 30}%`,
                        top: `${30 + particleIndex * 20}%`,
                        color: project.accentColor,
                      }}
                      animate={{
                        y: [-5, -15, -5],
                        opacity: [0.3, 0.8, 0.3],
                      }}
                      transition={{
                        duration: 2 + particleIndex * 0.5,
                        repeat: Infinity,
                        delay: particleIndex * 0.3,
                      }}
                    />
                  ))}
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                  
                  {/* Corner Accent */}
                  <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-current opacity-40" style={{ borderColor: project.accentColor }}></div>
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
