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
    { href: "/", label: "Home", icon: "fas fa-home" },
    { href: "/about", label: "About", icon: "fas fa-user" },
    { href: "/experience", label: "Experience", icon: "fas fa-briefcase" },
    { href: "/skills", label: "Skills", icon: "fas fa-cogs" },
    { href: "/projects", label: "Projects", icon: "fas fa-code" },
    { href: "/contact", label: "Contact", icon: "fas fa-envelope" },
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