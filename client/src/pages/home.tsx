import { useEffect } from "react";
import DesktopNavigation from "@/components/desktop-navigation";
import MobileNavigation from "@/components/mobile-navigation";
import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import ExperienceSection from "@/components/experience-section";
import SkillsSection from "@/components/skills-section";
import ProjectsSection from "@/components/projects-section";
import ContactSection from "@/components/contact-section";

export default function Home() {
  useEffect(() => {
    // Add smooth scrolling behavior
    document.documentElement.style.scrollBehavior = "smooth";
    
    return () => {
      document.documentElement.style.scrollBehavior = "auto";
    };
  }, []);

  return (
    <>
      <DesktopNavigation />
      <MobileNavigation />
      
      <div className="main-content">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
        
        {/* Footer */}
        <footer className="py-8 px-4 border-t border-border">
          <div className="container mx-auto text-center">
            <p className="text-xs text-muted-foreground">
              © 2024 Samad Alam. All rights reserved. Built with passion and code.
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
