"use client";

import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Eye, Play, Code } from "lucide-react";
import { Button } from "@/components/ui/button";

interface VisualizationPlaceholderProps {
  title: string;
  description?: string;
  className?: string;
  height?: string;
}

export function VisualizationPlaceholder({
  title,
  description,
  className,
  height = "h-96",
}: VisualizationPlaceholderProps) {
  return (
    <Card className={cn("overflow-hidden", className)}>
      <div className="flex items-center justify-between px-5 py-3 border-b border-border">
        <div className="flex items-center gap-2">
          <Eye className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium">{title}</span>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="sm" className="h-8 gap-1.5 text-xs">
            <Play className="h-3 w-3" />
            Run
          </Button>
          <Button variant="ghost" size="sm" className="h-8 gap-1.5 text-xs">
            <Code className="h-3 w-3" />
            Code
          </Button>
        </div>
      </div>
      <div
        className={cn(
          "flex flex-col items-center justify-center bg-muted/30",
          height
        )}
      >
        <div className="flex flex-col items-center gap-3 text-muted-foreground">
          <Eye className="h-8 w-8" />
          {description && <p className="text-sm max-w-sm text-center">{description}</p>}
          <p className="text-xs text-muted-foreground/60">Coming soon</p>
        </div>
      </div>
    </Card>
  );
}
