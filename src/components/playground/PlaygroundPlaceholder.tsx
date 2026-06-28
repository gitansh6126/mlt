"use client";

import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Play, RotateCcw, Code, Info } from "lucide-react";

interface PlaygroundPlaceholderProps {
  title?: string;
  className?: string;
}

export function PlaygroundPlaceholder({ title, className }: PlaygroundPlaceholderProps) {
  return (
    <div className={cn("grid grid-cols-1 lg:grid-cols-3 gap-4", className)}>
      <div className="lg:col-span-2">
        <Card className="h-96 flex items-center justify-center bg-muted/30">
          <div className="flex flex-col items-center gap-3 text-muted-foreground">
            <Play className="h-10 w-10" />
            <p className="text-sm font-medium">{title || "Visualization Area"}</p>
            <p className="text-xs text-muted-foreground/60">Interactive visualization coming soon</p>
          </div>
        </Card>
      </div>
      <div className="space-y-4">
        <Card className="p-5">
          <h3 className="text-sm font-medium mb-4">Controls</h3>
          <div className="space-y-4">
            <div>
              <label className="text-xs text-muted-foreground mb-2 block">Learning Rate</label>
              <Slider defaultValue={[0.1]} max={1} step={0.01} />
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-2 block">Epochs</label>
              <Slider defaultValue={[100]} max={1000} step={10} />
            </div>
            <div className="flex gap-2 pt-2">
              <Button size="sm" className="flex-1 gap-1.5">
                <Play className="h-3.5 w-3.5" />
                Run
              </Button>
              <Button size="sm" variant="outline" className="gap-1.5">
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </Button>
            </div>
          </div>
        </Card>
        <Card className="p-5">
          <div className="flex items-center gap-2 mb-3">
            <Code className="h-4 w-4 text-muted-foreground" />
            <h3 className="text-sm font-medium">Code</h3>
          </div>
          <div className="rounded-lg bg-muted p-3 font-mono text-xs text-muted-foreground">
            <p>// Code panel coming soon</p>
          </div>
        </Card>
        <Card className="p-5">
          <div className="flex items-start gap-2">
            <Info className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
            <p className="text-xs text-muted-foreground leading-relaxed">
              Adjust parameters and click Run to see the algorithm in action.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
