import React from "react";
import { motion } from "framer-motion";

const navItems = [
  {
    name: "About",
    href: "/#about",
  },
  {
    name: "Projects",
    href: "/#projects",
  },
  {
    name: "Skills",
    href: "/#skills",
  },
  {
    name: "Contact",
    href: "/#contact",
  },
];

const itemVariants = {
  open: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 300, damping: 14 },
  },
  closed: {
    opacity: 0,
    y: 50,
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 10,
    },
  },
};

export const MobileNavigation = ({ isOpen }) => {
  return (
    <motion.nav
      initial={false}
      animate={isOpen ? "open" : "closed"}
      className="fixed inset-0 z-50 w-full h-screen origin-top text-zinc-700"
    >
      <div className="absolute top-0 right-0 bottom-0 h-screen w-[75%] bg-white shadow-xl pt-24 pl-10">
        {navItems.map((item) => (
          <motion.div
            key={item.href}
            variants={itemVariants}
            whileTap={{ scale: 0.95 }}
          >
            <a
              href={item.href}
              className="flex items-center mb-8 text-lg font-semibold"
            >
              {item.name}
            </a>
          </motion.div>
        ))}
      </div>
      <div className="absolute top-0 left-0 h-screen w-[25%] bg-white/50 backdrop-blur-sm pt-24 pl-10">
        {navItems.map((item) => (
          <motion.div
            key={item.href}
            variants={itemVariants}
            whileTap={{ scale: 0.95 }}
          >
            <a
              href={item.href}
              className="flex items-center mb-8 text-lg font-semibold"
            >
              {item.name}
            </a>
          </motion.div>
        ))}
      </div>
    </motion.nav>
  );
};