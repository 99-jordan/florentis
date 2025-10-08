import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import emailjs from "@emailjs/browser";
import { toast } from "sonner";

type PreBookingFormProps = {
  onComplete: (data: any) => void;
};

const PreBookingForm = ({ onComplete }: PreBookingFormProps) => {
  const [formData, setFormData] = useState({
    businessName: "",
    industry: "",
    challenge: "",
    outcomes: "",
    teamSize: "",
    timeline: "",
    concerns: "",
    contactEmail: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Send email using existing owner template structure
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID as string;
      const templateIdOwner = (import.meta.env as any).VITE_EMAILJS_TEMPLATE_ID_OWNER as string || (import.meta.env as any).VITE_EMAILJS_TEMPLATE_ID as string;
      const ownerEmail = (import.meta.env as any).VITE_OWNER_EMAIL as string || "your@email.com";
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string;

      // Map pre-booking data to existing template structure
      const templateParams = {
        to_email: ownerEmail,
        name: formData.businessName,
        email: formData.contactEmail,
        role: "Business Owner/Founder", // Default role
        company: formData.businessName,
        industry: formData.industry,
        teamSize: formData.teamSize,
        stage: "Pre-booking Strategy Call", // Use stage field for form type
        goals90: formData.outcomes, // Map desired outcomes to 90-day goals
        challenges: formData.challenge,
        aiAreas: [], // Empty array
        timeline: "ASAP - Strategy Call", // Default timeline
        budget: "", // Empty
        concerns: formData.concerns || "",
        snapshot: `Pre-booking Strategy Call Request:

Business: ${formData.businessName}
Industry: ${formData.industry}
Contact: ${formData.contactEmail}
Team Size: ${formData.teamSize || 'Not specified'}

Challenge: ${formData.challenge}

Desired Outcomes: ${formData.outcomes}

Concerns: ${formData.concerns || 'None specified'}

Status: Ready to book calendar slot for strategy call.`
      };

      await emailjs.send(serviceId, templateIdOwner, templateParams, { publicKey });
      
      toast.success("Information sent! Now choose your preferred time slot.");
      onComplete(formData);
    } catch (error) {
      console.error("Failed to send pre-booking email:", error);
      toast.error("Failed to send information. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-foreground mb-2">
          Tell us about your business
        </h3>
        <p className="text-muted-foreground">
          Help us prepare for a more focused conversation
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="businessName">Business Name *</Label>
          <Input
            id="businessName"
            value={formData.businessName}
            onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
            placeholder="Your company name"
            required
          />
        </div>
        <div>
          <Label htmlFor="contactEmail">Your Email *</Label>
          <Input
            id="contactEmail"
            type="email"
            value={formData.contactEmail}
            onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
            placeholder="your@email.com"
            required
          />
        </div>
      </div>

      <div>
        <Label htmlFor="industry">Industry *</Label>
        <Input
          id="industry"
          value={formData.industry}
          onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
          placeholder="e.g., E-commerce, SaaS, Healthcare"
          required
        />
      </div>

      <div>
        <Label htmlFor="challenge">What's your biggest operational challenge? *</Label>
        <Textarea
          id="challenge"
          value={formData.challenge}
          onChange={(e) => setFormData({ ...formData, challenge: e.target.value })}
          placeholder="e.g., Manual data entry, customer support volume, inventory management..."
          required
        />
      </div>

      <div>
        <Label htmlFor="outcomes">What outcomes are you hoping AI could help achieve? *</Label>
        <Textarea
          id="outcomes"
          value={formData.outcomes}
          onChange={(e) => setFormData({ ...formData, outcomes: e.target.value })}
          placeholder="e.g., Save 10 hours/week, increase conversion rates, reduce customer response time..."
          required
        />
      </div>

      <div>
        <Label htmlFor="teamSize">Team Size</Label>
        <Select value={formData.teamSize} onValueChange={(value) => setFormData({ ...formData, teamSize: value })}>
          <SelectTrigger>
            <SelectValue placeholder="Select team size" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1-5">1-5 people</SelectItem>
            <SelectItem value="6-15">6-15 people</SelectItem>
            <SelectItem value="16-50">16-50 people</SelectItem>
            <SelectItem value="50+">50+ people</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="concerns">Any concerns about implementing AI? (Optional)</Label>
        <Textarea
          id="concerns"
          value={formData.concerns}
          onChange={(e) => setFormData({ ...formData, concerns: e.target.value })}
          placeholder="e.g., Cost, complexity, data privacy, staff training..."
        />
      </div>

      <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
        {isSubmitting ? "Sending..." : "Continue to Calendar"}
      </Button>
    </form>
  );
};

export default PreBookingForm;
