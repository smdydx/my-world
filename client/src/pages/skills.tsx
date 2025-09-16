import { motion } from "framer-motion";
import { useProgressBarAnimation } from "@/hooks/use-scroll-animation";
import AnimatedBackground from "@/components/animated-background";

export default function Skills() {
  const { elementRef, isVisible } = useProgressBarAnimation();

  const skillCategories = [
    {
      title: "Programming Languages",
      icon: "fas fa-code",
      color: "primary",
      skills: [
        { name: "Python", percentage: 95, icon: "fab fa-python", experience: "3+ Years" },
        { name: "JavaScript", percentage: 85, icon: "fab fa-js", experience: "2+ Years" },
        { name: "TypeScript", percentage: 80, icon: "fab fa-js-square", experience: "1.5+ Years" },
        { name: "SQL", percentage: 90, icon: "fas fa-database", experience: "2+ Years" },
        { name: "HTML/CSS", percentage: 85, icon: "fab fa-html5", experience: "3+ Years" }
      ]
    },
    {
      title: "Backend Frameworks",
      icon: "fas fa-server",
      color: "accent",
      skills: [
        { name: "Django", percentage: 90, icon: "fas fa-cogs", experience: "2+ Years" },
        { name: "FastAPI", percentage: 85, icon: "fas fa-bolt", experience: "1+ Year" },
        { name: "Flask", percentage: 80, icon: "fas fa-flask", experience: "1.5+ Years" },
        { name: "Express.js", percentage: 75, icon: "fab fa-node-js", experience: "1+ Year" },
        { name: "Django REST", percentage: 88, icon: "fas fa-link", experience: "2+ Years" }
      ]
    },
    {
      title: "Frontend Technologies",
      icon: "fas fa-paint-brush",
      color: "green-500",
      skills: [
        { name: "React.js", percentage: 80, icon: "fab fa-react", experience: "1+ Year" },
        { name: "Next.js", percentage: 75, icon: "fas fa-forward", experience: "1+ Year" },
        { name: "Tailwind CSS", percentage: 85, icon: "fas fa-palette", experience: "1+ Year" },
        { name: "Bootstrap", percentage: 80, icon: "fab fa-bootstrap", experience: "2+ Years" },
        { name: "jQuery", percentage: 70, icon: "fas fa-j", experience: "1+ Year" }
      ]
    },
    {
      title: "Databases",
      icon: "fas fa-database",
      color: "blue-500",
      skills: [
        { name: "PostgreSQL", percentage: 90, icon: "fas fa-elephant", experience: "2+ Years" },
        { name: "MySQL", percentage: 85, icon: "fas fa-database", experience: "2+ Years" },
        { name: "MongoDB", percentage: 80, icon: "fas fa-leaf", experience: "1+ Year" },
        { name: "Redis", percentage: 75, icon: "fas fa-memory", experience: "1+ Year" },
        { name: "SQLite", percentage: 85, icon: "fas fa-cube", experience: "2+ Years" }
      ]
    },
    {
      title: "DevOps & Tools",
      icon: "fas fa-tools",
      color: "purple-500",
      skills: [
        { name: "Git/GitHub", percentage: 90, icon: "fab fa-github", experience: "3+ Years" },
        { name: "Docker", percentage: 80, icon: "fab fa-docker", experience: "1+ Year" },
        { name: "AWS", percentage: 75, icon: "fab fa-aws", experience: "1+ Year" },
        { name: "Linux", percentage: 85, icon: "fab fa-linux", experience: "2+ Years" },
        { name: "Nginx", percentage: 70, icon: "fas fa-server", experience: "1+ Year" }
      ]
    },
    {
      title: "Additional Skills",
      icon: "fas fa-plus-circle",
      color: "yellow-500",
      skills: [
        { name: "API Development", percentage: 92, icon: "fas fa-plug", experience: "2+ Years" },
        { name: "Authentication", percentage: 88, icon: "fas fa-lock", experience: "2+ Years" },
        { name: "Testing", percentage: 80, icon: "fas fa-vial", experience: "1+ Year" },
        { name: "Performance Optimization", percentage: 85, icon: "fas fa-tachometer-alt", experience: "1+ Year" },
        { name: "System Design", percentage: 78, icon: "fas fa-sitemap", experience: "1+ Year" }
      ]
    }
  ];

  const tools = [
    { name: "VS Code", icon: "fas fa-code", color: "text-blue-500" },
    { name: "PyCharm", icon: "fas fa-snake", color: "text-green-500" },
    { name: "Postman", icon: "fas fa-paper-plane", color: "text-orange-500" },
    { name: "Figma", icon: "fas fa-pen-nib", color: "text-purple-500" },
    { name: "Slack", icon: "fab fa-slack", color: "text-purple-600" },
    { name: "Jira", icon: "fab fa-jira", color: "text-blue-600" },
    { name: "Notion", icon: "fas fa-sticky-note", color: "text-gray-500" },
    { name: "Terminal", icon: "fas fa-terminal", color: "text-green-400" }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden" ref={elementRef}>
      <AnimatedBackground className="opacity-90" />

      <div className="relative z-10 pt-20 md:pt-24 pb-20 main-content">
        <div className="container mx-auto max-w-7xl px-4 md:px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8 md:mb-16"
          >
            <h1 className="text-2xl md:text-4xl lg:text-6xl font-bold mb-4 gradient-text">Technical Skills</h1>
            <p className="text-sm md:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
              Comprehensive overview of my technical expertise and proficiency levels
            </p>
          </motion.div>

          {/* Skills Categories */}
          <div className="space-y-12 mb-20">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                className="bg-card p-8 rounded-lg border border-border card-hover"
              >
                <div className="flex items-center mb-6 md:mb-8">
                  <div className={`p-2 md:p-3 rounded-lg bg-${category.color}/20 mr-3 md:mr-4`}>
                    <i className={`${category.icon} text-lg md:text-2xl text-${category.color}`}></i>
                  </div>
                  <h2 className="text-lg md:text-2xl font-bold gradient-text">{category.title}</h2>
                </div>

                <div className="grid md:grid-cols-2 gap-4 md:gap-6">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isVisible ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.4, delay: categoryIndex * 0.1 + skillIndex * 0.05 }}
                      className="bg-background/50 p-3 md:p-6 rounded-lg border border-border/50"
                    >
                      <div className="flex items-center justify-between mb-2 md:mb-3">
                        <div className="flex items-center space-x-2 md:space-x-3">
                          <i className={`${skill.icon} text-sm md:text-lg ${category.color === 'primary' ? 'text-primary' : `text-${category.color}`}`}></i>
                          <span className="font-semibold text-sm md:text-base">{skill.name}</span>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-sm md:text-base">{skill.percentage}%</div>
                          <div className="text-xs text-muted-foreground hidden md:block">{skill.experience}</div>
                        </div>
                      </div>

                      <div className="progress-bar h-2 md:h-3 bg-secondary rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={isVisible ? { width: `${skill.percentage}%` } : {}}
                          transition={{ duration: 1.5, delay: categoryIndex * 0.2 + skillIndex * 0.1 }}
                          className={`progress-fill h-full ${
                            category.color === 'primary'
                              ? 'bg-primary'
                              : `bg-${category.color}`
                          } rounded-full relative`}
                        >
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/20 rounded-full"></div>
                        </motion.div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Development Tools */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mb-16"
          >
            <h2 className="text-xl md:text-3xl font-bold mb-8 md:mb-12 text-center gradient-text">Development Tools</h2>
            <div className="grid grid-cols-4 md:grid-cols-4 lg:grid-cols-8 gap-3 md:gap-6">
              {tools.map((tool, index) => (
                <motion.div
                  key={tool.name}
                  whileHover={{ scale: 1.1, y: -5 }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 1 + index * 0.05 }}
                  className="bg-card p-3 md:p-6 rounded-lg border border-border card-hover text-center group"
                >
                  <div className={`text-xl md:text-3xl ${tool.color} mb-2 md:mb-3 group-hover:scale-110 transition-transform`}>
                    <i className={tool.icon}></i>
                  </div>
                  <div className="text-xs md:text-sm font-medium">{tool.name}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Skills Summary */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="bg-card p-8 rounded-lg border border-border card-hover"
          >
            <h2 className="text-lg md:text-2xl font-bold mb-6 md:mb-8 text-center gradient-text">Skills Overview</h2>
            <div className="grid md:grid-cols-3 gap-6 md:gap-8 text-center">
              <div className="space-y-3 md:space-y-4">
                <div className="text-2xl md:text-4xl text-primary">
                  <i className="fas fa-trophy"></i>
                </div>
                <h3 className="text-base md:text-xl font-semibold">Expert Level</h3>
                <p className="text-sm md:text-base text-muted-foreground">Python, Django, PostgreSQL, API Development</p>
              </div>
              <div className="space-y-3 md:space-y-4">
                <div className="text-2xl md:text-4xl text-accent">
                  <i className="fas fa-star"></i>
                </div>
                <h3 className="text-base md:text-xl font-semibold">Advanced Level</h3>
                <p className="text-sm md:text-base text-muted-foreground">FastAPI, React.js, JavaScript, System Design</p>
              </div>
              <div className="space-y-3 md:space-y-4">
                <div className="text-2xl md:text-4xl text-green-500">
                  <i className="fas fa-seedling"></i>
                </div>
                <h3 className="text-base md:text-xl font-semibold">Learning</h3>
                <p className="text-sm md:text-base text-muted-foreground">Machine Learning, Kubernetes, Microservices</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}