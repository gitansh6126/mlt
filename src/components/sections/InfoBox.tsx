"use client";

import { cn } from "@/lib/utils";
import { Info, AlertTriangle, Lightbulb, BookOpen } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const variants = {
  info: {
    icon: Info,
    container: "bg-blue-500/5 border-blue-200 dark:border-blue-900",
    iconColor: "text-blue-600 dark:text-blue-400",
  },
  warning: {
    icon: AlertTriangle,
    container: "bg-amber-500/5 border-amber-200 dark:border-amber-900",
    iconColor: "text-amber-600 dark:text-amber-400",
  },
  tip: {
    icon: Lightbulb,
    container: "bg-emerald-500/5 border-emerald-200 dark:border-emerald-900",
    iconColor: "text-emerald-600 dark:text-emerald-400",
  },
  note: {
    icon: BookOpen,
    container: "bg-violet-500/5 border-violet-200 dark:border-violet-900",
    iconColor: "text-violet-600 dark:text-violet-400",
  },
} as const;

type BoxVariant = keyof typeof variants;

interface InfoBoxProps {
  variant?: BoxVariant;
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export function InfoBox({ variant = "info", title, children, className }: InfoBoxProps) {
  const config = variants[variant];
  const Icon: LucideIcon = config.icon;

  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-xl border p-4",
        config.container,
        className
      )}
    >
      <Icon className={cn("h-5 w-5 shrink-0 mt-0.5", config.iconColor)} />
      <div className="text-sm leading-relaxed">
        {title && <p className="font-medium mb-1">{title}</p>}
        {children}
      </div>
    </div>
  );
}
