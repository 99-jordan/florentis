import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface CaseSavingsUK {
  role: string;
  salaryAnnualGBP: number;
  hoursPerWeekSaved: number;
}

interface CaseItem {
  title: string;
  description: string;
  industry: string;
  timeline: string;
  challenge: string;
  solution: string;
  outcome: string;
  technologies: string[];
  savings?: CaseSavingsUK;
  metrics: Record<string, string>;
}

const CaseSnapshots = () => {
  const [expandedCase, setExpandedCase] = useState<number | null>(null);
  const cases: CaseItem[] = [
    {
      title: "Prop‑tech: Data insights + concierge voice chat",
      description: "two MVPs delivered; clarity, prototypes, and an action plan",
      industry: "Prop‑tech (Real Estate)",
      timeline: "3 months",
      challenge: "A startup set out to revolutionise short‑term lettings but needed clarity, validation, and tangible product steps.",
      solution: "We ran an AI consultancy engagement and built two MVPs: (1) data analysis for property managers in short‑term lettings, and (2) a concierge voice chat for guest interactions.",
      outcome: "Clear roadmap, working prototypes, and confidence to pursue the highest‑impact direction.",
      technologies: ["React", "OpenAI", "Voice AI", "Supabase"],
      savings: {
        role: "Property Manager / Ops (UK)",
        salaryAnnualGBP: 40000,
        hoursPerWeekSaved: 10
      },
      metrics: {
        mvpCount: "2 MVPs shipped",
        engagement: "Consultancy + product sprints",
        clarity: "Validated direction and next steps"
      }
    },
    {
      title: "Prop‑tech: Maintenance triage for tenants & agencies",
      description: "built a triage flow to streamline maintenance requests",
      industry: "Prop‑tech (Real Estate)",
      timeline: "1 month",
      challenge: "Maintenance issues were handled ad‑hoc leading to delays, confusion, and repeated information requests across tenants and estate agencies.",
      solution: "Designed and implemented a maintenance triage workflow that captures the right data up‑front, routes requests, and standardises updates.",
      outcome: "Smoother handoffs, fewer back‑and‑forth messages, and clearer SLAs for all parties.",
      technologies: ["React", "n8n", "Forms", "Notifications"],
      savings: {
        role: "Maintenance Coordinator (UK)",
        salaryAnnualGBP: 30000,
        hoursPerWeekSaved: 8
      },
      metrics: {
        process: "Structured triage",
        communication: "Clearer routing & updates",
        readiness: "Ready to scale with integrations"
      }
    },
    {
      title: "Recruitment: Candidate reactivation platform",
      description: "custom tool to register new CVs and scan existing database",
      industry: "Recruitment",
      timeline: "3 weeks",
      challenge: "A high‑profile recruiter needed a faster way to process CVs and reactivate dormant candidates across a large database.",
      solution: "Researched the space, found no focused tool, and custom‑built a system to ingest new CVs and intelligently scan the existing database for reactivation opportunities.",
      outcome: "70% reactivation of candidates already in the database and 15 hours saved every week.",
      technologies: ["React", "Embeddings", "Document Parsing", "Postgres"],
      savings: {
        role: "Recruiter / Talent Ops (UK)",
        salaryAnnualGBP: 35000,
        hoursPerWeekSaved: 15
      },
      metrics: {
        reactivation: "70% reactivation",
        timeSaved: "15 hours saved weekly",
        coverage: "Full‑database scanning"
      }
    },
    {
      title: "AI automation agency: Positioning + launch website",
      description: "clarified the offer and built a site to launch",
      industry: "Agency / AI Services",
      timeline: "2 weeks",
      challenge: "An AI startup lacked a clear idea, positioning, and a website to launch with.",
      solution: "Worked through the value proposition, target customer, and messaging — then designed and built a clean, conversion‑ready website.",
      
      // Clarified ICP and offer focus
      // Updated to explicitly state the target and outcome per user's note
      // (kept concise for card layout)
      //
      // Added clarity: helping marketing agencies automate their workflows with AI
      outcome: "Clear positioning — focus on helping marketing agencies automate their workflows with AI — and a polished site to start conversations and sell.",
      technologies: ["React", "Design System", "CMS Optional"],
      savings: {
        role: "Marketing Manager / Founder (UK)",
        salaryAnnualGBP: 50000,
        hoursPerWeekSaved: 5
      },
      metrics: {
        clarity: "Defined ICP & offer",
        assets: "Launch‑ready website",
        momentum: "Faster go‑to‑market"
      }
    },
    {
      title: "Healthcare: HIPAA‑aware voice notes + centralised UI",
      description: "structured productivity with compliant voice note capture",
      industry: "Healthcare",
      timeline: "2 weeks",
      challenge: "A healthcare team’s notes and processes were scattered across tools, slowing collaboration and risking inconsistency.",
      solution: "Integrated an AI voice, HIPAA‑conscious note‑taking workflow and built a central UI to organise and retrieve notes.",
      outcome: "Consistent documentation, quicker retrieval, and a single source of truth for the team.",
      technologies: ["Voice AI", "Compliance‑first Design", "React"],
      savings: {
        role: "Healthcare Admin / Clinician (UK)",
        salaryAnnualGBP: 50000,
        hoursPerWeekSaved: 5
      },
      metrics: {
        organisation: "Centralised notes",
        reliability: "Consistent structure",
        usability: "Faster retrieval"
      }
    },
    {
      title: "Sales team: Gamified performance dashboard",
      description: "shipped in 2–3 weeks and lifted results",
      industry: "Sales / Operations",
      timeline: "2–3 weeks",
      challenge: "A sales team wanted a transparent, motivating way to track performance and drive friendly competition.",
      solution: "Built a gamified dashboard with live leaderboards and KPI tracking to make performance visible and engaging.",
      outcome: "Increased sales and revenue by 20% due to the competitive, visible nature of the dashboard.",
      technologies: ["React", "Charts", "Realtime Updates"],
      savings: {
        role: "Sales Manager / Reps (UK)",
        salaryAnnualGBP: 55000,
        hoursPerWeekSaved: 8
      },
      metrics: {
        impact: "+20% sales & revenue",
        adoption: "Team‑wide usage",
        speed: "Delivered in 2–3 weeks"
      }
    }
  ];

  return (
    <section className="py-16 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 animate-fade-in">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6 text-foreground">
            <span className="bg-gradient-citrus bg-clip-text text-transparent">Success Stories</span>
          </h2>
          <p className="font-body text-xl text-muted-foreground max-w-2xl mx-auto">
            Real results from real founders. Click any story to explore the details.
          </p>
        </div>

        <div className="space-y-6">
          {cases.map((case_, index) => (
            <div key={index}>
              {/* Story Card */}
              <Card 
                className={`shadow-soft hover:shadow-glow-yellow transition-smooth border cursor-pointer proximity-glow ${
                  expandedCase === index ? 'border-primary shadow-warm' : 'border-border'
                }`}
                onClick={() => setExpandedCase(expandedCase === index ? null : index)}
              >
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2">
                      <h3 className="font-heading text-xl font-bold text-foreground mb-4">
                        <span className="bg-gradient-sunset bg-clip-text text-transparent">{case_.title}</span>
                      </h3>
                      <p className="text-muted-foreground mb-6 leading-relaxed">
                        {case_.description}
                      </p>
                    </div>
                    <div className="flex flex-col justify-between">
                      <div className="flex gap-3 mb-4">
                        <Badge variant="secondary" className="bg-primary/10 text-primary">
                          {case_.industry}
                        </Badge>
                        <Badge variant="outline">
                          {case_.timeline}
                        </Badge>
                      </div>
                      <Button variant="ghost" size="sm" className="w-full">
                        {expandedCase === index ? 'Show Less' : 'Read Full Story'}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Expanded Details - Right beneath the clicked card */}
              {expandedCase === index && (
                <Card className="mt-4 shadow-glow border-primary/20 border-2 animate-fade-in bg-card/80 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-2xl font-bold text-foreground">
                      {case_.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-8">
                    <div className="grid md:grid-cols-2 gap-8">
                      <div>
                        <h4 className="font-semibold text-foreground mb-3">The Challenge</h4>
                        <p className="text-muted-foreground leading-relaxed">
                          {case_.challenge}
                        </p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-3">Our Solution</h4>
                        <p className="text-muted-foreground leading-relaxed">
                          {case_.solution}
                        </p>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-foreground mb-3">The Outcome</h4>
                      <p className="text-muted-foreground leading-relaxed mb-6">
                        {case_.outcome}
                      </p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                        {Object.entries(case_.metrics).map(([key, value]) => (
                          <div key={key} className="bg-accent/20 p-4 rounded-2xl text-center">
                            <div className="font-bold text-primary text-lg">{value}</div>
                            <div className="text-sm text-muted-foreground capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Time & Cost Savings (estimated) */}
                    {case_.savings && (
                      <div className="bg-accent/20 p-5 rounded-2xl">
                        <h4 className="font-semibold text-foreground mb-3">Time & Cost Savings (est.)</h4>
                        {(() => {
                          const s = case_.savings as CaseSavingsUK;
                          const hourly = s.salaryAnnualGBP / 1950; // UK approx working hours/year
                          const monthlyRaw = s.hoursPerWeekSaved * 4.33 * hourly;
                          const annualRaw = s.hoursPerWeekSaved * 52 * hourly;
                          const round10 = (v: number) => Math.ceil(v / 10) * 10;
                          const monthly = round10(monthlyRaw);
                          const annual = round10(annualRaw);
                          const fmt = (v: number) => new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 }).format(v);
                          return (
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                              <div className="bg-card/70 border border-border rounded-xl p-4">
                                <div className="text-sm text-muted-foreground">Time saved</div>
                                <div className="font-bold text-primary text-lg">{s.hoursPerWeekSaved} hrs/week</div>
                              </div>
                              <div className="bg-card/70 border border-border rounded-xl p-4">
                                <div className="text-sm text-muted-foreground">Monthly savings</div>
                                <div className="font-bold text-primary text-lg">{fmt(monthly)}</div>
                              </div>
                              <div className="bg-card/70 border border-border rounded-xl p-4">
                                <div className="text-sm text-muted-foreground">Annual savings</div>
                                <div className="font-bold text-primary text-lg">{fmt(annual)}</div>
                              </div>
                            </div>
                          );
                        })()}
                        <p className="text-xs text-muted-foreground mt-3 text-center">
                          Based on UK {case_.savings!.role} salary of £{case_.savings!.salaryAnnualGBP.toLocaleString()} and ~1950 working hours/year.
                        </p>
                      </div>
                    )}

                    <div>
                      <h4 className="font-semibold text-foreground mb-3">Technologies Used</h4>
                      <div className="flex flex-wrap gap-2">
                        {case_.technologies.map((tech, index) => (
                          <Badge key={index} variant="outline">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseSnapshots;