import { Button } from "@/components/ui/button";
import { EnhancedBookingWidget } from "@/components/EnhancedBookingWidget";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-background/85 via-card/80 to-muted/75"></div>
      </div>
      


      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center justify-center min-h-[calc(100vh-6rem)]">
        <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 sm:mb-8 text-foreground leading-tight animate-fade-in">
          <span className="bg-gradient-sunset bg-clip-text text-transparent">Bring Big-League AI</span>
          <br />
          <span className="text-black">to Your Small Business</span>
        </h1>
        
        <p className="font-body text-lg sm:text-xl md:text-2xl text-muted-foreground mb-8 sm:mb-12 max-w-3xl mx-auto leading-relaxed px-4 sm:px-0">
          We help small businesses unlock AI to save hours, cut costs, and stay competitive. No tech team or massive budget required.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center px-4">
          <EnhancedBookingWidget
            trigger={<Button variant="hero" size="xl" className="hover:animate-none rounded-full px-6 sm:px-8 py-3 sm:py-4 min-h-[48px] glow-halo proximity-glow text-sm sm:text-base">Book a free strategy call</Button>}
            title="Book a free strategy call"
            usePreForm={true}
          />
          <Link to="/founder-alignment" className="w-full sm:w-auto">
            <Button variant="heroReverse" size="xl" className="w-full sm:w-auto hover:animate-none rounded-full px-6 sm:px-8 py-3 sm:py-4 min-h-[48px] glow-halo proximity-glow text-sm sm:text-base">
              AI opportunity questionnaire
            </Button>
          </Link>
        </div>
        
        {/* Proof Points */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 pt-12 border-t border-border">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">2-4 weeks</div>
            <p className="text-muted-foreground">First release live</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">70%</div>
            <p className="text-muted-foreground">Continue after first project</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">3-5x</div>
            <p className="text-muted-foreground">Average ROI on first automation</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;