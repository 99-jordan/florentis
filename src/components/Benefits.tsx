import { Card, CardContent } from "@/components/ui/card";

const Benefits = () => {
  const items = [
    {
      title: "Automate the Mundane",
      description:
        "Stop watching competitors automate while you're stuck with manual processes. We help you eliminate repetitive tasks like data entry and lead chasing, freeing up 10 to 15 hours per week so you can focus on growing your business. Most clients reclaim enough time to take on new revenue-generating activities.",
    },
    {
      title: "Boost Efficiency & Profits",
      description:
        "The AI landscape is overwhelming. We cut through the noise to implement solutions that genuinely reduce workload and increase sales. Our clients typically see measurable improvements in 2 to 4 weeks, with ROI tracking built in from day one. Real results, not hype.",
    },
    {
      title: "Stay Competitive",
      description:
        "AI is advancing fast, and enterprise solutions often lock you into expensive long-term contracts. We help you stay ahead with flexible, practical tools you can actually afford. You'll learn what works, understand the landscape, and make smart decisions without the enterprise price tag.",
    },
    {
      title: "Uncover Hidden Insights",
      description:
        "Your data holds untapped potential. We help you transform everyday information into actionable insights. Predict customer behavior, spot emerging trends before competitors do, and make confident decisions that drive measurable growth. Turn information into advantage.",
    },
  ];

  return (
    <section className="py-16 px-6 bg-background relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Central Logo Above Benefits Title */}
        <div className="text-center mb-4">
          <img src="/florentis ai.png" alt="" className="w-16 h-16 object-contain mx-auto" />
        </div>
        
        <div className="text-center mb-10 animate-fade-in px-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-foreground">
            <span className="bg-gradient-ocean bg-clip-text text-transparent">Key Benefits</span>
          </h2>
          <p className="font-body text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            Why AI, why now? And how it pays back for startups and small businesses.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((item) => (
            <Card key={item.title} className="shadow-soft hover:shadow-glow transition-smooth border bg-card/80 backdrop-blur-sm rounded-2xl proximity-glow">
              <CardContent className="p-6">
                <h3 className="font-heading text-xl font-bold text-foreground mb-3">
                  <span className="bg-gradient-sunset bg-clip-text text-transparent">{item.title}</span>
                </h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;


