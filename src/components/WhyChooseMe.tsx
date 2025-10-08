import { Card, CardContent } from "@/components/ui/card";

const WhyChooseMe = () => {
  const points = [
    {
      title: "Small‑Business Specialist",
      description:
        "We focus exclusively on startups and SMBs; lean, effective strategies that fit real‑world constraints.",
    },
    {
      title: "Results, Not Hype",
      description:
        "We’ll define success metrics up front and prove value with a small pilot before any big commitment.",
    },
    {
      title: "Hands‑On & Collaborative",
      description:
        "You work directly with us, no handoffs until the end. We fit solutions to your workflow and iterate together.",
    },
    {
      title: "Strategy + Execution",
      description:
        "We bridge the gap of understanding AI, source and integrate what's already built, or build what's missing, extortionate, or poorly suited to your needs.",
    },
    {
      title: "Keep It Simple (and Human)",
      description:
        "AI amplifies human judgment, rather than replacing it. Think of it as a powerful vehicle that needs a skilled driver; it accelerates your business forward while you stay in control of the direction.",
    },
    {
      title: "Invested in Your Long‑Term Success",
      description:
        "We stay current on AI trends and continuously think about how emerging technologies can benefit your business as you scale. This is a true partnership mindset, not a cash-grab.",
    },
  ];

  return (
    <section className="py-16 px-6 bg-gradient-ambient">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 animate-fade-in">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6 text-foreground">
            <span className="bg-gradient-warm bg-clip-text text-transparent">Why Choose Us</span>
          </h2>
          <p className="font-body text-xl text-muted-foreground max-w-3xl mx-auto">
            What makes our approach different & why clients choose to work with us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {points.map((p) => (
            <Card key={p.title} className="shadow-soft hover:shadow-glow transition-smooth border bg-card/80 backdrop-blur-sm rounded-2xl proximity-glow">
              <CardContent className="p-6">
                <h3 className="font-heading text-lg font-bold text-foreground mb-2">
                  <span className="bg-gradient-aurora bg-clip-text text-transparent">{p.title}</span>
                </h3>
                <p className="text-muted-foreground leading-relaxed">{p.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseMe;


