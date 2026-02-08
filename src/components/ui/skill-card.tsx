import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface SkillCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  score?: number;
  status?: "strong" | "average" | "needs-improvement";
  onClick?: () => void;
  className?: string;
}

export function SkillCard({
  title,
  description,
  icon: Icon,
  score,
  status,
  onClick,
  className,
}: SkillCardProps) {
  const statusColors = {
    strong: "border-success/30 bg-success/5",
    average: "border-warning/30 bg-warning/5",
    "needs-improvement": "border-destructive/30 bg-destructive/5",
  };

  const statusLabels = {
    strong: { text: "Strong", class: "text-success bg-success/10" },
    average: { text: "Average", class: "text-warning bg-warning/10" },
    "needs-improvement": { text: "Needs Improvement", class: "text-destructive bg-destructive/10" },
  };

  return (
    <div
      onClick={onClick}
      className={cn(
        "group relative overflow-hidden rounded-xl border bg-card p-6 shadow-card transition-all duration-300 hover:shadow-lg hover:-translate-y-1",
        onClick && "cursor-pointer",
        status && statusColors[status],
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <div className="gradient-primary rounded-lg p-3 shadow-md group-hover:shadow-glow transition-shadow duration-300">
            <Icon className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h3 className="font-display font-semibold text-lg text-foreground">{title}</h3>
            <p className="text-sm text-muted-foreground mt-1">{description}</p>
          </div>
        </div>
        {score !== undefined && (
          <div className="text-right">
            <p className="font-display font-bold text-2xl text-foreground">{score}</p>
            <p className="text-xs text-muted-foreground">/ 100</p>
          </div>
        )}
      </div>
      {status && (
        <div className="mt-4">
          <span className={cn("text-xs font-medium px-2 py-1 rounded-full", statusLabels[status].class)}>
            {statusLabels[status].text}
          </span>
        </div>
      )}
    </div>
  );
}
