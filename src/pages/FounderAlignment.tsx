import Navbar from "@/components/Navbar";
import FounderAlignmentForm from "@/components/FounderAlignmentForm";

const FounderAlignment = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <section className="px-6 bg-white pt-28 md:pt-36 pb-16">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-6 text-foreground">
            <span className="bg-gradient-aurora bg-clip-text text-transparent">Founder Alignment Questions</span>
          </h1>
          <p className="font-body text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            This is a free reflective exercise. Fill it out to receive personalised insights and one small piece of advice from us. The aim is to help you better understand your current stage, challenges, and goals.
          </p>
        </div>
        <div className="max-w-5xl mx-auto mt-10">
          <FounderAlignmentForm />
        </div>
      </section>
    </main>
  );
};

export default FounderAlignment;


