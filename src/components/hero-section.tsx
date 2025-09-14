import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, Brain, Zap, Star } from "lucide-react"
import { Link } from "react-router-dom"

export function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Dynamic Animated Background */}
      
      
      {/* Overlay */}
      <div className="absolute inset-0 z-10 bg-background/60 dark:bg-background/80" />
      
      {/* Floating Elements */}
      <div className="absolute inset-0 z-20">
        <div className="absolute top-1/4 left-1/4 w-6 h-6 bg-primary/30 rounded-full animate-float opacity-60" />
        <div className="absolute top-1/3 right-1/3 w-4 h-4 bg-secondary/40 rounded-full animate-float opacity-50" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-1/3 left-1/3 w-3 h-3 bg-primary/50 rounded-full animate-float opacity-40" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 right-1/4 w-8 h-8 bg-accent/20 rounded-full animate-float opacity-30" style={{ animationDelay: '0.5s' }} />
        <div className="absolute bottom-1/4 right-1/3 w-5 h-5 bg-secondary/30 rounded-full animate-float opacity-60" style={{ animationDelay: '1.5s' }} />
        
        {/* Glowing Orbs */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-primary rounded-full blur-xl animate-pulse-glow opacity-20" />
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-gradient-secondary rounded-full blur-2xl animate-pulse-glow opacity-15" style={{ animationDelay: '2s' }} />
      </div>

      <div className="container mx-auto px-4 relative z-30 text-center">
        <div className="max-w-5xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-gradient-primary/10 text-primary px-6 py-3 rounded-full text-sm font-medium mb-8 animate-bounce-in border border-primary/20 hover-glow">
            <Sparkles className="h-4 w-4 animate-pulse" />
            <span>Next-Generation AI Learning Platform</span>
            <Star className="h-4 w-4 animate-pulse" />
          </div>
          {/* Main Title with gradient text */}
<h1 className="text-6xl md:text-8xl font-bold mb-8 animate-slide-up">
  <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary leading-tight">
    StudyMate AI
  </span>
  <br />
  <span className="text-foreground text-4xl md:text-6xl">
    Your Personalized Study Buddy
  </span>
</h1>

          
          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-4xl mx-auto leading-relaxed animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Experience the future of learning with our advanced AI companion. Get personalized study plans, instant help, and adaptive guidance that evolves with your unique learning style.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-bounce-in" style={{ animationDelay: '0.4s' }}>
            <Button 
              asChild 
              size="lg" 
              className="bg-gradient-primary hover:shadow-glow transition-all duration-300 text-xl px-10 py-7 hover-ripple rounded-xl shadow-primary"
            >
              <Link to="/auth" className="flex items-center gap-3">
                <Brain className="h-6 w-6" />
                Start Learning Now
                <ArrowRight className="h-6 w-6" />
              </Link>
            </Button>
            
            <Button 
              variant="outline" 
              size="lg" 
              className="text-xl px-10 py-7 hover-lift border-2 hover:border-primary rounded-xl hover:bg-gradient-primary/5"
              onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <Zap className="h-5 w-5 mr-2" />
              Explore Features
            </Button>
          </div>
          
          {/* Trust Indicators */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mt-16 text-muted-foreground animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <div className="flex items-center gap-3 hover-glow p-3 rounded-lg">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
              <span className="font-medium">AI-Powered Learning</span>
            </div>
            <div className="flex items-center gap-3 hover-glow p-3 rounded-lg">
              <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse" />
              <span className="font-medium">Personalized Study Plans</span>
            </div>
            <div className="flex items-center gap-3 hover-glow p-3 rounded-lg">
              <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse" />
              <span className="font-medium">24/7 Study Support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}