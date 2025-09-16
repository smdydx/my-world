
import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import AnimatedBackground from "@/components/animated-background";
import profileImagePath from "@assets/IMG_20250905_194017_983_1758013750433.webp";

export default function About() {
  const { elementRef, isVisible } = useScrollAnimation();

  const achievements = [
    {
      icon: "fas fa-trophy",
      title: "Award Winner",
      description: "Recognized for excellence in backend development and system optimization",
      color: "text-yellow-500"
    },
    {
      icon: "fas fa-code",
      title: "Full Stack Expert",
      description: "Proficient in both frontend and backend technologies with modern frameworks",
      color: "text-blue-500"
    },
    {
      icon: "fas fa-users",
      title: "Team Player",
      description: "Collaborated with cross-functional teams to deliver high-quality solutions",
      color: "text-green-500"
    },
    {
      icon: "fas fa-lightbulb",
      title: "Problem Solver",
      description: "Innovative approach to solving complex technical challenges",
      color: "text-purple-500"
    }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      <AnimatedBackground className="opacity-90" />
      
      <div className="relative z-10 pt-24 pb-16">
        <div className="container mx-auto max-w-6xl px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-4 gradient-text">About Me</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Passionate Python Developer dedicated to creating scalable solutions and innovative web applications
            </p>
          </motion.div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            {/* Profile Image & Quick Stats */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center lg:text-left"
            >
              <div className="relative mb-8">
                <motion.img
                  whileHover={{ scale: 1.05 }}
                  src={profileImagePath}
                  alt="Samad Alam"
                  className="w-64 h-64 rounded-full mx-auto lg:mx-0 border-4 border-primary/30 shadow-2xl"
                />
                <div className="absolute -bottom-4 -right-4 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold">
                  SDE-I
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-card p-6 rounded-lg border border-border card-hover text-center"
                >
                  <div className="text-primary font-bold text-3xl mb-2">1+</div>
                  <div className="text-sm text-muted-foreground">Years Experience</div>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-card p-6 rounded-lg border border-border card-hover text-center"
                >
                  <div className="text-accent font-bold text-3xl mb-2">50+</div>
                  <div className="text-sm text-muted-foreground">Projects Completed</div>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-card p-6 rounded-lg border border-border card-hover text-center"
                >
                  <div className="text-green-500 font-bold text-3xl mb-2">8.96</div>
                  <div className="text-sm text-muted-foreground">Master's In Computer Application</div>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-card p-6 rounded-lg border border-border card-hover text-center"
                >
                  <div className="text-yellow-500 font-bold text-3xl mb-2">24/7</div>
                  <div className="text-sm text-muted-foreground">Learning Mode</div>
                </motion.div>
              </div>
            </motion.div>

            {/* About Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-y-6"
            >
              <div className="bg-card p-8 rounded-lg border border-border card-hover">
                <h2 className="text-2xl font-bold mb-6 text-primary">My Journey</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p className="leading-relaxed">
                    I'm Samad Alam, a passionate Python Developer with over a year of hands-on experience 
                    in building robust, scalable backend systems. Currently serving as SDE-I at Ramaera Legal InfoTech, 
                    I specialize in Django, FastAPI, and modern web technologies.
                  </p>
                  <p className="leading-relaxed">
                    My expertise lies in developing high-performance APIs, optimizing database operations, 
                    and implementing secure authentication systems. I've successfully delivered OTT platform 
                    backends with response times under 100ms and built complex data analytics tools.
                  </p>
                  <p className="leading-relaxed">
                    With a Master's degree in Computer Applications and a continuous learning mindset, 
                    I stay updated with the latest technologies and best practices in software development.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm">Python Expert</span>
                  <span className="bg-accent/20 text-accent px-3 py-1 rounded-full text-sm">Django Specialist</span>
                  <span className="bg-green-500/20 text-green-500 px-3 py-1 rounded-full text-sm">API Architect</span>
                  <span className="bg-blue-500/20 text-blue-500 px-3 py-1 rounded-full text-sm">Problem Solver</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold text-center mb-12 gradient-text">Key Achievements</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05, y: -5 }}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
                  className="bg-card p-6 rounded-lg border border-border card-hover text-center"
                >
                  <div className={`text-4xl ${achievement.color} mb-4`}>
                    <i className={achievement.icon}></i>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{achievement.title}</h3>
                  <p className="text-sm text-muted-foreground">{achievement.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Personal Info */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="bg-card p-8 rounded-lg border border-border card-hover"
          >
            <h2 className="text-2xl font-bold mb-8 text-center gradient-text">Personal Information</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <i className="fas fa-user text-primary w-6"></i>
                  <div>
                    <div className="font-semibold">Full Name</div>
                    <div className="text-muted-foreground">Samad Alam</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <i className="fas fa-birthday-cake text-primary w-6"></i>
                  <div>
                    <div className="font-semibold">Age</div>
                    <div className="text-muted-foreground">24 Years</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <i className="fas fa-map-marker-alt text-primary w-6"></i>
                  <div>
                    <div className="font-semibold">Location</div>
                    <div className="text-muted-foreground">New Delhi, India</div>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <i className="fas fa-graduation-cap text-primary w-6"></i>
                  <div>
                    <div className="font-semibold">Education</div>
                    <div className="text-muted-foreground">Master's In Computer Application</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <i className="fas fa-language text-primary w-6"></i>
                  <div>
                    <div className="font-semibold">Languages</div>
                    <div className="text-muted-foreground">English, Hindi, Urdu</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <i className="fas fa-heart text-primary w-6"></i>
                  <div>
                    <div className="font-semibold">Interests</div>
                    <div className="text-muted-foreground">Coding, Reading, Technology</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
