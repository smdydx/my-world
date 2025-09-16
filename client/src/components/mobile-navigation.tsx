import { useState } from "react";
import { motion } from "framer-motion";

export default function MobileNavigation() {
  const [activeSection, setActiveSection] = useState("hero");

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(sectionId);
    }
  };

  const navItems = [
    { label: "Home", section: "hero", icon: "fas fa-home" },
    { label: "About", section: "about", icon: "fas fa-user" },
    { label: "Work", section: "experience", icon: "fas fa-briefcase" },
    { label: "Skills", section: "skills", icon: "fas fa-code" },
    { label: "Contact", section: "contact", icon: "fas fa-envelope" },
  ];

  return (
    <motion.nav
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="mobile-nav md:hidden"
    >
      <div className="flex justify-around items-center py-2 px-4">
        {navItems.map((item) => (
          <motion.button
            key={item.section}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToSection(item.section)}
            className={`nav-item flex flex-col items-center py-2 px-3 text-xs ${
              activeSection === item.section ? "text-primary" : "text-muted-foreground"
            }`}
            data-testid={`mobile-nav-${item.section}`}
          >
            <i className={`${item.icon} text-lg mb-1`}></i>
            <span>{item.label}</span>
          </motion.button>
        ))}
      </div>
    </motion.nav>
  );
}
