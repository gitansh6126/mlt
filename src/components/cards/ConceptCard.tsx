"use client";

import { cn } from "@/lib/utils";
import { Lightbulb } from "lucide-react";

interface ConceptCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  className?: string;
}

export function ConceptCard({ title, description, icon, className }: ConceptCardProps) {
  return (
    <div
      className={cn(
        "flex items-start gap-4 rounded-xl border border-border bg-card p-5",
        "hover:shadow-sm transition-shadow",
        className
      )}
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
        {icon || <Lightbulb className="h-5 w-5" />}
      </div>
      <div>
        <h4 className="font-medium text-sm mb-1">{title}</h4>
        <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
