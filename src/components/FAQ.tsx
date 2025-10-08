import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const FAQ = () => {
  const faqGroups = [
    {
      title: "Getting Started",
      faqs: [
        {
          question: "How long does a typical MVP take?",
          answer: "Two to four weeks for a focused scope. Larger work is scheduled after validation."
        },
        {
          question: "What tools do you use?",
          answer: "Lovable, GPT, Cursor. We also use n8n, Supabase, and other tools when helpful."
        },
        {
          question: "How do you handle scope changes?",
          answer: "We agree a small backlog and prioritise the most valuable items first. New requests are scheduled for the next cycle or moved into the partnership plan."
        }
      ]
    },
    {
      title: "Ownership & Compliance",
      faqs: [
        {
          question: "Who owns the code?",
          answer: "You do on payment. We use private repositories and transfer ownership."
        },
        {
          question: "What about compliance and ownership?",
          answer: "We sign mutual confidentiality. IP transfers to you on payment. We can work with your security and privacy requirements."
        }
      ]
    },
    {
      title: "Business Support",
      faqs: [
        {
          question: "Do you support fundraising?",
          answer: "Yes. We can shape a short investor narrative and a live demo as part of the engagement."
        }
      ]
    }
  ];

  return (
    <section className="py-16 px-6 bg-gradient-subtle relative overflow-hidden">

      
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-10 animate-fade-in">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6 text-foreground">
            <span className="bg-gradient-ocean bg-clip-text text-transparent">Frequently Asked Questions</span>
          </h2>
          <p className="font-body text-xl text-muted-foreground">
            Everything you need to know about working with us
          </p>
        </div>

        <div className="space-y-12">
          {faqGroups.map((group, groupIndex) => (
            <div key={groupIndex}>
              <h3 className="font-heading text-2xl font-bold text-foreground mb-6">
                {group.title}
              </h3>
              <Accordion type="single" collapsible className="space-y-4">
                {group.faqs.map((faq, index) => (
                  <AccordionItem 
                    key={index} 
                    value={`item-${groupIndex}-${index}`}
                    className="bg-card/80 backdrop-blur-sm rounded-2xl shadow-soft hover:shadow-glow border border-border transition-smooth proximity-glow"
                  >
                    <AccordionTrigger className="px-6 py-4 text-left font-semibold text-foreground hover:no-underline">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-4 text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;