import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const AdvisoryForm = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [responses, setResponses] = useState<Record<number, string>>({});
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const questions = [
    "What is the single biggest outcome you want from your idea in the next six months?",
    "How clear are you on who your first ten customers are?",
    "What have you already tried to test your idea and what did you learn?",
    "What is stopping you from moving faster right now?",
    "How do you define success for your product one year from today?",
    "What resources (time, money, skills) do you feel most confident about right now?",
    "Where do you feel least confident or most uncertain?",
    "If you had an MVP tomorrow, what is the very first thing you would do with it?",
    "How do you imagine AI could help you achieve your goals faster?",
    "What kind of support do you value more: strategic guidance or hands-on delivery?"
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    toast({
      title: "Reflection submitted!",
      description: "Thank you for your thoughtful responses. We'll send you personalized insights within 24 hours.",
    });
    
    setIsSubmitting(false);
    setFormData({});
  };

  const handleChange = (index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      [index]: value
    }));
  };

  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <Card className="shadow-soft hover:shadow-glow-blue transition-smooth border-sage/20 bg-card/80 backdrop-blur-sm">
          <CardHeader className="text-center pb-8 animate-fade-in">
            <CardTitle className="font-heading text-4xl font-bold text-foreground mb-4">
              <span className="bg-gradient-aurora bg-clip-text text-transparent">Founder Alignment Questions</span>
            </CardTitle>
            <CardDescription className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              This is a free reflective exercise. Fill it out to receive personalised insights 
              and one small piece of advice from us. The aim is to help you better understand 
              your current stage, challenges, and goals.
            </CardDescription>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-8">
              {questions.map((question, index) => (
                <div key={index} className="space-y-3">
                  <Label 
                    htmlFor={`question-${index}`} 
                    className="text-base font-medium text-foreground leading-relaxed block"
                  >
                    {index + 1}. {question}
                  </Label>
                  <Textarea
                    id={`question-${index}`}
                    placeholder="Take your time to reflect..."
                    value={formData[index] || ""}
                    onChange={(e) => handleChange(index, e.target.value)}
                    className="min-h-[100px] bg-background/50 border-border focus:border-primary resize-none"
                  />
                </div>
              ))}
              
              <div className="pt-8 border-t border-border">
                <div className="bg-accent/40 p-6 rounded-2xl mb-6">
                  <p className="text-muted-foreground text-center italic">
                    Once you submit, we will send back one guiding piece of advice based on your reflections. 
                    Even if you do not work with us, you will walk away with clarity and a next step.
                  </p>
                </div>
                
                <div className="text-center">
                  <Button 
                    type="submit" 
                    variant="journal" 
                    size="xl"
                    disabled={isSubmitting}
                    className="min-w-[200px] hover:shadow-glow"
                  >
                    {isSubmitting ? "Submitting..." : "Start my reflection"}
                  </Button>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default AdvisoryForm;