"use client";

import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";

interface MathBlockProps {
  children: React.ReactNode;
  title?: string;
  className?: string;
}

export function MathBlock({ children, title, className }: MathBlockProps) {
  return (
    <Card className={cn("p-5 overflow-x-auto", className)}>
      {title && (
        <p className="text-sm font-medium text-muted-foreground mb-3">{title}</p>
      )}
      <div className="text-base leading-relaxed font-mono">
        {children}
      </div>
    </Card>
  );
}
