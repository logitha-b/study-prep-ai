import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { ProgressRing } from "@/components/ui/progress-ring";
import { SkillCard } from "@/components/ui/skill-card";
import { 
  GraduationCap, 
  Target, 
  BarChart3, 
  Sparkles,
  ArrowRight,
  BookOpen,
  Brain,
  PenLine,
  Mic
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden gradient-hero py-20 lg:py-32">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0aDR2MWgtNHpNNDAgMzBoNHYxaC00ek0zNiAyNmg0djFoLTR6TTQwIDIyaDR2MWgtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-50" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-primary-foreground text-sm mb-6">
                <Sparkles className="h-4 w-4" />
                AI-Powered Learning Platform
              </div>
              
              <h1 className="font-display text-4xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
                Ace Your Placements with{" "}
                <span className="text-secondary">StudyBuddy</span>
              </h1>
              
              <p className="text-lg text-primary-foreground/80 mb-8 leading-relaxed max-w-xl">
                Comprehensive placement preparation with AI-driven interviews, aptitude tests, 
                speaking assessments, and personalized learning paths.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Button 
                  onClick={() => navigate("/placements")}
                  size="lg"
                  className="bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-lg hover:shadow-xl transition-all"
                >
                  Start Preparing
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
                <Button 
                  onClick={() => navigate("/dashboard")}
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                >
                  View Dashboard
                </Button>
              </div>
            </div>

            <div className="hidden lg:flex justify-center animate-float">
              <div className="relative">
                <div className="absolute inset-0 gradient-primary rounded-full blur-3xl opacity-30" />
                <ProgressRing 
                  progress={75} 
                  size={280} 
                  strokeWidth={16}
                  label="Readiness"
                  sublabel="Score"
                  className="relative z-10"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Everything You Need to{" "}
              <span className="text-gradient">Succeed</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our comprehensive platform covers all aspects of placement preparation, 
              from technical interviews to soft skills development.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: GraduationCap,
                title: "Interview Practice",
                description: "Domain-specific technical and HR interview simulations",
                onClick: () => navigate("/placements"),
              },
              {
                icon: Brain,
                title: "Aptitude Tests",
                description: "Timed quantitative, logical, and verbal practice",
                onClick: () => navigate("/practice"),
              },
              {
                icon: Mic,
                title: "Speaking Skills",
                description: "AI-powered speech analysis and feedback",
                onClick: () => navigate("/practice"),
              },
              {
                icon: PenLine,
                title: "Writing Evaluation",
                description: "Essay and answer writing with detailed feedback",
                onClick: () => navigate("/practice"),
              },
            ].map((feature) => (
              <SkillCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                onClick={feature.onClick}
                className="animate-slide-up"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { value: "500+", label: "Practice Questions" },
              { value: "6", label: "Interview Domains" },
              { value: "AI", label: "Powered Feedback" },
              { value: "100%", label: "Free to Use" },
            ].map((stat, index) => (
              <div 
                key={stat.label}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <p className="font-display text-4xl lg:text-5xl font-bold text-gradient mb-2">
                  {stat.value}
                </p>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="gradient-primary rounded-3xl p-12 text-center shadow-glow animate-slide-up">
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-primary-foreground mb-4">
              Ready to Start Your Journey?
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
              Begin your placement preparation today and track your progress with our comprehensive dashboard.
            </p>
            <Button 
              onClick={() => navigate("/placements")}
              size="lg"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 shadow-lg"
            >
              Get Started Now
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
