import { Button } from "@/components/ui/button";
import { EnhancedBookingWidget } from "@/components/EnhancedBookingWidget";
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Services = () => {
  const offerings = [
    {
      title: "AI Opportunity Assessment (Free Introduction)",
      description: "An introductory call to see if we can work together and discuss the potential of AI for your business. We'll explore your challenges and see where there's a good fit.",
    },
    {
      title: "AI Strategy & Roadmap",
      description: "A step‑by‑step action plan aligned with your goals. We select tools and platforms that fit your budget and team, giving you a realistic, personalized playbook.",
    },
    {
      title: "Rapid Prototyping & MVP Development",
      description: "Build a focused + scalable prototype in weeks e.g., a website chatbot, automated reporting, or a simple predictive model; Built to prove value quickly.",
    },
    {
      title: "AI Implementation & Integration",
      description: "Scale what works. Scrape what doesn't. We integrate cost‑effective, reliable AI into your workflows using proven services and tools, customized to your needs.",
    },
    {
      title: "Team Training",
      description: "Hands‑on & interactive training and simple docs so your team can confidently use and iterate on the solution without constant developer fees and support. You can become the highly efficient utilising AI with a simple framework.",
    },
    {
      title: "Ongoing Support & Optimisation (Optional, but recommended)",
      description: "Regular calls to see how you're getting on, and how we can improve the solution. We'll also offer tailored updates we've found that will help you stay on top of the AI game.",
    },
  ];

  return (
    <section className="py-16 px-4 md:px-6 bg-gradient-subtle relative overflow-hidden">

      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-10 animate-fade-in">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6 text-foreground">
            <span className="bg-gradient-aurora bg-clip-text text-transparent">What We Offer</span>
          </h2>
          <p className="font-body text-xl text-muted-foreground max-w-2xl mx-auto">
            End‑to‑end AI consulting and implementation, tailored to startups and small businesses.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3 items-stretch">
          {offerings.map((offering) => (
            <Card key={offering.title} className="shadow-soft hover:shadow-glow transition-smooth border bg-card/80 backdrop-blur-sm glow-halo proximity-glow flex flex-col">
              <CardHeader className="text-center p-5 md:p-6">
                <CardTitle className="text-2xl md:text-3xl font-bold text-foreground">{offering.title}</CardTitle>
                <CardDescription className="text-base md:text-lg mt-2">
                  {offering.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="p-5 pt-0" />
            </Card>
          ))}
        </div>

        <div className="max-w-5xl mx-auto mt-10 text-center px-4">
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center">
            <EnhancedBookingWidget
              trigger={<Button variant="hero" size="xl" className="rounded-full px-6 sm:px-8 py-3 sm:py-4 min-h-[48px] glow-halo proximity-glow text-sm sm:text-base">Book strategy call</Button>}
              title="Book an Introduction call"
              usePreForm={true}
            />
            <Link to="/founder-alignment" className="w-full sm:w-auto">
              <Button variant="heroReverse" size="xl" className="w-full sm:w-auto rounded-full px-6 sm:px-8 py-3 sm:py-4 min-h-[48px] glow-halo proximity-glow text-sm sm:text-base">AI opportunity questionnaire</Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;