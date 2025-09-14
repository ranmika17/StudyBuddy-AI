import { HeroSection } from "@/components/hero-section"
import { FeaturesSection } from "@/components/features-section"
import { StatsSection } from "@/components/stats-section"
import { FooterSection } from "@/components/footer-section"
import { Navigation } from "@/components/navigation"

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-20">
        <HeroSection />
        
        <section id="about" className="py-20 bg-muted/30">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in">
                About <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary leading-tight">StudyMate AI</span>
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed animate-slide-up">
                StudyMate AI represents the future of personalized education, combining advanced artificial intelligence 
                with proven pedagogical methods to create the most effective learning experience possible. Our platform 
                adapts to your unique learning style, pace, and goals to ensure maximum educational impact.
              </p>
            </div>
          </div>
        </section>
        
        <FeaturesSection />
        <StatsSection />
      </main>
      
      <FooterSection />
    </div>
  );
};

export default Index;
