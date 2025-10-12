import { Card, CardContent } from "@/components/ui/card";

const WhoIHelp = () => {
  const audiences = [
    {
      title: "Early-Stage Startups",
      description:
        "Build the next big thing on a tight budget. We act as your fractional AI team, shipping smart features that wow users and investors without burning runway. Get to market faster, impress stakeholders, and prove your concept with working prototypes in weeks, not months.",
    },
    {
      title: "Growing Small Businesses",
      description:
        "Scale without scaling costs. Modernize processes with automation, predictive analytics, or chatbots that level-up service and efficiency. Free your team from repetitive work so they can focus on what drives revenue and growth.",
    },
    {
      title: "Non-Tech Founders",
      description:
        "You don't need a computer science degree to harness AI for your business. We help non-technical founders implement smart AI solutions that automate tasks, generate sales, and accelerate growth while you focus on what you do best. Gain confidence and control without learning to code.",
    },
  ];

  return (
    <section className="py-16 px-6 bg-background relative overflow-hidden">

      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-10 animate-fade-in">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6 text-foreground">
            <span className="bg-gradient-citrus bg-clip-text text-transparent">Who We Help</span>
          </h2>
          <p className="font-body text-xl text-muted-foreground max-w-3xl mx-auto">
            Ambitious founders and small business owners who know AI could transform their business but aren't sure where to start.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {audiences.map((item) => (
            <Card key={item.title} className="shadow-soft hover:shadow-glow-yellow transition-smooth border bg-card/80 backdrop-blur-sm rounded-2xl proximity-glow">
              <CardContent className="p-6">
                <h3 className="font-heading text-xl font-bold text-foreground mb-3">
                  <span className="bg-gradient-sunset bg-clip-text text-transparent">{item.title}</span>
                </h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <p className="text-center text-muted-foreground mt-10 max-w-3xl mx-auto">
          We understand your constraints: limited time, limited budget, lots of uncertainty. We know how to deliver quick wins that build momentum and prove value fast.
        </p>
      </div>
    </section>
  );
};

export default WhoIHelp;


