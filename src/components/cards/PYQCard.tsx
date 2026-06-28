"use client";

import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, FileText, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import type { PYQ } from "@/types";
import { Button } from "@/components/ui/button";

const difficultyColors = {
  beginner: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  intermediate: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  advanced: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
};

interface PYQCardProps {
  pyq: PYQ;
}

export function PYQCard({ pyq }: PYQCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary shrink-0">
              <FileText className="h-4 w-4" />
            </div>
            <div>
              <CardTitle className="text-sm font-medium">{pyq.exam}</CardTitle>
              <div className="flex items-center gap-2 text-xs text-muted-foreground mt-0.5">
                <Calendar className="h-3 w-3" />
                <span>{pyq.year}</span>
              </div>
            </div>
          </div>
          <Badge variant="outline" className={cn("text-[10px]", difficultyColors[pyq.difficulty])}>
            {pyq.difficulty}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="pb-4">
        <p className="text-sm leading-relaxed mb-3">{pyq.question}</p>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setExpanded(!expanded)}
          className="text-xs gap-1 h-7 px-2"
        >
          {expanded ? "Hide" : "Show"} solution
          {expanded ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
        </Button>
        {expanded && (
          <div className="mt-3 rounded-lg bg-muted/50 p-4 text-sm leading-relaxed">
            {pyq.solution}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
