"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { Vector2D } from "./types";

interface VectorProps {
  vector: Vector2D;
  scaleX?: number;
  scaleY?: number;
  originX?: number;
  originY?: number;
  animate?: boolean;
  className?: string;
}

export function Vector({
  vector,
  scaleX = 1,
  scaleY = 1,
  originX = 0,
  originY = 0,
  animate = false,
  className,
}: VectorProps) {
  const ex = vector.x * scaleX + originX;
  const ey = -vector.y * scaleY + originY;
  const color = vector.color || "var(--primary)";
  const headSize = 8;
  const angle = Math.atan2(vector.y, vector.x);
  const headX1 = ex - headSize * Math.cos(angle - Math.PI / 6);
  const headY1 = ey + headSize * Math.sin(angle - Math.PI / 6);
  const headX2 = ex - headSize * Math.cos(angle + Math.PI / 6);
  const headY2 = ey + headSize * Math.sin(angle + Math.PI / 6);

  const arrow = (
    <g className={cn("vector", className)}>
      <line
        x1={originX}
        y1={originY}
        x2={ex}
        y2={ey}
        stroke={color}
        strokeWidth={2.5}
        strokeDasharray={vector.dashed ? "6 4" : undefined}
        opacity={vector.opacity ?? 0.85}
      />
      <polygon
        points={`${ex},${ey} ${headX1},${headY1} ${headX2},${headY2}`}
        fill={color}
        opacity={0.9}
      />
      {vector.label && (
        <text
          x={ex / 2}
          y={ey / 2 - 10}
          textAnchor="middle"
          className="fill-muted-foreground text-[10px] font-medium"
        >
          {vector.label}
        </text>
      )}
    </g>
  );

  if (animate) {
    return (
      <motion.g
        initial={{ opacity: 0, pathLength: 0 }}
        animate={{ opacity: 1, pathLength: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {arrow}
      </motion.g>
    );
  }

  return arrow;
}
