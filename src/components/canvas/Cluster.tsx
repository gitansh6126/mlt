"use client";

import { cn } from "@/lib/utils";
import { Point } from "./Point";
import type { ClusterGroup } from "./types";

interface ClusterProps {
  cluster: ClusterGroup;
  scaleX?: number;
  scaleY?: number;
  originX?: number;
  originY?: number;
  showCentroid?: boolean;
  showConvexHull?: boolean;
  animate?: boolean;
}

function convexHull(points: { x: number; y: number }[]): { x: number; y: number }[] {
  if (points.length < 3) return points;
  const sorted = [...points].sort((a, b) => a.x - b.x || a.y - b.y);
  const lower: { x: number; y: number }[] = [];
  for (const p of sorted) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) lower.pop();
    lower.push(p);
  }
  const upper: { x: number; y: number }[] = [];
  for (let i = sorted.length - 1; i >= 0; i--) {
    const p = sorted[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) upper.pop();
    upper.push(p);
  }
  lower.pop();
  upper.pop();
  return [...lower, ...upper];
}

function cross(o: { x: number; y: number }, a: { x: number; y: number }, b: { x: number; y: number }): number {
  return (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
}

export function Cluster({
  cluster,
  scaleX = 1,
  scaleY = 1,
  originX = 0,
  originY = 0,
  showCentroid = true,
  showConvexHull = true,
  animate = true,
}: ClusterProps) {
  const hull = showConvexHull ? convexHull(cluster.points) : [];
  const hullPath = hull
    .map((p, i) => `${i === 0 ? "M" : "L"}${p.x * scaleX + originX},${-p.y * scaleY + originY}`)
    .join(" ") + (hull.length > 0 ? "Z" : "");

  return (
    <g className={cn("cluster")}>
      {showConvexHull && hullPath && (
        <path
          d={hullPath}
          fill={cluster.color}
          fillOpacity={0.08}
          stroke={cluster.color}
          strokeWidth={1}
          strokeDasharray="4 3"
          opacity={0.5}
        />
      )}
      {cluster.points.map((point) => (
        <Point
          key={point.id}
          point={{ ...point, color: cluster.color }}
          scaleX={scaleX}
          scaleY={scaleY}
          originX={originX}
          originY={originY}
          animate={animate}
        />
      ))}
      {showCentroid && (
        <g>
          <circle
            cx={cluster.centroid.x * scaleX + originX}
            cy={-cluster.centroid.y * scaleY + originY}
            r={6}
            fill={cluster.color}
            stroke="var(--background)"
            strokeWidth={2}
            opacity={0.9}
          />
          <circle
            cx={cluster.centroid.x * scaleX + originX}
            cy={-cluster.centroid.y * scaleY + originY}
            r={8}
            fill="none"
            stroke={cluster.color}
            strokeWidth={1}
            opacity={0.4}
          />
        </g>
      )}
    </g>
  );
}
