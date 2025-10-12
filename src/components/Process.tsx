import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Process = () => {
  const [selectedStep, setSelectedStep] = useState<number | null>(null);
  const [visibleSteps, setVisibleSteps] = useState<boolean[]>([false, false, false, false, false]);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const steps = [
    {
      number: "01",
      title: "Discovery and scope call",
      description: "We start with understanding your goals, challenges, and constraints."
    },
    {
      number: "02", 
      title: "Solutions sourced or prototyped",
      description: "We find solutions that already exist, or build a custom prototype in 1 to 2 week sprints."
    },
    {
      number: "03",
      title: "Validation and feedback loop", 
      description: "Launch to your users and gather actionable insights that guide iteration."
    },
    {
      number: "04",
      title: "Handover or continue partnership",
      description: "Either we hand you the keys with full documentation, or continue our partnership."
    },
    {
      number: "05",
      title: "AI education to scale and upskill your team",
      description: "Equip your team with Mini Masterclasses so you stay ahead of the curve."
    }
  ];

  const stepDetails = [
    {
      title: "Discovery and scope call",
      description: "We start with understanding your vision, constraints, and success metrics.",
      details: "In this comprehensive 1 to 3 hour session, we dive deep into your business model, target users, technical constraints, and success metrics. We'll map out the core user journey and identify the minimum viable feature set that will provide maximum learning and fastest time to value.",
      deliverables: ["User journey map", "Technical architecture overview", "Project timeline with milestones", "Success metrics definition"]
    },
    {
      title: "Solutions sourced or prototyped",
      description: "Rapid development using modern tools and proven methodologies.",
      details: "Using our proven tech stack (Lovable, GPT, Cursor), we find solutions that already exist or build a custom prototype in 1 to 2 week sprints. Each sprint delivers working features you can test and provide feedback on. We maintain constant communication through daily updates and weekly demo calls.",
      deliverables: ["Working MVP prototype", "AI solution documentation", "Actionable AI roadmap", "Recommendations for longer term development"]
    },
    {
      title: "Validation and feedback loop",
      description: "Launch to real users and gather actionable insights.",
      details: "We help you launch to your first users and set up proper feedback collection mechanisms. This includes analytics setup, user interview frameworks, and A/B testing infrastructure to gather meaningful data about product fit and ROI.",
      deliverables: ["Live product deployment", "Tool guidance and training", "User feedback system", "Initial user insights report"]
    },
    {
      title: "Handover or continue partnership",
      description: "Either we hand you the keys or continue our partnership.",
      details: "We provide comprehensive advice, action plans, and a long term roadmap. We also provide all meeting notes and summaries. Alternatively, we can continue as your development partner with ongoing consultations, AI optimization, and product roadmap development. This is a compounding relationship. AI evolves rapidly, and we want to be there with you every step of the way.",
      deliverables: ["Complete short, mid and long term roadmap", "Meeting notes and summaries", "Ongoing consultations (if continuing)", "Partnership proposal if desired"]
    },
    {
      title: "AI education to scale and upskill your team",
      description: "Equip your team with AI workflows and best practices.",
      details: "We share our AI-powered development workflows with your team through workshops and hands-on training. This includes prompt engineering, automation setup, and best practices for maintaining AI capability without constant external support.",
      deliverables: ["Team workshop recordings", "AI workflow playbooks", "Mini Masterclasses", "Ongoing education access"]
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-step') || '0');
            setVisibleSteps(prev => {
              const newState = [...prev];
              newState[index] = true;
              return newState;
            });
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    const currentRefs = stepRefs.current;
    currentRefs.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      currentRefs.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, []);

  return (
    <section className="py-16 px-4 md:px-6 bg-gradient-twilight relative overflow-hidden">
      <div className="max-w-5xl mx-auto relative z-10">
        {/* Central Logo Above Process Title */}
        <div className="text-center mb-4">
          <img src="/florentis ai.png" alt="" className="w-16 h-16 object-contain mx-auto" />
        </div>
        
        <div className="text-center mb-12 animate-fade-in px-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-foreground">
            <span className="bg-gradient-aurora bg-clip-text text-transparent">Our Process</span>
          </h2>
          <p className="font-body text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            A proven pathway from idea to market validation. Click any step to explore.
          </p>
        </div>

        <div className="flex flex-col items-center gap-6 mb-8">
          {/* Top row with 3 steps */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl w-full">
            {steps.slice(0, 3).map((step, index) => (
              <div 
                key={index}
                ref={(el) => (stepRefs.current[index] = el)}
                data-step={index}
                className={`relative group transition-all duration-700 transform ${
                  visibleSteps[index] 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                {/* Connector line for desktop */}
                {index < 2 && (
                  <div className="hidden lg:block absolute top-12 left-full w-6 h-0.5 bg-gradient-to-r from-primary to-transparent transform translate-x-4 z-0" />
                )}
              
                <Card 
                  className={`h-full shadow-soft hover:shadow-glow-blue transition-all duration-300 border cursor-pointer relative z-10 proximity-glow rounded-xl transform hover:scale-105 ${
                    selectedStep === index ? 'border-primary shadow-warm' : 'border-border'
                  }`}
                  onClick={() => setSelectedStep(selectedStep === index ? null : index)}
                >
                  <CardContent className="p-5">
                    <div className="text-5xl font-bold mb-3 leading-none bg-gradient-sunset bg-clip-text text-transparent">
                      {step.number}
                    </div>
                    <h3 className="font-heading text-lg font-bold text-foreground mb-3 leading-tight">
                      <span className="bg-gradient-aurora bg-clip-text text-transparent">{step.title}</span>
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
          
          {/* Bottom row with 2 steps, centered */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl w-full">
            {steps.slice(3, 5).map((step, index) => (
              <div 
                key={index + 3}
                ref={(el) => (stepRefs.current[index + 3] = el)}
                data-step={index + 3}
                className={`relative group transition-all duration-700 transform ${
                  visibleSteps[index + 3] 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${(index + 3) * 200}ms` }}
              >
                {/* Connector line between step 4 and 5 */}
                {index === 0 && (
                  <div className="hidden md:block absolute top-12 left-full w-6 h-0.5 bg-gradient-to-r from-primary to-transparent transform translate-x-4 z-0" />
                )}
              
                <Card 
                  className={`h-full shadow-soft hover:shadow-glow-blue transition-all duration-300 border cursor-pointer relative z-10 proximity-glow rounded-xl transform hover:scale-105 ${
                    selectedStep === index + 3 ? 'border-primary shadow-warm' : 'border-border'
                  }`}
                  onClick={() => setSelectedStep(selectedStep === index + 3 ? null : index + 3)}
                >
                  <CardContent className="p-5">
                    <div className="text-5xl font-bold mb-3 leading-none bg-gradient-sunset bg-clip-text text-transparent">
                      {step.number}
                    </div>
                    <h3 className="font-heading text-lg font-bold text-foreground mb-3 leading-tight">
                      <span className="bg-gradient-aurora bg-clip-text text-transparent">{step.title}</span>
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>

        {selectedStep !== null && (
          <div className="flex justify-center">
            <Card className="shadow-glow border-primary/20 border-2 animate-fade-in bg-card/80 backdrop-blur-sm rounded-xl max-w-4xl w-full">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-foreground text-center">
                  Step {steps[selectedStep].number}: {stepDetails[selectedStep].title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 px-6 pb-6">
                <p className="text-muted-foreground leading-relaxed text-center">
                  {stepDetails[selectedStep].details}
                </p>
                <div>
                  <h4 className="font-semibold text-foreground mb-3 text-center">Key Deliverables</h4>
                  <div className="flex justify-center">
                    <ul className="space-y-2 max-w-md">
                      {stepDetails[selectedStep].deliverables.map((deliverable, index) => (
                        <li key={index} className="flex items-start gap-3 text-muted-foreground text-sm">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full mt-1.5 flex-shrink-0"></span>
                          {deliverable}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </section>
  );
};

export default Process;