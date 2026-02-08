import { useNavigate, useParams } from "react-router-dom";
import { DomainCard } from "@/components/ui/domain-card";
import { Briefcase, Users, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const domainNames: Record<string, string> = {
  "software-dev": "Software Development",
  "web-dev": "Web Development",
  "data-science": "Data Science",
  "ai-ml": "AI / Machine Learning",
  "core-cs": "Core Computer Science",
  "non-technical": "Non-Technical Roles",
};

export function InterviewTypeSelection() {
  const navigate = useNavigate();
  const { domainId } = useParams();
  const domainName = domainId ? domainNames[domainId] : "Selected Domain";

  return (
    <div className="space-y-8">
      <div className="animate-slide-up">
        <Button
          variant="ghost"
          onClick={() => navigate("/placements")}
          className="mb-4 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Domains
        </Button>
        
        <div className="text-center">
          <span className="inline-block px-4 py-1 rounded-full text-sm font-medium gradient-primary text-primary-foreground mb-4">
            {domainName}
          </span>
          <h2 className="font-display text-3xl font-bold text-foreground mb-3">
            Choose Interview Type
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Select the type of interview you want to practice. Each type focuses on different skills and evaluation criteria.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <div className="animate-slide-up" style={{ animationDelay: "0.1s" }}>
          <DomainCard
            title="Technical Interview"
            description="Practice domain-specific technical questions. Get evaluated on concept understanding, explanation clarity, and problem-solving skills."
            icon={Briefcase}
            gradient="primary"
            onClick={() => navigate(`/placements/interview/${domainId}/technical`)}
          />
        </div>
        <div className="animate-slide-up" style={{ animationDelay: "0.2s" }}>
          <DomainCard
            title="HR Interview"
            description="Practice behavioral and HR questions. Get evaluated on communication, confidence, and answer structure."
            icon={Users}
            gradient="accent"
            onClick={() => navigate(`/placements/interview/${domainId}/hr`)}
          />
        </div>
      </div>
    </div>
  );
}
