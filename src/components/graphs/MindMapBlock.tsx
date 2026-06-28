"use client";

import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Brain } from "lucide-react";

interface MindMapBlockProps {
  title?: string;
  className?: string;
  height?: string;
}

export function MindMapBlock({ title, className, height = "h-80" }: MindMapBlockProps) {
  return (
    <Card className={cn("overflow-hidden", className)}>
      {title && (
        <div className="flex items-center gap-2 px-5 py-3 border-b border-border">
          <Brain className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium">{title}</span>
        </div>
      )}
      <div
        className={cn(
          "flex flex-col items-center justify-center bg-muted/30",
          height
        )}
      >
        <div className="flex flex-col items-center gap-3 text-muted-foreground">
          <Brain className="h-8 w-8" />
          <p className="text-sm">Interactive mind map ready</p>
        </div>
      </div>
    </Card>
  );
}
