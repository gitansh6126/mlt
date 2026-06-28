"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { PointData } from "./types";

interface PointProps {
  point: PointData;
  scaleX?: number;
  scaleY?: number;
  originX?: number;
  originY?: number;
  selected?: boolean;
  onClick?: (id: string) => void;
  animate?: boolean;
}

export function Point({
  point,
  scaleX = 1,
  scaleY = 1,
  originX = 0,
  originY = 0,
  selected = false,
  onClick,
  animate = true,
}: PointProps) {
  const cx = point.x * scaleX + originX;
  const cy = -point.y * scaleY + originY;
  const r = point.size || 4;
  const color = point.color || (point.cluster !== undefined ? `hsl(${point.cluster * 60}, 70%, 50%)` : "var(--primary)");

  const circle = (
    <circle
      cx={cx}
      cy={cy}
      r={selected ? r + 2 : r}
      fill={color}
      opacity={point.opacity ?? 0.8}
      stroke={selected ? "var(--foreground)" : "none"}
      strokeWidth={selected ? 2 : 0}
      className={cn(
        "transition-all duration-200",
        onClick && "cursor-pointer hover:opacity-100"
      )}
      onClick={() => onClick?.(point.id)}
    />
  );

  return (
    <g>
      {animate ? (
        <motion.g
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: point.opacity ?? 0.8, scale: 1 }}
          transition={{ duration: 0.3, delay: point.id ? parseInt(point.id) * 0.01 : 0 }}
        >
          {circle}
        </motion.g>
      ) : (
        circle
      )}
      {point.label && (
        <text x={cx + r + 3} y={cy + 1} className="fill-muted-foreground text-[9px]" textAnchor="start">
          {point.label}
        </text>
      )}
    </g>
  );
}
