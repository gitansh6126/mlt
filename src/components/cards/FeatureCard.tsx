"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { Feature } from "@/types";
import {
  Map,
  Eye,
  Brain,
  SquareCheck,
  GitMerge,
  RefreshCw,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Map,
  Eye,
  Brain,
  SquareCheck,
  GitMerge,
  RefreshCw,
};

interface FeatureCardProps {
  feature: Feature;
  index?: number;
}

export function FeatureCard({ feature, index = 0 }: FeatureCardProps) {
  const Icon = iconMap[feature.icon] || Brain;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link
        href={feature.href}
        className={cn(
          "group relative flex flex-col gap-4 rounded-2xl border border-border bg-card p-6",
          "hover:shadow-lg hover:border-primary/20 transition-all duration-300"
        )}
      >
        <div
          className={cn(
            "flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br shadow-sm",
            "group-hover:scale-110 transition-transform duration-300",
            feature.gradient
          )}
        >
          <Icon className="h-6 w-6 text-white" />
        </div>
        <div>
          <h3 className="font-semibold text-base mb-1">{feature.title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {feature.description}
          </p>
        </div>
        <div className="flex items-center gap-1 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
          <span>Explore</span>
          <span className="text-lg leading-none">&rarr;</span>
        </div>
      </Link>
    </motion.div>
  );
}
