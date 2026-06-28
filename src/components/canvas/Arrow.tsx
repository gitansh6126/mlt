"use client";

import { cn } from "@/lib/utils";

interface ArrowProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  width?: number;
  dashed?: boolean;
  headSize?: number;
  label?: string;
  animated?: boolean;
  className?: string;
}

export function Arrow({
  x1,
  y1,
  x2,
  y2,
  color = "var(--foreground)",
  width = 1.5,
  dashed = false,
  headSize = 6,
  label,
  animated = false,
  className,
}: ArrowProps) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const headX1 = x2 - headSize * Math.cos(angle - Math.PI / 6);
  const headY1 = y2 - headSize * Math.sin(angle - Math.PI / 6);
  const headX2 = x2 - headSize * Math.cos(angle + Math.PI / 6);
  const headY2 = y2 - headSize * Math.sin(angle + Math.PI / 6);

  return (
    <g className={cn(className)}>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={color}
        strokeWidth={width}
        strokeDasharray={dashed ? "4 3" : undefined}
        opacity={0.7}
      />
      <polygon
        points={`${x2},${y2} ${headX1},${headY1} ${headX2},${headY2}`}
        fill={color}
        opacity={0.8}
      />
      {label && (
        <text
          x={(x1 + x2) / 2}
          y={(y1 + y2) / 2 - 8}
          textAnchor="middle"
          className="fill-muted-foreground text-[10px]"
        >
          {label}
        </text>
      )}
      {animated && (
        <circle r={3} fill={color} opacity={0.6}>
          <animateMotion dur="1.5s" repeatCount="indefinite" path={`M${x1},${y1} L${x2},${y2}`} />
        </circle>
      )}
    </g>
  );
}
