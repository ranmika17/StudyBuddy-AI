import { useEffect, useState, useRef } from "react"
import { Users, BookOpen, TrendingUp, Award } from "lucide-react"

interface StatItem {
  icon: React.ElementType
  value: number
  suffix: string
  label: string
  color: string
   
}

const stats: StatItem[] = [
  {
    icon: Users,
    value: 10000,
    suffix: "+",
    label: "Active Students",
    color: "text-blue-500"
  },
  {
    icon: BookOpen,
    value: 50000,
    suffix: "+",
    label: "Study Plans Created",
    color: "text-purple-500"
  },
  {
    icon: TrendingUp,
    value: 95,
    suffix: "%",
    label: "Success Rate",
    color: "text-green-500"
  },
  {
    icon: Award,
    value: 1000,
    suffix: "+",
    label: "Achievements Unlocked",
    color: "text-orange-500"
  }
]

function AnimatedCounter({ value, suffix, duration = 2000 }: { value: number; suffix: string; duration?: number }) {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return

    let startTime: number
    let animationFrame: number

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)
      
      const easeOutCubic = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(easeOutCubic * value))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [isVisible, value, duration])
  
  return (
    <div ref={ref} className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary leading-tigh">
      {count.toLocaleString()}{suffix}
    </div>
  )
}

export function StatsSection() {
  return (
    <section id="stats" className="py-20 bg-gradient-card relative overflow-hidden ">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, hsl(217 91% 60%) 0%, transparent 50%),
                            radial-gradient(circle at 75% 75%, hsl(264 83% 58%) 0%, transparent 50%)`
        }} />
      </div>

      <div className="container mx-auto px-4 relative">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-in">
            Trusted by Students
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary font-extrabold leading-tight "> Worldwide</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto animate-slide-up">
            Join thousands of students who have transformed their learning experience with StudyMate AI
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="text-center group hover-lift"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="animate-bounce-in">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-primary/10 flex items-center justify-center group-hover:bg-gradient-primary/20 transition-all duration-300">
                  <stat.icon className={`h-8 w-8 ${stat.color} group-hover:scale-110 transition-transform duration-300`} />
                </div>
                
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                
                <p className="text-muted-foreground font-medium mt-2 group-hover:text-foreground transition-colors duration-300">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}