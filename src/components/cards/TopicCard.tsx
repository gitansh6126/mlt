"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import type { Topic } from "@/types";
import {
  Brain,
  Target,
  TrendingUp,
  GitBranch,
  SeparatorHorizontal,
  TreePine,
  GitFork,
  Network,
  Layers,
  BarChart3,
  CircleDot,
  Orbit,
  Database,
  type LucideIcon,
  ChevronRight,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Brain,
  Target,
  TrendingUp,
  GitBranch,
  SeparatorHorizontal,
  TreePine,
  GitFork,
  Network,
  Layers,
  BarChart3,
  CircleDot,
  Orbit,
  Database,
};

const difficultyColors = {
  beginner: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800",
  intermediate: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800",
  advanced: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-800",
};

interface TopicCardProps {
  topic: Topic;
  index?: number;
}

export function TopicCard({ topic, index = 0 }: TopicCardProps) {
  const Icon = iconMap[topic.icon] || Brain;
  const progress = topic.status === "completed" ? 100 : topic.status === "in-progress" ? 50 : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Link
        href={`/topics/${topic.slug}`}
        className={cn(
          "group relative flex items-start gap-4 rounded-xl border border-border bg-card p-5",
          "hover:shadow-md hover:border-primary/20 transition-all duration-300"
        )}
      >
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary">
          <Icon className="h-5 w-5 text-foreground" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-medium text-sm truncate">{topic.title}</h3>
            <Badge variant="outline" className={cn("text-[10px] px-1.5 py-0", difficultyColors[topic.difficulty])}>
              {topic.difficulty}
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground line-clamp-1">{topic.description}</p>
          {progress > 0 && (
            <Progress value={progress} className="mt-2 h-1.5" />
          )}
        </div>
        <ChevronRight className="h-4 w-4 text-muted-foreground mt-2 group-hover:translate-x-0.5 transition-transform" />
      </Link>
    </motion.div>
  );
}
