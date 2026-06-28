"use client";

import { cn } from "@/lib/utils";
import type { AxisConfig } from "./types";

interface AxisProps {
  x?: AxisConfig;
  y?: AxisConfig;
  width: number;
  height: number;
  originX?: number;
  originY?: number;
  showArrows?: boolean;
  className?: string;
}

export function Axis({
  x,
  y,
  width,
  height,
  originX = 0,
  originY = height,
  showArrows = true,
  className,
}: AxisProps) {
  const xTicks: React.ReactElement[] = [];
  const yTicks: React.ReactElement[] = [];

  if (x) {
    const step = x.step || (x.max - x.min) / 5;
    for (let v = x.min; v <= x.max; v += step) {
      const px = ((v - x.min) / (x.max - x.min)) * width;
      xTicks.push(
        <g key={`xt-${v}`}>
          <line
            x1={px + originX}
            y1={originY - 4}
            x2={px + originX}
            y2={originY + 4}
            stroke="var(--foreground)"
            strokeWidth={1}
            opacity={0.4}
          />
          <text
            x={px + originX}
            y={originY + 16}
            textAnchor="middle"
            className="fill-muted-foreground text-[10px]"
          >
            {v}
          </text>
        </g>
      );
    }
  }

  if (y) {
    const step = y.step || (y.max - y.min) / 5;
    for (let v = y.min; v <= y.max; v += step) {
      const py = ((v - y.min) / (y.max - y.min)) * height;
      yTicks.push(
        <g key={`yt-${v}`}>
          <line
            x1={originX - 4}
            y1={height - py}
            x2={originX + 4}
            y2={height - py}
            stroke="var(--foreground)"
            strokeWidth={1}
            opacity={0.4}
          />
          <text
            x={originX - 8}
            y={height - py + 3}
            textAnchor="end"
            className="fill-muted-foreground text-[10px]"
          >
            {v}
          </text>
        </g>
      );
    }
  }

  return (
    <g className={cn("text-foreground", className)}>
      <line x1={originX} y1={0} x2={originX} y2={height} stroke="currentColor" strokeWidth={1.5} opacity={0.6} />
      <line x1={0} y1={originY} x2={width} y2={originY} stroke="currentColor" strokeWidth={1.5} opacity={0.6} />
      {xTicks}
      {yTicks}
      {x?.label && (
        <text x={width - 4} y={originY - 10} textAnchor="end" className="fill-muted-foreground text-[11px] font-medium">
          {x.label}
        </text>
      )}
      {y?.label && (
        <text x={originX + 10} y={12} textAnchor="start" className="fill-muted-foreground text-[11px] font-medium">
          {y.label}
        </text>
      )}
      {showArrows && (
        <>
          <polygon points={`${width},${originY} ${width - 8},${originY - 4} ${width - 8},${originY + 4}`} fill="currentColor" opacity={0.6} />
          <polygon points={`${originX},0 ${originX - 4},8 ${originX + 4},8`} fill="currentColor" opacity={0.6} />
        </>
      )}
    </g>
  );
}
