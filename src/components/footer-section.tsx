import { Link } from "react-router-dom"
import { Brain, Youtube, Github, Instagram, Mail, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

export function FooterSection() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    Product: [
      { label: "Features", href: "#features" },
      { label: "Chat Interface", href: "/chat" },
      { label: "Study Plans", href: "/chat" },
      { label: "Progress Tracking", href: "/chat" }
    ],
    Creator: [
      { label: "About ", href: "https://ranmika17.github.io/index.html#about" },
      { label: "Portfoilio", href: "https://ranmika17.github.io/" },
      { label: "Blog", href: "https://ranmika17.github.io/blog.html" },
      { label: "Press", href: "#" }
    ],
    Resources: [
      { label: "Documentation", href: "#" },
      { label: "Help Center", href: "#" },
      { label: "Community", href: "#" },
      { label: "API", href: "#" }
    ],
    Legal: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Cookie Policy", href: "#" },
      { label: "GDPR", href: "#" }
    ]
  }

  const socialLinks = [
    { icon: Youtube, href: "https://www.youtube.com/@RanmikaKalhan-h9m", label: "Youtube" },
    { icon: Github, href: "https://github.com/ranmika17", label: "GitHub" },
    { icon: Instagram, href: "https://www.instagram.com", label: "Instagram" },
    { icon: Mail, href: "https://ranmikakalhan17@gmail.com", label: "Email" }
  ]

  return (
    <footer className="bg-card border-t border-border/50 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-primary rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-secondary rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      </div>

      <div className="container mx-auto px-4 py-16 relative">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center shadow-primary">
                <Brain className="h-7 w-7 text-white" />
              </div>
              <span className="font-bold text-2xl bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary leading-tight bg-clip-text text-transparent">
                StudyMate AI
              </span>
            </div>
            
            <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
              Empowering students worldwide with AI-driven personalized learning experiences. 
              Transform your study journey with intelligent guidance and adaptive learning plans.
            </p>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <Button
                  key={social.label}
                  variant="ghost"
                  size="icon"
                  className="hover-glow rounded-full"
                  asChild
                >
                  <a href={social.href} aria-label={social.label}>
                    <social.icon className="h-5 w-5" />
                  </a>
                </Button>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {Object.entries(footerLinks).map(([category, links]) => (
                <div key={category}>
                  <h3 className="font-semibold text-foreground mb-4 text-lg">
                    {category}
                  </h3>
                  <ul className="space-y-3">
                    {links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="text-muted-foreground hover:text-primary transition-colors duration-200 hover:underline"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="bg-gradient-card rounded-2xl p-8 mb-12 border border-border/50 hover-lift">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">
              Stay Updated with StudyMate AI
            </h3>
            <p className="text-muted-foreground mb-6">
              Get the latest features, study tips, and AI-powered learning insights delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button className="bg-gradient-primary hover-ripple px-8 py-3">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/50">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <span>© {currentYear} StudyMate AI Made by Ranmika Kalhan</span>
              
              <span>for students everywhere.</span>
            </div>
            
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <span>Powered by Ranmika Kalhan</span>
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>Status: All systems operational</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}