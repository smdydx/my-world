import { motion } from "framer-motion";
import profileImagePath from "@assets/IMG_20250905_194017_983_1758013750433.webp";
import AnimatedBackground from "@/components/animated-background";

export default function HeroSection() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const downloadCV = () => {
    // Create a download link for the CV
    const link = document.createElement('a');
    link.href = "/api/download-cv"; // This would need to be implemented
    link.download = "Samad_Alam_CV.pdf";
    link.click();
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center px-4 pt-16 md:pt-0 overflow-hidden">
      {/* Animated Background */}
      <AnimatedBackground className="opacity-90" />
      
      <div className="container mx-auto text-center relative z-10">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8 relative"
        >
          <motion.img
            whileHover={{ scale: 1.05 }}
            src={profileImagePath}
            alt="Samad Alam Profile"
            className="w-32 h-32 md:w-40 md:h-40 rounded-full mx-auto border-4 border-primary/30 shadow-2xl mb-6"
            data-testid="profile-image"
          />
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full border-2 border-background"
          />
        </motion.div>

        <motion.h1
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 3, delay: 0.5 }}
          className="text-3xl md:text-5xl font-bold mb-4 overflow-hidden"
        >
          <span className="typewriter gradient-text">Samad Alam</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.5 }}
          className="text-lg md:text-xl text-muted-foreground mb-2"
        >
          Python Developer
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.7 }}
          className="text-sm md:text-base text-muted-foreground mb-8 max-w-2xl mx-auto"
        >
          1+ Year Experience | Backend Specialist | Full Stack Developer | MCA (8.96 CGPA)
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={downloadCV}
            className="bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:bg-primary/90 transition-all text-sm"
            data-testid="button-download-cv"
          >
            <i className="fas fa-download mr-2"></i>Download CV
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToContact}
            className="border border-border px-6 py-3 rounded-lg hover:bg-secondary transition-all text-sm"
            data-testid="button-contact"
          >
            <i className="fas fa-envelope mr-2"></i>Get In Touch
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 2.2 }}
          className="mt-12 flex justify-center space-x-6"
        >
          <motion.a
            whileHover={{ scale: 1.2, color: "hsl(217, 91%, 60%)" }}
            href="https://www.linkedin.com/in/samad-alam-7bb71a250"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            data-testid="link-linkedin"
          >
            <i className="fab fa-linkedin text-xl"></i>
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.2, color: "hsl(217, 91%, 60%)" }}
            href="https://github.com/smdydx"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            data-testid="link-github"
          >
            <i className="fab fa-github text-xl"></i>
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.2, color: "hsl(217, 91%, 60%)" }}
            href="https://www.instagram.com/smdy_dx?igsh=MWdmdWp1cDF6d3F4cA=="
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            data-testid="link-instagram"
          >
            <i className="fab fa-instagram text-xl"></i>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
