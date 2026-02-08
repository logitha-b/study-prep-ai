import { Layout } from "@/components/layout/Layout";
import { useNavigate } from "react-router-dom";
import { DomainCard } from "@/components/ui/domain-card";
import { 
  Brain, 
  Mic, 
  PenLine,
  Calculator,
  Lightbulb,
  MessageSquare
} from "lucide-react";

const practiceModules = [
  {
    id: "aptitude",
    title: "Aptitude Practice",
    description: "Timed quantitative, logical, and verbal ability questions with instant scoring",
    icon: Calculator,
    gradient: "primary" as const,
    route: "/practice/aptitude",
  },
  {
    id: "speaking",
    title: "Speaking Assessment",
    description: "Practice speaking with AI-powered feedback on grammar, pace, and confidence",
    icon: Mic,
    gradient: "accent" as const,
    route: "/practice/speaking",
  },
  {
    id: "writing",
    title: "Writing Evaluation",
    description: "Write essays and get detailed feedback on grammar, vocabulary, and structure",
    icon: PenLine,
    gradient: "success" as const,
    route: "/practice/writing",
  },
  {
    id: "revision",
    title: "Flip-Card Revision",
    description: "Review weak concepts with interactive flip-cards and quick explanations",
    icon: Lightbulb,
    gradient: "secondary" as const,
    route: "/practice/revision",
  },
];

const Practice = () => {
  const navigate = useNavigate();

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12 animate-slide-up">
          <span className="inline-block px-4 py-1 rounded-full text-sm font-medium gradient-primary text-primary-foreground mb-4">
            Skill Development
          </span>
          <h1 className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Practice <span className="text-gradient">Modules</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Sharpen your skills with our comprehensive practice modules. 
            Each module provides AI-powered feedback to help you improve.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {practiceModules.map((module, index) => (
            <div
              key={module.id}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <DomainCard
                title={module.title}
                description={module.description}
                icon={module.icon}
                gradient={module.gradient}
                onClick={() => navigate(module.route)}
              />
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Practice;
