
import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import AnimatedBackground from "@/components/animated-background";

export default function Experience() {
  const { elementRef, isVisible } = useScrollAnimation();

  const experiences = [
    {
      id: 1,
      title: "SDE-I, Python & Django Developer",
      company: "Ramaera Legal InfoTech Pvt.Ltd",
      location: "New Delhi, India",
      duration: "Aug 2024 - Present",
      type: "Full Time",
      description: "Leading backend development for OTT platform with focus on performance optimization and scalable architecture.",
      responsibilities: [
        "Designed and implemented backend workflows for OTT platform achieving <100ms response time",
        "Developed RESTful APIs with JWT authentication and secure user management",
        "Optimized database queries resulting in 40% performance improvement",
        "Implemented caching strategies using Redis for high-traffic applications",
        "Collaborated with frontend teams to deliver seamless user experiences",
        "Mentored junior developers on best practices and code reviews"
      ],
      technologies: ["Django", "FastAPI", "PostgreSQL", "Redis", "JWT", "Docker"],
      achievements: [
        "Reduced API response time by 60%",
        "Implemented security measures preventing 99.9% of attacks",
        "Led successful deployment of 3 major features"
      ],
      icon: "fas fa-briefcase",
      color: "primary"
    },
    {
      id: 2,
      title: "Java Full Stack Intern",
      company: "Pentagon Space",
      location: "Bengaluru, India",
      duration: "Jan 2024 - July 2024",
      type: "Internship Training",
      description: "Comprehensive Java Full Stack development training program focused on enterprise application development.",
      responsibilities: [
        "Developed full stack web applications using Java Spring Boot",
        "Built responsive frontend interfaces with HTML, CSS, and JavaScript",
        "Implemented database operations with MySQL and JPA",
        "Created RESTful APIs and integrated with frontend applications",
        "Participated in agile development processes and code reviews"
      ],
      technologies: ["Java", "Spring Boot", "MySQL", "HTML/CSS", "JavaScript", "Git"],
      achievements: [
        "Successfully completed full stack training program",
        "Built 3 complete web applications during training",
        "Gained expertise in enterprise Java development"
      ],
      icon: "fas fa-code",
      color: "accent"
    }
  ];

  const education = [
    {
      degree: "Master of Computer Application (MCA)",
      institution: "B.P. Poddar Institute of Management & Technology, Kolkata",
      duration: "2021 - 2023",
      cgpa: "8.96 CGPA",
      specialization: "Software Development",
      description: "Focused on advanced programming concepts, software engineering, and modern development practices.",
      subjects: [
        "Advanced Programming in Python",
        "Database Management Systems",
        "Software Engineering",
        "Web Technologies",
        "Data Structures & Algorithms",
        "System Design & Architecture"
      ],
      icon: "fas fa-graduation-cap",
      color: "green-500"
    },
    {
      degree: "Bachelor of Science in Information Technology (BSc IT)",
      institution: "University of Calcutta",
      duration: "2018 - 2021",
      cgpa: "8.2 CGPA",
      specialization: "Information Technology",
      description: "Built strong foundation in information technology fundamentals and programming concepts.",
      subjects: [
        "Programming in C/C++",
        "Object-Oriented Programming with Java",
        "Database Management Systems",
        "Computer Networks",
        "Web Technologies",
        "Software Engineering"
      ],
      icon: "fas fa-book",
      color: "blue-500"
    }
  ];

  const certifications = [
    {
      name: "AWS Certified Developer",
      issuer: "Amazon Web Services",
      date: "2024",
      icon: "fab fa-aws",
      color: "orange-500"
    },
    {
      name: "Django Advanced Certification",
      issuer: "Django Software Foundation",
      date: "2023",
      icon: "fas fa-certificate",
      color: "green-500"
    },
    {
      name: "Python Professional Certificate",
      issuer: "Python Institute",
      date: "2023",
      icon: "fab fa-python",
      color: "blue-500"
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
            <h1 className="text-4xl md:text-6xl font-bold mb-4 gradient-text">Experience</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              My professional journey and educational background in software development
            </p>
          </motion.div>

          {/* Work Experience */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-20"
          >
            <h2 className="text-3xl font-bold mb-12 text-center gradient-text">Professional Experience</h2>
            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.2 }}
                  className="bg-card p-8 rounded-lg border border-border card-hover"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                    <div className="flex items-start space-x-4 mb-4 lg:mb-0">
                      <div className={`p-3 rounded-lg bg-${exp.color}/20`}>
                        <i className={`${exp.icon} text-2xl text-${exp.color}`}></i>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-1">{exp.title}</h3>
                        <p className="text-lg text-accent font-semibold">{exp.company}</p>
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mt-2">
                          <span><i className="fas fa-map-marker-alt mr-1"></i>{exp.location}</span>
                          <span><i className="fas fa-briefcase mr-1"></i>{exp.type}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`bg-${exp.color}/20 text-${exp.color} px-3 py-1 rounded-full text-sm font-semibold`}>
                        {exp.duration}
                      </span>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-6">{exp.description}</p>

                  <div className="grid lg:grid-cols-2 gap-8 mb-6">
                    <div>
                      <h4 className="font-semibold mb-3">Key Responsibilities:</h4>
                      <ul className="space-y-2">
                        {exp.responsibilities.map((resp, idx) => (
                          <li key={idx} className="flex items-start text-sm">
                            <i className="fas fa-check text-primary mt-1 mr-2 text-xs"></i>
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-3">Key Achievements:</h4>
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, idx) => (
                          <li key={idx} className="flex items-start text-sm">
                            <i className="fas fa-trophy text-yellow-500 mt-1 mr-2 text-xs"></i>
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Technologies Used:</h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, idx) => (
                        <span key={idx} className={`bg-${exp.color}/20 text-${exp.color} px-3 py-1 rounded-full text-xs`}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mb-20"
          >
            <h2 className="text-3xl font-bold mb-12 text-center gradient-text">Education</h2>
            <div className="grid lg:grid-cols-2 gap-8">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="bg-card p-8 rounded-lg border border-border card-hover"
                >
                  <div className="flex items-start space-x-4 mb-6">
                    <div className={`p-3 rounded-lg bg-${edu.color}/20`}>
                      <i className={`${edu.icon} text-2xl text-${edu.color}`}></i>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold mb-1">{edu.degree}</h3>
                      <p className="text-accent font-semibold mb-2">{edu.institution}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">{edu.duration}</span>
                        <span className={`bg-${edu.color}/20 text-${edu.color} px-3 py-1 rounded-full text-sm font-semibold`}>
                          {edu.cgpa}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-6">{edu.description}</p>

                  <div>
                    <h4 className="font-semibold mb-3">Key Subjects:</h4>
                    <div className="grid grid-cols-1 gap-2">
                      {edu.subjects.map((subject, idx) => (
                        <div key={idx} className="flex items-center text-sm">
                          <i className="fas fa-book text-primary mr-2 text-xs"></i>
                          <span>{subject}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
          >
            <h2 className="text-3xl font-bold mb-12 text-center gradient-text">Certifications</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05, y: -5 }}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 1.2 + index * 0.1 }}
                  className="bg-card p-6 rounded-lg border border-border card-hover text-center"
                >
                  <div className={`text-4xl ${cert.color} mb-4`}>
                    <i className={cert.icon}></i>
                  </div>
                  <h3 className="font-semibold mb-2">{cert.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{cert.issuer}</p>
                  <span className={`bg-${cert.color}/20 text-${cert.color} px-2 py-1 rounded-full text-xs`}>
                    {cert.date}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
