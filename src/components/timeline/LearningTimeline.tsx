"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, Eye, Sliders, FileText, GraduationCap, CheckCircle2, Lock, ArrowRight } from "lucide-react";

export type StageStatus = "locked" | "available" | "in-progress" | "completed";

export interface TimelineStage {
  id: string;
  label: string;
  description: string;
  icon: React.ReactNode;
  status: StageStatus;
  href?: string;
}

const stageIcons: Record<string, React.ReactNode> = {
  watch: <Play className="h-4 w-4" />,
  visualize: <Eye className="h-4 w-4" />,
  experiment: <Sliders className="h-4 w-4" />,
  practice: <FileText className="h-4 w-4" />,
  pyqs: <GraduationCap className="h-4 w-4" />,
  mastered: <CheckCircle2 className="h-4 w-4" />,
};

interface LearningTimelineProps {
  stages: TimelineStage[];
  onStageClick?: (stageId: string) => void;
  className?: string;
}

export function LearningTimeline({ stages, onStageClick, className }: LearningTimelineProps) {
  const [activeStage, setActiveStage] = useState<string | null>(null);

  const handleClick = (stage: TimelineStage) => {
    if (stage.status === "locked") return;
    setActiveStage(stage.id);
    onStageClick?.(stage.id);
  };

  return (
    <div className={cn("relative", className)}>
      <div className="flex items-start justify-between gap-2 overflow-x-auto pb-4">
        {stages.map((stage, index) => {
          const isActive = activeStage === stage.id;
          const isCompleted = stage.status === "completed";
          const isAvailable = stage.status === "available" || stage.status === "in-progress";

          return (
            <div key={stage.id} className="flex flex-col items-center min-w-[80px]">
              <div className="flex items-center w-full">
                <button
                  onClick={() => handleClick(stage)}
                  disabled={stage.status === "locked"}
                  className={cn(
                    "relative flex flex-col items-center gap-2 group",
                    stage.status === "locked" ? "cursor-not-allowed opacity-40" : "cursor-pointer"
                  )}
                >
                  <motion.div
                    whileHover={isAvailable ? { scale: 1.1 } : undefined}
                    className={cn(
                      "flex h-12 w-12 items-center justify-center rounded-full border-2 transition-all duration-300",
                      isCompleted && "border-emerald-500 bg-emerald-500/10",
                      isActive && "border-primary bg-primary/10 shadow-lg shadow-primary/20",
                      isAvailable && !isCompleted && !isActive && "border-border bg-card hover:border-primary/50",
                      stage.status === "locked" && "border-border/50 bg-muted/30"
                    )}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                    ) : stage.status === "locked" ? (
                      <Lock className="h-4 w-4 text-muted-foreground/40" />
                    ) : (
                      <span className={cn(isActive ? "text-primary" : "text-muted-foreground")}>
                        {stageIcons[stage.id] || stage.icon}
                      </span>
                    )}
                  </motion.div>
                  <div className="text-center">
                    <p className={cn(
                      "text-xs font-medium whitespace-nowrap",
                      isCompleted && "text-emerald-500",
                      isActive && "text-primary",
                      !isCompleted && !isActive && "text-muted-foreground"
                    )}>
                      {stage.label}
                    </p>
                    <p className="text-[10px] text-muted-foreground/60 mt-0.5 max-w-[80px] leading-tight">
                      {stage.description}
                    </p>
                  </div>
                </button>
                {index < stages.length - 1 && (
                  <div className={cn(
                    "h-[2px] flex-1 mx-2 mt-[-24px]",
                    isCompleted ? "bg-emerald-500/30" : "bg-border"
                  )} />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function createDefaultStages(currentStatuses: Record<string, StageStatus>): TimelineStage[] {
  return [
    { id: "watch", label: "Watch", description: "Video explanation", icon: stageIcons.watch, status: currentStatuses.watch || "available" },
    { id: "visualize", label: "Visualize", description: "Interactive demo", icon: stageIcons.visualize, status: currentStatuses.visualize || "locked" },
    { id: "experiment", label: "Experiment", description: "Play with params", icon: stageIcons.experiment, status: currentStatuses.experiment || "locked" },
    { id: "practice", label: "Practice", description: "Test yourself", icon: stageIcons.practice, status: currentStatuses.practice || "locked" },
    { id: "pyqs", label: "PYQs", description: "Exam questions", icon: stageIcons.pyqs, status: currentStatuses.pyqs || "locked" },
    { id: "mastered", label: "Mastered", description: "Topic complete", icon: stageIcons.mastered, status: currentStatuses.mastered || "locked" },
  ];
}
