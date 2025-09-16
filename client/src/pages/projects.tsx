
import { useState } from "react";
import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import AnimatedBackground from "@/components/animated-background";

export default function Projects() {
  const { elementRef, isVisible } = useScrollAnimation();
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Backend", "Full Stack", "Machine Learning", "API Development"];

  const projects = [
    {
      id: 1,
      title: "OTT Platform Backend",
      category: "Backend",
      description: "High-performance streaming platform backend with microservices architecture, supporting millions of users with real-time content delivery.",
      fullDescription: "Comprehensive OTT platform backend built with Django and FastAPI, featuring user authentication, content management, payment integration, analytics dashboard, and real-time streaming capabilities. Implemented caching strategies, CDN integration, and load balancing for optimal performance.",
      image: "/api/placeholder/600/400",
      technologies: ["Django", "FastAPI", "PostgreSQL", "Redis", "Docker", "AWS", "JWT", "WebSocket"],
      features: [
        "User authentication & authorization",
        "Content management system",
        "Payment gateway integration",
        "Real-time streaming support",
        "Analytics and reporting",
        "CDN integration",
        "Microservices architecture",
        "Load balancing & caching"
      ],
      metrics: {
        "Response Time": "<100ms",
        "Concurrent Users": "10K+",
        "Uptime": "99.9%",
        "API Endpoints": "50+"
      },
      status: "Production",
      duration: "6 months",
      team: "5 developers",
      role: "Lead Backend Developer",
      challenges: [
        "Optimizing database queries for high-traffic scenarios",
        "Implementing efficient caching strategies",
        "Ensuring scalable architecture design",
        "Managing real-time data synchronization"
      ],
      icon: "fas fa-video",
      color: "primary"
    },
    {
      id: 2,
      title: "E-Commerce API Suite",
      category: "API Development",
      description: "Comprehensive RESTful API suite for e-commerce platform with advanced features like inventory management, order processing, and payment integration.",
      fullDescription: "Complete e-commerce backend solution with robust APIs for product catalog, user management, shopping cart, order processing, payment gateway integration, inventory tracking, and customer support system.",
      image: "/api/placeholder/600/400",
      technologies: ["Django REST", "PostgreSQL", "Stripe API", "Celery", "Redis", "Docker"],
      features: [
        "Product catalog management",
        "Shopping cart & wishlist",
        "Order processing system",
        "Payment gateway integration",
        "Inventory management",
        "Customer support system",
        "Analytics dashboard",
        "Multi-vendor support"
      ],
      metrics: {
        "API Endpoints": "80+",
        "Daily Transactions": "5K+",
        "Response Time": "<200ms",
        "Error Rate": "<0.1%"
      },
      status: "Production",
      duration: "4 months",
      team: "3 developers",
      role: "Backend Developer",
      challenges: [
        "Handling complex inventory synchronization",
        "Implementing secure payment processing",
        "Managing high-volume transaction processing",
        "Building scalable product search functionality"
      ],
      icon: "fas fa-shopping-cart",
      color: "green-500"
    },
    {
      id: 3,
      title: "Speech Emotion Recognition System",
      category: "Machine Learning",
      description: "Advanced ML system for emotion classification in speech with 70.17% accuracy using Convolutional Neural Networks and audio processing techniques.",
      fullDescription: "Comprehensive emotion recognition system that analyzes speech patterns to identify emotions like happiness, sadness, anger, fear, and neutral states. Built with TensorFlow and deployed as a web application with real-time processing capabilities.",
      image: "/api/placeholder/600/400",
      technologies: ["Python", "TensorFlow", "Librosa", "Flask", "NumPy", "Pandas", "Scikit-learn"],
      features: [
        "Real-time emotion detection",
        "Multiple emotion categories",
        "Audio preprocessing pipeline",
        "CNN-based classification",
        "Web interface for testing",
        "Batch processing support",
        "Model performance metrics",
        "Export analysis reports"
      ],
      metrics: {
        "Accuracy": "70.17%",
        "Processing Time": "<2 seconds",
        "Supported Formats": "WAV, MP3",
        "Emotion Classes": "5"
      },
      status: "Completed",
      duration: "3 months",
      team: "2 developers",
      role: "ML Engineer",
      challenges: [
        "Handling diverse audio quality inputs",
        "Optimizing model accuracy vs speed",
        "Building robust preprocessing pipeline",
        "Creating intuitive user interface"
      ],
      icon: "fas fa-brain",
      color: "purple-500"
    },
    {
      id: 4,
      title: "Learning Analytics Dashboard",
      category: "Full Stack",
      description: "Comprehensive analytics platform for educational institutions with interactive data visualization and performance tracking capabilities.",
      fullDescription: "Full-stack web application providing detailed analytics for educational institutions, featuring student performance tracking, course analytics, engagement metrics, and predictive insights for improving learning outcomes.",
      image: "/api/placeholder/600/400",
      technologies: ["Flask", "React.js", "Chart.js", "MySQL", "Bootstrap", "D3.js"],
      features: [
        "Student performance analytics",
        "Course engagement tracking",
        "Interactive data visualization",
        "Predictive analytics",
        "Custom report generation",
        "Real-time dashboards",
        "Multi-role access control",
        "Export functionality"
      ],
      metrics: {
        "Active Users": "500+",
        "Data Points": "1M+",
        "Dashboard Load": "<3 seconds",
        "Reports Generated": "1K+"
      },
      status: "Production",
      duration: "5 months",
      team: "4 developers",
      role: "Full Stack Developer",
      challenges: [
        "Handling large datasets efficiently",
        "Creating responsive data visualizations",
        "Implementing real-time data updates",
        "Building intuitive user interfaces"
      ],
      icon: "fas fa-chart-line",
      color: "blue-500"
    },
    {
      id: 5,
      title: "Restaurant Management System",
      category: "Full Stack",
      description: "Complete restaurant management solution with POS system, inventory management, staff scheduling, and customer relationship management.",
      fullDescription: "Comprehensive restaurant management platform featuring point-of-sale system, inventory tracking, menu management, staff scheduling, customer orders, payment processing, and detailed analytics for restaurant operations.",
      image: "/api/placeholder/600/400",
      technologies: ["Django", "React.js", "PostgreSQL", "Stripe", "WebSocket", "Redis"],
      features: [
        "Point of Sale (POS) system",
        "Menu and inventory management",
        "Order tracking and processing",
        "Staff scheduling system",
        "Customer relationship management",
        "Payment processing integration",
        "Sales analytics and reporting",
        "Real-time notifications"
      ],
      metrics: {
        "Orders Processed": "10K+",
        "Response Time": "<500ms",
        "Uptime": "99.8%",
        "Customer Satisfaction": "4.8/5"
      },
      status: "Production",
      duration: "6 months",
      team: "6 developers",
      role: "Lead Developer",
      challenges: [
        "Building real-time order management",
        "Integrating payment processing securely",
        "Creating intuitive POS interface",
        "Managing complex inventory relationships"
      ],
      icon: "fas fa-utensils",
      color: "orange-500"
    },
    {
      id: 6,
      title: "Healthcare API Platform",
      category: "Backend",
      description: "HIPAA-compliant healthcare API platform for patient management, appointment scheduling, and medical record handling with advanced security.",
      fullDescription: "Secure healthcare backend platform providing APIs for patient management, appointment scheduling, electronic health records, billing integration, and telemedicine support. Built with strict security compliance and data protection measures.",
      image: "/api/placeholder/600/400",
      technologies: ["FastAPI", "PostgreSQL", "JWT", "Celery", "Docker", "AWS", "Redis"],
      features: [
        "Patient management system",
        "Appointment scheduling",
        "Electronic health records",
        "Secure document storage",
        "Billing and insurance integration",
        "Telemedicine support",
        "HIPAA compliance features",
        "Audit logging system"
      ],
      metrics: {
        "Patient Records": "50K+",
        "API Calls/Day": "100K+",
        "Security Compliance": "HIPAA",
        "Uptime": "99.99%"
      },
      status: "Production",
      duration: "8 months",
      team: "7 developers",
      role: "Senior Backend Developer",
      challenges: [
        "Implementing HIPAA compliance measures",
        "Managing sensitive patient data securely",
        "Building scalable appointment system",
        "Creating comprehensive audit trails"
      ],
      icon: "fas fa-user-md",
      color: "red-500"
    }
  ];

  const filteredProjects = selectedCategory === "All" 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="min-h-screen relative overflow-hidden" ref={elementRef}>
      <AnimatedBackground className="opacity-90" />
      
      <div className="relative z-10 pt-24 pb-16">
        <div className="container mx-auto max-w-7xl px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-4 gradient-text">Projects Portfolio</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Showcase of my professional projects and technical achievements
            </p>
          </motion.div>

          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full border transition-all ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card text-foreground border-border hover:bg-secondary"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>

          {/* Projects Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid lg:grid-cols-2 gap-8 mb-16"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-card rounded-lg border border-border card-hover overflow-hidden"
              >
                {/* Project Header */}
                <div className={`h-48 bg-gradient-to-br from-${project.color}/20 to-${project.color}/5 flex items-center justify-center relative overflow-hidden`}>
                  <motion.i
                    animate={{ 
                      scale: [1, 1.1, 1],
                      rotateY: [0, 5, 0]
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className={`${project.icon} text-6xl text-${project.color}`}
                  />
                  <div className="absolute top-4 right-4">
                    <span className={`bg-${project.color}/20 text-${project.color} px-3 py-1 rounded-full text-xs font-semibold`}>
                      {project.status}
                    </span>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-bold">{project.title}</h3>
                    <span className="bg-accent/20 text-accent px-2 py-1 rounded text-xs">
                      {project.category}
                    </span>
                  </div>

                  <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                    {project.description}
                  </p>

                  {/* Key Metrics */}
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    {Object.entries(project.metrics).slice(0, 4).map(([key, value]) => (
                      <div key={key} className="bg-background/50 p-2 rounded text-center">
                        <div className={`text-sm font-bold text-${project.color}`}>{value}</div>
                        <div className="text-xs text-muted-foreground">{key}</div>
                      </div>
                    ))}
                  </div>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span key={tech} className={`bg-${project.color}/20 text-${project.color} px-2 py-1 rounded text-xs`}>
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="text-muted-foreground text-xs px-2 py-1">
                        +{project.technologies.length - 4} more
                      </span>
                    )}
                  </div>

                  {/* Project Details */}
                  <div className="flex justify-between items-center text-xs text-muted-foreground mb-4">
                    <span><i className="fas fa-clock mr-1"></i>{project.duration}</span>
                    <span><i className="fas fa-users mr-1"></i>{project.team}</span>
                    <span><i className="fas fa-user mr-1"></i>{project.role}</span>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-3">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedProject(project)}
                      className="flex-1 bg-primary text-primary-foreground py-2 rounded hover:bg-primary/90 transition-colors text-sm"
                    >
                      <i className="fas fa-eye mr-2"></i>View Details
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2 border border-border rounded hover:bg-secondary transition-colors text-sm"
                    >
                      <i className="fab fa-github"></i>
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2 border border-border rounded hover:bg-secondary transition-colors text-sm"
                    >
                      <i className="fas fa-external-link-alt"></i>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Project Stats */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="bg-card p-8 rounded-lg border border-border card-hover"
          >
            <h2 className="text-2xl font-bold mb-8 text-center gradient-text">Project Statistics</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div className="space-y-2">
                <div className="text-3xl font-bold text-primary">6+</div>
                <div className="text-sm text-muted-foreground">Completed Projects</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-accent">50K+</div>
                <div className="text-sm text-muted-foreground">Lines of Code</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-green-500">20+</div>
                <div className="text-sm text-muted-foreground">Technologies Used</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-blue-500">99%</div>
                <div className="text-sm text-muted-foreground">Client Satisfaction</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedProject(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-card max-w-4xl w-full max-h-[90vh] rounded-lg border border-border overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-2xl font-bold">{selectedProject.title}</h2>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <i className="fas fa-times text-xl"></i>
                </button>
              </div>

              <div className="space-y-6">
                <p className="text-muted-foreground">{selectedProject.fullDescription}</p>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold mb-3">Key Features:</h3>
                    <ul className="space-y-2">
                      {selectedProject.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start text-sm">
                          <i className="fas fa-check text-green-500 mt-1 mr-2 text-xs"></i>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-3">Technical Challenges:</h3>
                    <ul className="space-y-2">
                      {selectedProject.challenges.map((challenge, idx) => (
                        <li key={idx} className="flex items-start text-sm">
                          <i className="fas fa-cog text-primary mt-1 mr-2 text-xs"></i>
                          <span>{challenge}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">Technologies Used:</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span key={tech} className={`bg-${selectedProject.color}/20 text-${selectedProject.color} px-3 py-1 rounded-full text-sm`}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">Project Metrics:</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {Object.entries(selectedProject.metrics).map(([key, value]) => (
                      <div key={key} className="bg-background/50 p-3 rounded text-center">
                        <div className={`font-bold text-${selectedProject.color}`}>{value}</div>
                        <div className="text-xs text-muted-foreground">{key}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
