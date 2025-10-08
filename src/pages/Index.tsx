import Navbar from "@/components/Navbar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Benefits from "@/components/Benefits";
import Services from "@/components/Services";
import Process from "@/components/Process";
import CaseSnapshots from "@/components/CaseSnapshots";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import WhoIHelp from "@/components/WhoIHelp";
import WhyChooseMe from "@/components/WhyChooseMe";

import { useState, useEffect } from "react";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

const sections = [
  { id: "home", emoji: "🏠", label: "Home" },
  { id: "services", emoji: "🤖", label: "AI Services" },
  { id: "process", emoji: "⚡", label: "Process & Stories" },
  { id: "faq", emoji: "💡", label: "FAQ & Why Us" },
  { id: "contact", emoji: "📞", label: "Get Started" }
];

const Index = () => {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollPosition = window.scrollY + 150; // Account for navbar height
          
          // Start from the last section and work backwards
          // This ensures we highlight the current section, not the next one
          for (let i = sections.length - 1; i >= 0; i--) {
            const section = document.getElementById(sections[i].id);
            if (section) {
              const sectionTop = section.offsetTop;
              
              // If we've scrolled past this section's start, it's the active one
              if (scrollPosition >= sectionTop) {
                setActiveSection(sections[i].id);
                break;
              }
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Set initial active section
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const { scrollToElement } = useSmoothScroll({ duration: 1400 });

  const scrollToSection = (sectionId: string) => {
    // Map consolidated sections to actual page sections
    const sectionMap: { [key: string]: string } = {
      "home": "home",
      "services": "services", 
      "process": "process",
      "faq": "faq",
      "contact": "contact"
    };
    
    const targetSection = sectionMap[sectionId] || sectionId;
    scrollToElement(targetSection);
  };

  return (
    <main className="min-h-screen bg-background smooth-scroll-container">
      <Navbar />
      
      {/* Floating scroll indicator - Hidden on mobile */}
      <div className="hidden lg:block fixed right-6 top-1/2 -translate-y-1/2 z-40 space-y-3">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => scrollToSection(section.id)}
            className={`
              flex items-center justify-center w-12 h-12 rounded-full 
              transition-all duration-300 hover:scale-110 group
              ${activeSection === section.id 
                ? 'bg-primary/20 border-2 border-primary shadow-glow' 
                : 'bg-card/80 backdrop-blur-sm border border-border hover:bg-primary/10'
              }
            `}
            title={section.label}
          >
            <span className="text-xl">{section.emoji}</span>
            
            {/* Tooltip */}
            <div className="absolute right-full mr-3 px-3 py-1 bg-foreground text-background text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
              {section.label}
            </div>
          </button>
        ))}
      </div>

      <div id="home"><Hero /></div>
      <div id="intro"><Intro /></div>
      <div id="benefits"><Benefits /></div>
      <div id="services"><Services /></div>
      <div id="process"><Process /></div>
      <div id="stories"><CaseSnapshots /></div>
      <div id="who"><WhoIHelp /></div>
      <div id="why"><WhyChooseMe /></div>
      <div id="faq"><FAQ /></div>
      <div id="contact"><Contact /></div>
    </main>
  );
};

export default Index;
