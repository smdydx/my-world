import { motion } from "framer-motion";

export default function DesktopNavigation() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="hidden md:block fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border"
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-xl font-bold gradient-text cursor-pointer"
            onClick={() => scrollToSection("hero")}
            data-testid="nav-logo"
          >
            SA
          </motion.div>
          <div className="flex space-x-8 text-sm">
            {[
              { label: "Home", section: "hero" },
              { label: "About", section: "about" },
              { label: "Experience", section: "experience" },
              { label: "Skills", section: "skills" },
              { label: "Projects", section: "projects" },
              { label: "Contact", section: "contact" },
            ].map((item) => (
              <motion.button
                key={item.section}
                whileHover={{ scale: 1.05, color: "hsl(217, 91%, 60%)" }}
                onClick={() => scrollToSection(item.section)}
                className="hover:text-primary transition-colors"
                data-testid={`nav-${item.section}`}
              >
                {item.label}
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
