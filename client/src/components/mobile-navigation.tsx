import { motion } from "framer-motion";
import { Link, useLocation } from "wouter";

export default function MobileNavigation() {
  const [location] = useLocation();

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
          <motion.div
            key={item.href}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              href={item.href}
              className={`nav-item flex flex-col items-center py-2 px-3 text-xs ${
                location === item.href ? "text-primary" : "text-muted-foreground"
              }`}
              data-testid={`mobile-nav-${item.label.toLowerCase()}`}
            >
              <i className={`${item.icon} text-lg mb-1`}></i>
              <span>{item.label}</span>
            </Link>
          </motion.div>
        ))}
      </div>
    </motion.nav>
  );
}