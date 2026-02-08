import { useState } from "react";
import { cn } from "@/lib/utils";
import { RotateCcw } from "lucide-react";

interface FlipCardProps {
  front: string;
  back: string;
  category?: string;
  className?: string;
}

export function FlipCard({ front, back, category, className }: FlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      className={cn("perspective-1000 cursor-pointer", className)}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div
        className={cn(
          "relative w-full h-64 transition-transform duration-500 transform-style-3d",
          isFlipped && "rotate-y-180"
        )}
        style={{
          transformStyle: "preserve-3d",
          transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* Front */}
        <div
          className="absolute inset-0 w-full h-full rounded-xl border bg-card shadow-card p-6 flex flex-col justify-center items-center text-center"
          style={{ backfaceVisibility: "hidden" }}
        >
          {category && (
            <span className="absolute top-4 left-4 px-2 py-1 rounded-full text-xs font-medium gradient-primary text-primary-foreground">
              {category}
            </span>
          )}
          <p className="text-lg font-medium text-foreground">{front}</p>
          <p className="text-xs text-muted-foreground mt-4 flex items-center gap-1">
            <RotateCcw className="h-3 w-3" />
            Click to flip
          </p>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 w-full h-full rounded-xl border gradient-primary p-6 flex flex-col justify-center items-center text-center"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <p className="text-sm text-primary-foreground leading-relaxed">{back}</p>
        </div>
      </div>
    </div>
  );
}
