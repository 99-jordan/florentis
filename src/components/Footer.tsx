import { Button } from "@/components/ui/button";
import { BookingWidget } from "@/components/BookingWidget";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="py-16 px-6 bg-foreground text-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
            Next Step: Let’s Talk AI for Your Business
          </h2>
          <p className="font-body text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Take a small step now — schedule a free consultation and leave with practical, actionable ideas.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <BookingWidget
              trigger={<Button variant="hero" size="xl">Book strategy call</Button>}
              title="Book an Introduction call"
            />
            <Link to="/founder-alignment">
              <Button variant="heroReverse" size="xl">AI opportunity questionnaire</Button>
            </Link>
          </div>
        </div>
        
        <div className="text-center pt-12 border-t border-background/20">
          <div className="flex items-center justify-center gap-4 mb-4">
            <img src="/florentis ai.png" alt="Florentis AI" className="w-10 h-10 object-contain opacity-90" />
            <div className="text-2xl font-bold">FlorentisAI.com</div>
          </div>
          <p className="opacity-70">Practical AI consulting for small businesses.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;