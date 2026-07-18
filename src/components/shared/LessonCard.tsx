import React from "react";
import { PlayCircle, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface LessonCardProps {
  title: string;
  duration: string;
  isCompleted?: boolean;
  isActive?: boolean;
}

export function LessonCard({ title, duration, isCompleted, isActive }: LessonCardProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-4 p-4 rounded-md border bg-card text-card-foreground transition-colors hover:bg-accent hover:text-accent-foreground cursor-pointer",
        isActive && "border-primary bg-primary/5"
      )}
    >
      <div className="flex-shrink-0">
        {isCompleted ? (
          <CheckCircle className="h-5 w-5 text-primary" />
        ) : (
          <PlayCircle className={cn("h-5 w-5", isActive ? "text-primary" : "text-muted-foreground")} />
        )}
      </div>
      <div className="flex-1 space-y-1">
        <p className={cn("text-sm font-medium leading-none", isActive && "text-primary")}>{title}</p>
        <p className="text-xs text-muted-foreground">{duration}</p>
      </div>
    </div>
  );
}
