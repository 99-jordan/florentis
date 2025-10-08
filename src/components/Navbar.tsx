import { Button } from "@/components/ui/button";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState, useCallback } from "react";
import { useSmoothScroll, useMomentumScroll } from "@/hooks/useSmoothScroll";

const Navbar = () => {
  const [isVisible, setIsVisible] = useState(true);
  const { scrollToElement } = useSmoothScroll({ duration: 1400 });
  const location = useLocation();
  const navigate = useNavigate();

  const scrollToSection = (sectionId: string) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => scrollToElement(sectionId), 60);
    } else {
      scrollToElement(sectionId);
    }
  };

  // Use momentum-based scroll detection for navbar visibility
  const handleMomentumScroll = useCallback((direction: 'up' | 'down', velocity: number) => {
    const currentScrollY = window.scrollY;
    
    // More sensitive to momentum - hide/show based on scroll direction and velocity
    if (currentScrollY < 10) {
      setIsVisible(true);
    } else if (direction === 'up' && velocity > 0.1) {
      // Show on upward momentum with sufficient velocity
      setIsVisible(true);
    } else if (direction === 'down' && velocity > 0.2 && currentScrollY > 100) {
      // Hide on downward momentum with higher velocity threshold
      setIsVisible(false);
    }
  }, []);

  useMomentumScroll(handleMomentumScroll);

  return (
    <div 
      className={`fixed left-0 right-0 z-50 transition-all duration-300 ease-in-out ${
        isVisible ? 'top-6 translate-y-0' : '-top-20 -translate-y-full'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="rounded-full bg-card/80 backdrop-blur-xl border border-border shadow-soft flex items-center justify-between px-3 sm:px-4 md:px-6 h-12 sm:h-14">
          <Link 
            to="/" 
            className="flex items-center gap-3 hover:opacity-80 transition-opacity cursor-pointer"
            onClick={(e) => {
              if (location.pathname === "/") {
                e.preventDefault();
                scrollToElement("home");
              }
            }}
          >
            <img src="/florentis ai.png" alt="Florentis AI" className="h-8 w-8 rounded-xl object-contain" />
            <span className="font-semibold">Florentis AI</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm text-foreground/80">
            <button onClick={() => scrollToSection("home")} className="hover:text-foreground transition-smooth">Home</button>
            <button onClick={() => scrollToSection("services")} className="hover:text-foreground transition-smooth">Services</button>
            <button onClick={() => scrollToSection("process")} className="hover:text-foreground transition-smooth">Process</button>
            <button onClick={() => scrollToSection("stories")} className="hover:text-foreground transition-smooth">Stories</button>
            <button onClick={() => scrollToSection("faq")} className="hover:text-foreground transition-smooth">FAQ</button>
            <button onClick={() => scrollToSection("contact")} className="hover:text-foreground transition-smooth">Contact</button>
            <span className="opacity-50">•</span>
            <Link to="/founder-alignment" className="hover:text-foreground transition-smooth">Alignment</Link>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="mint" className="rounded-full px-3 sm:px-4 py-1 h-7 sm:h-8 text-xs sm:text-sm" onClick={() => scrollToSection("contact")}>Contact us</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
