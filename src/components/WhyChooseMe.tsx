import { Card, CardContent } from "@/components/ui/card";

const WhyChooseMe = () => {
  const points = [
    {
      title: "Small Business Specialist",
      description:
        "We focus exclusively on startups and SMBs. Lean, effective strategies that fit real-world constraints, not one-size-fits-all enterprise bloat. You get solutions tailored to your size and stage.",
    },
    {
      title: "Results, Not Hype",
      description:
        "We define success metrics upfront and prove value with a small pilot before any big commitment. Most clients see measurable improvements within 2 to 4 weeks. Real outcomes, not promises.",
    },
    {
      title: "Hands-On and Collaborative",
      description:
        "You work directly with us, no handoffs until the end. We fit solutions to your workflow and iterate together. Direct access means faster decisions and better outcomes.",
    },
    {
      title: "Strategy and Execution",
      description:
        "We bridge the gap between understanding AI and actually shipping it. Most consultants only strategize or only code. We do both, so you get from idea to working solution without gaps or delays.",
    },
    {
      title: "Keep It Simple (and Human)",
      description:
        "AI amplifies human judgment rather than replacing it. Think of it as a powerful vehicle that needs a skilled driver. It accelerates your business forward while you stay in control of the direction.",
    },
    {
      title: "Invested in Your Long-Term Success",
      description:
        "We stay current on AI trends and continuously think about how emerging technologies can benefit your business as you scale. This is a true partnership mindset, not a cash grab.",
    },
  ];

  return (
    <section className="py-16 px-6 bg-gradient-ambient">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 animate-fade-in">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6 text-foreground">
            <span className="bg-gradient-warm bg-clip-text text-transparent">Why Choose Us</span>
          </h2>
          <p className="font-body text-xl text-muted-foreground max-w-3xl mx-auto mb-4">
            What makes our approach different and why clients choose to work with us.
          </p>
          <p className="font-body text-base text-muted-foreground max-w-2xl mx-auto">
            Built with OpenAI, Supabase, and n8n. Trusted by founders across property, healthcare, and recruitment.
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


