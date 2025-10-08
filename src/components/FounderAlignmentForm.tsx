import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import emailjs from "@emailjs/browser";

type AlignmentState = {
  name: string;
  email: string;
  role: string;
  company: string;
  industry: string;
  teamSize: string;
  stage: string;
  goals90: string;
  goals12: string;
  success90: string;
  blockers: string;
  constraints: string;
  budget: string;
  dataSources: string;
  keyProcesses: string;
  currentTools: string;
  aiComfort: string;
  aiAreas: string[];
  compliance: string;
  outcomePreference: string[];
  startWhen: string;
  availability: string;
  decisionMaker: string;
  notes: string;
  // AI-focused details
  currentAI: string;
  aiKPIs: string;
  automationList: string;
  hitl: string; // human-in-the-loop preference
  riskTolerance: string;
  dataVolume: string;
  languages: string[];
  channels: string[];
  guardrails: string;
  // Curiosity-first prompts
  dreamOutcome: string;
  extraHoursUse: string;
  bottlenecks: string[];
  voiceTone: string;
  tinyExperiment: string;
};

const defaultState: AlignmentState = {
  name: "",
  email: "",
  role: "Founder",
  company: "",
  industry: "",
  teamSize: "1–5",
  stage: "Idea",
  goals90: "",
  goals12: "",
  success90: "",
  blockers: "",
  constraints: "Time",
  budget: "£1k–£5k",
  dataSources: "",
  keyProcesses: "",
  currentTools: "",
  aiComfort: "Curious but new",
  aiAreas: [],
  compliance: "GDPR",
  outcomePreference: [],
  startWhen: "",
  availability: "2–4 hrs/week",
  decisionMaker: "Yes",
  notes: "",
  currentAI: "",
  aiKPIs: "",
  automationList: "",
  hitl: "Preferred",
  riskTolerance: "Balanced",
  dataVolume: "",
  languages: [],
  channels: [],
  guardrails: "",
  dreamOutcome: "",
  extraHoursUse: "",
  bottlenecks: [],
  voiceTone: "Like me",
  tinyExperiment: "",
};

const Radio = ({ name, label, value, selected, onChange }: { name: string; label: string; value: string; selected: string; onChange: (v: string) => void }) => (
  <label className="flex items-center gap-3 cursor-pointer select-none">
    <input type="radio" name={name} className="h-4 w-4" checked={selected === value} onChange={() => onChange(value)} />
    <span className="text-sm text-foreground">{label}</span>
  </label>
);

const Checkbox = ({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) => (
  <label className="flex items-center gap-3 cursor-pointer select-none">
    <input type="checkbox" className="h-4 w-4 rounded border-border" checked={checked} onChange={onChange} />
    <span className="text-sm text-foreground">{label}</span>
  </label>
);

const FounderAlignmentForm = () => {
  const [state, setState] = useState<AlignmentState>(defaultState);
  const [isSending, setIsSending] = useState<boolean>(false);
  const { toast } = useToast();

  const toggleMulti = (key: keyof AlignmentState, option: string) => {
    setState((prev) => {
      const current = new Set((prev[key] as string[]) || []);
      if (current.has(option)) current.delete(option); else current.add(option);
      return { ...prev, [key]: Array.from(current) } as AlignmentState;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!state.name || !state.email) {
      toast({ title: "Please add your name and email", description: "We’ll send your personalised insight there.", variant: "destructive" as any });
      return;
    }

    setIsSending(true);
    const who = `${state.role}${state.company ? ` at ${state.company}` : ""}`;
    const persona = `${state.stage} stage • team ${state.teamSize} • ${state.industry || "industry tbc"}`;
    const areas = state.aiAreas.length ? state.aiAreas.join(", ") : "exploration";
    const summary = `Persona: ${who} — ${persona}\nTop 90‑day goal: ${state.goals90 || "tbc"}\nAI areas: ${areas}\nConstraint: ${state.constraints} • Budget: ${state.budget}\nPreference: ${state.outcomePreference.join(", ") || "tbc"}`;

    const templateParams = {
      name: state.name,
      email: state.email,
      role: state.role,
      company: state.company,
      industry: state.industry,
      teamSize: state.teamSize,
      stage: state.stage,
      goals90: state.goals90,
      success90: state.success90,
      goals12: state.goals12,
      blockers: state.blockers,
      constraint: state.constraints,
      budget: state.budget,
      daySketch: state.dataSources,
      timeEaters: state.keyProcesses,
      assistantSpots: state.currentTools,
      aiComfort: state.aiComfort,
      aiAreas: state.aiAreas.join(", "),
      currentAI: state.currentAI,
      dreamOutcome: state.dreamOutcome,
      automationList: state.automationList,
      extraHoursUse: state.extraHoursUse,
      helpPreference: state.outcomePreference.join(", "),
      whenExplore: state.startWhen,
      notes: state.notes,
      snapshot: summary,
    };

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID as string;
      const templateIdOwner = (import.meta.env as any).VITE_EMAILJS_TEMPLATE_ID_OWNER as string || (import.meta.env as any).VITE_EMAILJS_TEMPLATE_ID as string;
      const templateIdUser = (import.meta.env as any).VITE_EMAILJS_TEMPLATE_ID_USER as string;
      const ownerEmail = (import.meta.env as any).VITE_OWNER_EMAIL as string;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string;

      // Send to owner/inbox copy
      await emailjs.send(serviceId, templateIdOwner, { ...templateParams, to_email: ownerEmail }, { publicKey });

      // Send confirmation to user if user template configured
      if (templateIdUser) {
        const confirmParams = {
          to_email: state.email,
          user_name: state.name,
          summary,
          top_goal_90: state.goals90,
          dream_outcome: state.dreamOutcome,
        };
        await emailjs.send(serviceId, templateIdUser, confirmParams, { publicKey });
      }

      toast({ title: "Sent!", description: "Thanks — we’ll email a tailored insight shortly." });
    } catch (err) {
      toast({ title: "Couldn’t send just now", description: "Please try again in a moment." , variant: "destructive" as any});
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div>
      <Card className="shadow-soft border border-border bg-card/80 backdrop-blur-sm rounded-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">Tell us about you and your goals</CardTitle>
          <CardDescription>10–15 minutes. Honest answers help us tailor advice.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-10">
            <div className="space-y-4">
              <h3 className="font-heading text-xl font-bold">About you</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Full name</Label>
                  <Input id="name" value={state.name} onChange={(e) => setState({ ...state, name: (e.target as HTMLInputElement).value })} placeholder="Jane Doe" />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" value={state.email} onChange={(e) => setState({ ...state, email: (e.target as HTMLInputElement).value })} placeholder="jane@company.com" />
                </div>
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="role">Role</Label>
                  <Input id="role" value={state.role} onChange={(e) => setState({ ...state, role: (e.target as HTMLInputElement).value })} placeholder="Founder, Product Lead, Owner…" />
                </div>
                <div>
                  <Label htmlFor="company">Company</Label>
                  <Input id="company" value={state.company} onChange={(e) => setState({ ...state, company: (e.target as HTMLInputElement).value })} placeholder="Company name (optional)" />
                </div>
                <div>
                  <Label htmlFor="industry">Industry</Label>
                  <Input id="industry" value={state.industry} onChange={(e) => setState({ ...state, industry: (e.target as HTMLInputElement).value })} placeholder="e.g., Prop‑tech, Healthcare" />
                </div>
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="teamSize">Team size</Label>
                  <Input id="teamSize" value={state.teamSize} onChange={(e) => setState({ ...state, teamSize: (e.target as HTMLInputElement).value })} placeholder="1–5, 6–15, 16–50…" />
                </div>
                <div>
                  <Label htmlFor="stage">Stage</Label>
                  <Input id="stage" value={state.stage} onChange={(e) => setState({ ...state, stage: (e.target as HTMLInputElement).value })} placeholder="Idea, MVP, Pre‑seed, SMB" />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-heading text-xl font-bold">Goals</h3>
              <div>
                <Label htmlFor="goals90">Top goals for the next 90 days</Label>
                <Textarea id="goals90" value={state.goals90} onChange={(e) => setState({ ...state, goals90: e.target.value })} placeholder="Ship MVP, validate demand, reduce cost to serve, increase leads…" />
              </div>
              <div>
                <Label htmlFor="success90">The one metric that would define success in 90 days</Label>
                <Textarea id="success90" value={state.success90} onChange={(e) => setState({ ...state, success90: e.target.value })} placeholder="e.g., 30 paying users, £5k MRR, 50% time saved on X" />
              </div>
              <div>
                <Label htmlFor="goals12">Where you want to be in 12 months</Label>
                <Textarea id="goals12" value={state.goals12} onChange={(e) => setState({ ...state, goals12: e.target.value })} placeholder="Briefly paint the picture — team, product, revenue, operations." />
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-heading text-xl font-bold">What might get in the way?</h3>
              <div>
                <Label htmlFor="blockers">What’s slowing you down right now?</Label>
                <Textarea id="blockers" value={state.blockers} onChange={(e) => setState({ ...state, blockers: e.target.value })} placeholder="Hiring, tech uncertainty, unclear ICP, data access, time…" />
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <Label>What’s the biggest constraint?</Label>
                  <div className="flex flex-col gap-2 mt-1">
                    {["Time", "Budget", "Expertise"].map((opt) => (
                      <Radio key={opt} name="constraint" label={opt} value={opt} selected={state.constraints} onChange={(v) => setState({ ...state, constraints: v })} />
                    ))}
                  </div>
                </div>
                <div>
                  <Label>Rough budget range</Label>
                  <p className="text-xs text-muted-foreground mt-1">This helps us suggest the most suitable services and scope.</p>
                  <div className="flex flex-col gap-2 mt-1">
                    {["<£1k", "£1k–£5k", "£5k–£15k", "£15k+"].map((opt) => (
                      <Radio key={opt} name="budget" label={opt} value={opt} selected={state.budget} onChange={(v) => setState({ ...state, budget: v })} />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-heading text-xl font-bold">What do your days look like?</h3>
              <p className="text-sm text-muted-foreground">And can you think of any moments where a small bit of AI help could make things lighter?</p>
              <div>
                <Label htmlFor="dataSources">Give us a quick sketch of a typical day or week</Label>
                <Textarea id="dataSources" value={state.dataSources} onChange={(e) => setState({ ...state, dataSources: e.target.value })} placeholder="Morning to evening — meetings, comms, hands‑on work, follow‑ups, admin…" />
              </div>
              <div>
                <Label htmlFor="keyProcesses">What small tasks eat the most time?</Label>
                <Textarea id="keyProcesses" value={state.keyProcesses} onChange={(e) => setState({ ...state, keyProcesses: e.target.value })} placeholder="e.g., copying info between tools, writing similar emails, weekly updates, scheduling" />
              </div>
              <div>
                <Label htmlFor="currentTools">Where could a helpful assistant jump in?</Label>
                <Textarea id="currentTools" value={state.currentTools} onChange={(e) => setState({ ...state, currentTools: e.target.value })} placeholder="e.g., drafting replies, summarising meetings, nudging follow‑ups, tidying data" />
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-heading text-xl font-bold">Simple ways AI could help</h3>
              <p className="text-sm text-muted-foreground">Just to spark ideas — we’ll share a few easy suggestions you can try yourself. No sales pitch.</p>
              <div>
                <Label>How comfy are you with AI today?</Label>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-2 mt-1">
                  {["New to it", "Curious", "Use it sometimes", "Comfortable", "Advanced"].map((opt) => (
                    <Radio key={opt} name="aiComfort" label={opt} value={opt} selected={state.aiComfort} onChange={(v) => setState({ ...state, aiComfort: v })} />
                  ))}
                </div>
              </div>
              <div>
                <Label>Where would you love a helpful assistant? (select any)</Label>
                <div className="grid md:grid-cols-2 gap-3 mt-2">
                  {[
                    "Finding or warming up leads",
                    "Answering customer questions",
                    "Making reports/updates",
                    "Personalising emails or pages",
                    "Spotting patterns (churn, demand)",
                    "A friendly website/app chat",
                    "Helping with content & marketing",
                    "Connecting tools so work runs itself",
                  ].map((opt) => (
                    <Checkbox key={opt} label={opt} checked={state.aiAreas.includes(opt)} onChange={() => toggleMulti("aiAreas", opt)} />
                  ))}
                </div>
              </div>
              {/* Removed sensitivity/compliance toggle to keep the tone light */}
            </div>

            <div className="space-y-4">
              <h3 className="font-heading text-xl font-bold">Explore your ideas (optional)</h3>
              <p className="text-sm text-muted-foreground">Tell us anything that comes to mind — we’ll turn it into one or two tiny experiments you can try.</p>
              <div>
                <Label htmlFor="currentAI">Do you use ChatGPT or any AI today? What for?</Label>
                <Textarea id="currentAI" value={state.currentAI} onChange={(e) => setState({ ...state, currentAI: e.target.value })} placeholder="e.g., quick drafts, ideas, small bits of research, email replies…" />
              </div>
              <div>
                <Label htmlFor="dreamOutcome">If AI quietly did one thing for you in the background, what would make you smile?</Label>
                <Textarea id="dreamOutcome" value={state.dreamOutcome} onChange={(e) => setState({ ...state, dreamOutcome: e.target.value })} placeholder="e.g., keep leads warm, summarise meetings, tidy my inbox, write first drafts" />
              </div>
              <div>
                <Label htmlFor="extraHoursUse">If you got back 5 hours a week, how would you use them?</Label>
                <Textarea id="extraHoursUse" value={state.extraHoursUse} onChange={(e) => setState({ ...state, extraHoursUse: e.target.value })} placeholder="e.g., talking to customers, shipping features, sales, thinking time" />
              </div>
              <div>
                {/* Intentionally pared back to keep it non-technical and curiosity-first */}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-heading text-xl font-bold">What kind of help would be most useful?</h3>
              <p className="text-sm text-muted-foreground">Optional — you don’t have to choose now. It just helps us see if we could be a good fit.</p>
              <div className="grid md:grid-cols-2 gap-3">
                {[
                  "Advice & strategy",
                  "Rapid prototype / MVP",
                  "Implementation & integration",
                  "Team training & playbooks",
                ].map((opt) => (
                  <Checkbox key={opt} label={opt} checked={state.outcomePreference.includes(opt)} onChange={() => toggleMulti("outcomePreference", opt)} />
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="font-heading text-xl font-bold">When might you explore this?</h3>
              <p className="text-sm text-muted-foreground">When do you think you’ll start understanding how much AI can help your business? No pressure — just a rough idea.</p>
              <Input id="startWhen" value={state.startWhen} onChange={(e) => setState({ ...state, startWhen: (e.target as HTMLInputElement).value })} placeholder="e.g., This week, next month, after our launch, not sure yet" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Anything else we should know?</Label>
              <Textarea id="notes" value={state.notes} onChange={(e) => setState({ ...state, notes: e.target.value })} placeholder="Add context, links, or constraints we should consider." />
            </div>

            <div className="pt-4 text-center">
              <Button type="submit" variant="hero" size="xl" className="rounded-full px-8" disabled={isSending}>
                {isSending ? "Sending…" : "Get my personalised insight"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Snapshot preview removed per request */}
    </div>
  );
};

export default FounderAlignmentForm;


