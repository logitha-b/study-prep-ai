import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface DomainCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  gradient?: "primary" | "secondary" | "accent" | "success";
  onClick?: () => void;
  className?: string;
}

export function DomainCard({
  title,
  description,
  icon: Icon,
  gradient = "primary",
  onClick,
  className,
}: DomainCardProps) {
  const gradients = {
    primary: "gradient-primary",
    secondary: "bg-secondary",
    accent: "gradient-accent",
    success: "gradient-success",
  };

  return (
    <div
      onClick={onClick}
      className={cn(
        "group relative overflow-hidden rounded-2xl border bg-card p-6 shadow-card transition-all duration-300 hover:shadow-xl hover:-translate-y-2 cursor-pointer",
        className
      )}
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5" />
      </div>
      <div className="relative z-10">
        <div className={cn("w-14 h-14 rounded-xl flex items-center justify-center shadow-lg mb-4", gradients[gradient])}>
          <Icon className="h-7 w-7 text-primary-foreground" />
        </div>
        <h3 className="font-display font-semibold text-xl text-foreground mb-2 group-hover:text-gradient transition-all">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
