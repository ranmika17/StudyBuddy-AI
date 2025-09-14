import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Brain, BookOpen, Target, TrendingUp, Clock, Users, Sparkles, Zap, Award, Shield, Globe, Lightbulb } from "lucide-react"
import { Link } from "react-router-dom"

const features = [
  {
    icon: Brain,
    title: "Advanced AI Assistant",
    description: "Powered by cutting-edge AI technology that understands your learning style and adapts to help you succeed.",
    gradient: "from-blue-500 to-purple-600",
    highlight: "Most Popular"
  },
  {
    icon: BookOpen,
    title: "Personalized Study Plans",
    description: "Dynamic study schedules that evolve with your progress, ensuring optimal learning efficiency.",
    gradient: "from-purple-500 to-pink-600"
  },
  {
    icon: Target,
    title: "Smart Goal Setting",
    description: "Set, track, and achieve your academic goals with AI-driven insights and milestone tracking.",
    gradient: "from-green-500 to-teal-600"
  },
  {
    icon: TrendingUp,
    title: "Progress Analytics",
    description: "Comprehensive learning analytics with visual insights to understand your academic journey.",
    gradient: "from-orange-500 to-red-600"
  },
  {
    icon: Clock,
    title: "Intelligent Reminders",
    description: "Smart notifications that adapt to your schedule and optimize your study time efficiency.",
    gradient: "from-teal-500 to-blue-600"
  },
  {
    icon: Users,
    title: "Collaborative Learning",
    description: "Connect with study groups and engage in collaborative learning experiences worldwide.",
    gradient: "from-indigo-500 to-purple-600"
  },
  {
    icon: Lightbulb,
    title: "Instant Problem Solving",
    description: "Get immediate help with complex problems through step-by-step AI-guided explanations.",
    gradient: "from-yellow-500 to-orange-600",
    highlight: "New"
  },
  {
    icon: Shield,
    title: "Privacy & Security",
    description: "Your learning data is protected with enterprise-grade security and privacy measures.",
    gradient: "from-gray-500 to-blue-600"
  },
  {
    icon: Globe,
    title: "Multi-Language Support",
    description: "Learn in your preferred language with support for 50+ languages and regional content.",
    gradient: "from-cyan-500 to-blue-600"
  }
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-gradient-card relative overflow-hidden">
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-96 h-96 bg-gradient-primary rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-gradient-secondary rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-hero rounded-full blur-3xl animate-pulse-glow" />
      </div>

      <div className="container mx-auto px-4 relative">
        <div className="text-center mb-20">
          {/* Section Badge */}
          <div className="inline-flex items-center gap-2 bg-gradient-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6 animate-bounce-in border border-primary/20">
            <Sparkles className="h-4 w-4" />
            <span>Revolutionary Features</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
            Next-Generation
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary leading-tightbg-gradient-primary bg-clip-text text-transparent"> Learning Platform</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto animate-slide-up leading-relaxed">
            Experience the future of education with our comprehensive suite of AI-powered tools 
            designed to revolutionize how you learn, study, and achieve academic excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <Card 
              key={feature.title} 
              className="border-0 shadow-card hover:shadow-glow transition-all duration-500 hover:-translate-y-3 bg-card/90 backdrop-blur-sm animate-fade-in group hover-lift relative overflow-hidden"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Highlight Badge */}
              {feature.highlight && (
                <div className="absolute top-4 right-4 z-10">
                  <div className="bg-gradient-primary text-white text-xs px-2 py-1 rounded-full font-medium animate-pulse">
                    {feature.highlight}
                  </div>
                </div>
              )}
              
              {/* Card Background Glow */}
              <div className="absolute inset-0 bg-gradient-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <CardContent className="p-8 relative z-10">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} p-4 mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 relative`}>
                  <feature.icon className="h-8 w-8 text-white" />
                  <div className="absolute inset-0 rounded-2xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                
                <h3 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors duration-300">
                  {feature.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed group-hover:text-foreground/80 transition-colors duration-300">
                  {feature.description}
                </p>
                
                {/* Animated Underline */}
                <div className="w-0 h-0.5 bg-gradient-primary mt-4 group-hover:w-full transition-all duration-500" />
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Enhanced CTA Section */}
        <div className="text-center bg-gradient-card rounded-3xl p-12 border border-border/50 hover-lift animate-bounce-in shadow-card">
          <div className="max-w-2xl mx-auto">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-gradient-primary rounded-2xl flex items-center justify-center shadow-glow animate-float">
                <Zap className="h-10 w-10 text-white" />
              </div>
            </div>
            
            <h3 className="text-3xl font-bold mb-4">
              Ready to Transform Your Learning?
            </h3>
            <p className="text-lg text-muted-foreground mb-8">
              Join thousands of students who have already revolutionized their study experience with StudyMate AI.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                asChild 
                size="lg" 
                className="bg-gradient-primary hover:shadow-glow transition-all duration-300 text-lg px-10 py-6 hover-ripple rounded-xl"
              >
                <Link to="/chat" className="flex items-center gap-3">
                  <Brain className="h-5 w-5" />
                  Start Your Journey
                  <Sparkles className="h-5 w-5" />
                </Link>
              </Button>
              
              <Button 
                variant="outline" 
                size="lg" 
                className="text-lg px-10 py-6 hover-lift border-2 hover:border-primary rounded-xl"
                onClick={() => document.getElementById('stats')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <Award className="h-5 w-5 mr-2" />
                View Success Stories
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}