import { Button } from "@/components/ui/button";
import { EnhancedBookingWidget } from "@/components/EnhancedBookingWidget";
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Services = () => {
  const offerings = [
    {
      title: "Free AI Opportunity Call",
      badge: "Entry",
      description: "A 15 to 30 minute call to spot 1 to 2 high-ROI opportunities. We'll explore your challenges and identify where AI can deliver the fastest wins. No sales pitch, just practical ideas.",
    },
    {
      title: "Strategy & Roadmap",
      badge: "Planning",
      description: "A step by step action plan aligned with your goals, budget, and team. We select tools and platforms that fit your reality, giving you a lean, personalized playbook you can actually execute.",
    },
    {
      title: "Rapid Prototyping & MVP Development",
      badge: "Proof",
      description: "Build a focused, scalable prototype in 2 to 4 weeks. Examples: a website chatbot, automated reporting, or a predictive model. Built to prove value quickly and win stakeholder buy-in.",
    },
    {
      title: "AI Implementation & Integration",
      badge: "Scale",
      description: "Scale what works. Ditch what doesn't. We integrate cost-effective, reliable AI into your workflows using proven tools customized to your needs. Get it live and start seeing ROI.",
    },
    {
      title: "Team Training & Enablement",
      badge: "Empower",
      description: "Hands-on training and simple documentation so your team can confidently use and iterate on the solution without constant developer fees. Become highly efficient with AI using a simple framework.",
    },
    {
      title: "Ongoing Support & Optimization",
      badge: "Partnership",
      description: "Regular check-ins to improve the solution and share tailored updates. We help you stay on top of the AI game as your business grows. This is where ROI compounds over time.",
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
            End to end AI consulting and implementation, tailored to startups and small businesses.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3 items-stretch">
          {offerings.map((offering) => (
            <Card key={offering.title} className="shadow-soft hover:shadow-glow transition-smooth border bg-card/80 backdrop-blur-sm glow-halo proximity-glow flex flex-col">
              <CardHeader className="text-center p-5 md:p-6">
                <Badge variant="secondary" className="mb-3 bg-primary/10 text-primary">{offering.badge}</Badge>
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
              trigger={<Button variant="hero" size="xl" className="rounded-full px-6 sm:px-8 py-3 sm:py-4 min-h-[48px] glow-halo proximity-glow text-sm sm:text-base">Book a free call (no sales pitch, just ideas)</Button>}
              title="Book a free strategy call"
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