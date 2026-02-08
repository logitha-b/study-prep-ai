import { useNavigate } from "react-router-dom";
import { DomainCard } from "@/components/ui/domain-card";
import { 
  Code2, 
  Globe, 
  Database, 
  Brain, 
  Cpu, 
  Users 
} from "lucide-react";

const domains = [
  {
    id: "software-dev",
    title: "Software Development",
    description: "Data structures, algorithms, system design, and programming paradigms",
    icon: Code2,
    gradient: "primary" as const,
  },
  {
    id: "web-dev",
    title: "Web Development",
    description: "Frontend, backend, APIs, frameworks, and web technologies",
    icon: Globe,
    gradient: "secondary" as const,
  },
  {
    id: "data-science",
    title: "Data Science",
    description: "Statistics, machine learning, data analysis, and visualization",
    icon: Database,
    gradient: "accent" as const,
  },
  {
    id: "ai-ml",
    title: "AI / Machine Learning",
    description: "Deep learning, neural networks, NLP, and AI applications",
    icon: Brain,
    gradient: "success" as const,
  },
  {
    id: "core-cs",
    title: "Core Computer Science",
    description: "Operating systems, DBMS, networking, and computer architecture",
    icon: Cpu,
    gradient: "primary" as const,
  },
  {
    id: "non-technical",
    title: "Non-Technical Roles",
    description: "Business analysis, management, marketing, and consulting",
    icon: Users,
    gradient: "accent" as const,
  },
];

export function DomainSelection() {
  const navigate = useNavigate();

  return (
    <div className="space-y-8">
      <div className="text-center animate-slide-up">
        <h2 className="font-display text-3xl font-bold text-foreground mb-3">
          Choose Your Domain
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Select the interview domain you want to practice. Our AI will adapt questions based on your chosen specialization.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {domains.map((domain, index) => (
          <div
            key={domain.id}
            className="animate-slide-up"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <DomainCard
              title={domain.title}
              description={domain.description}
              icon={domain.icon}
              gradient={domain.gradient}
              onClick={() => navigate(`/placements/interview/${domain.id}`)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
