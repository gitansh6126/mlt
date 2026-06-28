"use client";

import { cn } from "@/lib/utils";
import type { PlaneLine } from "./types";

interface PlaneProps {
  line: PlaneLine;
  width: number;
  height: number;
  scaleX?: number;
  scaleY?: number;
  originX?: number;
  originY?: number;
  showMargin?: boolean;
  marginWidth?: number;
  className?: string;
}

export function Plane({
  line,
  width,
  height,
  scaleX = 1,
  scaleY = 1,
  originX = 0,
  originY = 0,
  showMargin = false,
  marginWidth = 1,
  className,
}: PlaneProps) {
  const x1 = 0;
  const y1 = line.slope * x1 + line.intercept;
  const x2 = width / scaleX;
  const y2 = line.slope * x2 + line.intercept;

  const sx1 = x1 * scaleX + originX;
  const sy1 = -y1 * scaleY + originY;
  const sx2 = x2 * scaleX + originX;
  const sy2 = -y2 * scaleY + originY;

  const color = line.color || "var(--primary)";

  return (
    <g className={cn(className)}>
      <line
        x1={sx1}
        y1={sy1}
        x2={sx2}
        y2={sy2}
        stroke={color}
        strokeWidth={line.width || 2}
        strokeDasharray={line.dashed ? "6 4" : undefined}
        opacity={0.8}
      />
      {showMargin && (
        <>
          <line
            x1={sx1}
            y1={sy1 - marginWidth * scaleY}
            x2={sx2}
            y2={sy2 - marginWidth * scaleY}
            stroke={color}
            strokeWidth={1}
            strokeDasharray="4 4"
            opacity={0.3}
          />
          <line
            x1={sx1}
            y1={sy1 + marginWidth * scaleY}
            x2={sx2}
            y2={sy2 + marginWidth * scaleY}
            stroke={color}
            strokeWidth={1}
            strokeDasharray="4 4"
            opacity={0.3}
          />
        </>
      )}
      {line.label && (
        <text
          x={(sx1 + sx2) / 2}
          y={(sy1 + sy2) / 2 - 10}
          textAnchor="middle"
          className="fill-muted-foreground text-[10px]"
        >
          {line.label}
        </text>
      )}
    </g>
  );
}
