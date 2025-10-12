import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const FAQ = () => {
  const faqGroups = [
    {
      title: "Getting Started",
      faqs: [
        {
          question: "How long does a typical MVP take?",
          answer: "Two to four weeks for a focused scope. Larger work is scheduled after validation. We ship working features fast so you can test with real users and make informed decisions."
        },
        {
          question: "How fast can we start?",
          answer: "Usually within 1 week. After our discovery call, we typically kick off within a few days. No long sales cycles or bureaucracy."
        },
        {
          question: "What tools do you use?",
          answer: "Lovable, GPT, Cursor. We also use n8n, Supabase, and other proven tools when they fit your needs. We focus on reliable, cost-effective solutions, not bleeding-edge experiments."
        },
        {
          question: "How do you handle scope changes?",
          answer: "We agree on a small backlog and prioritize the most valuable items first. New requests are scheduled for the next cycle or moved into the partnership plan. Flexibility without chaos."
        },
        {
          question: "What if it doesn't work?",
          answer: "We define success metrics upfront and prove value with a small pilot before any big commitment. Most clients see measurable improvements within 2 to 4 weeks. If we're not delivering value, we'll tell you honestly."
        }
      ]
    },
    {
      title: "Ownership & Compliance",
      faqs: [
        {
          question: "Who owns the code?",
          answer: "You do, upon payment. We use private repositories and transfer full ownership to you. No strings attached."
        },
        {
          question: "What about confidentiality and IP?",
          answer: "We sign mutual confidentiality agreements. IP transfers to you on payment. We can work with your security and privacy requirements, including HIPAA and GDPR compliance."
        }
      ]
    },
    {
      title: "Business Support",
      faqs: [
        {
          question: "Do you support fundraising?",
          answer: "Yes. We can shape a concise investor narrative and build a live demo as part of the engagement. Several clients have secured funding using prototypes we built together."
        },
        {
          question: "What happens after the first project?",
          answer: "70% of clients continue working with us. You can either take full ownership and run it yourself, or we can continue as your development partner with ongoing optimization and new features. Totally your choice."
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