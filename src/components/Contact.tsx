import { Button } from "@/components/ui/button";
import { BookingWidget } from "@/components/BookingWidget";
import { EnhancedBookingWidget } from "@/components/EnhancedBookingWidget";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Contact = () => {
  return (
    <section className="py-16 px-6 bg-gradient-subtle relative overflow-hidden">

      
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-10 animate-fade-in">
          <h2 className="font-heading text-4xl md:text-6xl font-bold mb-6 text-foreground">
            <span className="bg-gradient-sunset bg-clip-text text-transparent">Let's Talk AI for Your Business</span>
          </h2>
          <p className="font-body text-xl text-muted-foreground max-w-2xl mx-auto">
            Book a free 30-minute consultation to explore your challenges and uncover practical AI solutions. No jargon, no sales pitch, just practical ideas tailored to your business.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12 items-stretch">
          <Card className="shadow-warm border-2 border-primary/20 bg-card/80 backdrop-blur-sm hover:shadow-glow transition-smooth glow-halo h-full flex flex-col">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-bold text-foreground">Free Strategy Call</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-6 flex-1 flex flex-col">
              <p className="text-muted-foreground">
                Identify 1 to 2 high-impact areas where AI can save time, cut costs, or drive revenue. Usually start within 1 week.
              </p>
              <div className="mt-auto">
                              <EnhancedBookingWidget
                trigger={<Button variant="hero" size="xl" className="w-full rounded-full py-3 min-h-[48px] glow-halo text-sm sm:text-base">Book a free call</Button>}
                title="Book a free strategy call"
                usePreForm={true}
              />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-soft border-2 border-sage/20 bg-card/80 backdrop-blur-sm hover:shadow-glow-yellow transition-smooth glow-halo h-full flex flex-col">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-bold text-foreground">AI Opportunity Questionnaire</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-6 flex-1 flex flex-col">
              <p className="text-muted-foreground">
                Prefer to explore on your own first? Fill out our quick questionnaire to identify AI opportunities for your business.
              </p>
              <div className="mt-auto">
                <Link to="/founder-alignment" className="w-full">
                  <Button variant="heroReverse" size="xl" className="w-full rounded-full py-3 min-h-[48px] glow-halo text-sm sm:text-base">
                    Take the questionnaire
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="shadow-soft border border-border bg-card/70 backdrop-blur-sm">
          <CardContent className="p-8">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <h3 className="font-semibold text-foreground mb-2">Response Time</h3>
                <p className="text-muted-foreground">Within 24 hours</p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Project Start</h3>
                <p className="text-muted-foreground">Usually within 1 week</p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Discovery Call</h3>
                <p className="text-muted-foreground">Free consultation included</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="text-center mt-10">
          <p className="text-muted-foreground mb-6">
            Have questions? Want to discuss your specific needs? We typically respond within 24 hours.
          </p>
          <Link to="/founder-alignment">
            <Button variant="outline" size="lg">
              Take the AI opportunity questionnaire
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Contact;