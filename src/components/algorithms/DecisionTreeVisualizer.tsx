"use client";

import { useMemo, useState, useCallback } from "react";
import { Canvas } from "@/components/canvas/Canvas";
import { Axis } from "@/components/canvas/Axis";
import { Point } from "@/components/canvas/Point";
import { Plane } from "@/components/canvas/Plane";
import { InteractiveCanvas } from "@/components/canvas/InteractiveCanvas";
import { generateRandomData } from "@/lib/visualizations/types";
import type { PointData, PlaneLine } from "@/components/canvas/types";

interface DecisionTreeVisualizerProps {
  className?: string;
}

export function DecisionTreeVisualizer({ className }: DecisionTreeVisualizerProps) {
  const [maxDepth, setMaxDepth] = useState(3);
  const [animSplit, setAnimSplit] = useState(true);

  const rawData = useMemo(() => generateRandomData(50, 2, 2, 42), []);
  const points: PointData[] = useMemo(
    () =>
      rawData.map((row, i) => ({
        id: `dt-${i}`,
        x: (row[0] + 2) * 50,
        y: (row[1] + 2) * 50,
        cluster: (row[0] + row[1]) > 0 ? 0 : 1,
        color: (row[0] + row[1]) > 0 ? "#7c3aed" : "#10b981",
        opacity: 0.8,
      })),
    [rawData]
  );

  const splitLines: PlaneLine[] = useMemo(() => {
    const lines: PlaneLine[] = [];
    if (maxDepth >= 1) lines.push({ slope: 0, intercept: 100, color: "#ef4444", dashed: true, width: 1.5 });
    if (maxDepth >= 2) {
      lines.push({ slope: Infinity, intercept: 80, color: "#f59e0b", dashed: true, width: 1.5 });
      lines.push({ slope: Infinity, intercept: 150, color: "#f59e0b", dashed: true, width: 1.5 });
    }
    if (maxDepth >= 3) {
      lines.push({ slope: 0, intercept: 160, color: "#3b82f6", dashed: true, width: 1 });
      lines.push({ slope: 0, intercept: 50, color: "#3b82f6", dashed: true, width: 1 });
    }
    return lines;
  }, [maxDepth]);

  const handleControlChange = useCallback((id: string, value: number | boolean | string) => {
    if (id === "maxDepth") setMaxDepth(value as number);
    if (id === "animate") setAnimSplit(value as boolean);
  }, []);

  return (
    <InteractiveCanvas
      title="Decision Tree"
      description={`Max depth: ${maxDepth} — Recursive partitioning`}
      controls={[
        { id: "maxDepth", label: "Max Depth", type: "slider", min: 1, max: 6, step: 1, defaultValue: maxDepth },
        { id: "animate", label: "Animate Split", type: "toggle", defaultValue: animSplit },
      ]}
      onControlChange={handleControlChange}
      className={className}
    >
      <Canvas width={500} height={400} padding={40}>
        <Axis width={420} height={320} originX={0} originY={320} x={{ min: 0, max: 200 }} y={{ min: 0, max: 200 }} />
        {splitLines.map((line, i) => (
          <Plane key={i} line={line} width={420} height={320} scaleX={1} scaleY={1} />
        ))}
        {points.map((p) => (
          <Point key={p.id} point={p} scaleX={1} scaleY={1} animate={false} />
        ))}
      </Canvas>
    </InteractiveCanvas>
  );
}
