"use client";

import { useMemo, useState, useCallback } from "react";
import { Canvas } from "@/components/canvas/Canvas";
import { Axis } from "@/components/canvas/Axis";
import { Point } from "@/components/canvas/Point";
import { Plane } from "@/components/canvas/Plane";
import { InteractiveCanvas } from "@/components/canvas/InteractiveCanvas";
import { generateRandomData } from "@/lib/visualizations/types";
import type { PointData, PlaneLine } from "@/components/canvas/types";

interface RandomForestVisualizerProps {
  className?: string;
}

export function RandomForestVisualizer({ className }: RandomForestVisualizerProps) {
  const [numTrees, setNumTrees] = useState(5);
  const [maxDepthVis, setMaxDepthVis] = useState(3);

  const rawData = useMemo(() => generateRandomData(40, 2, 2, 42), []);
  const points: PointData[] = useMemo(
    () =>
      rawData.map((row, i) => ({
        id: `rf-${i}`,
        x: (row[0] + 2) * 50,
        y: (row[1] + 2) * 50,
        cluster: (row[0] + row[1]) > 0 ? 0 : 1,
        color: (row[0] + row[1]) > 0 ? "#7c3aed" : "#10b981",
        opacity: 0.6,
        size: 3.5,
      })),
    [rawData]
  );

  const treeBoundaries: PlaneLine[] = useMemo(() => {
    const lines: PlaneLine[] = [];
    const treeColors = ["#ef4444", "#f59e0b", "#3b82f6", "#ec4899", "#14b8a6", "#f97316", "#8b5cf6", "#06b6d4"];
    for (let t = 0; t < numTrees; t++) {
      const slope = (Math.random() - 0.5) * 2;
      const intercept = 60 + Math.random() * 80;
      lines.push({
        slope,
        intercept,
        color: treeColors[t % treeColors.length],
        dashed: true,
        width: 1.5,
        label: `Tree ${t + 1}`,
      });
    }
    const avgSlope = lines.reduce((s, l) => s + l.slope, 0) / lines.length;
    const avgIntercept = lines.reduce((s, l) => s + l.intercept, 0) / lines.length;
    lines.push({ slope: avgSlope, intercept: avgIntercept, color: "#ffffff", width: 3, label: "Ensemble" });
    return lines;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [numTrees]);

  const handleControlChange = useCallback((id: string, value: number | boolean | string) => {
    if (id === "trees") setNumTrees(value as number);
    if (id === "maxDepth") setMaxDepthVis(value as number);
  }, []);

  return (
    <InteractiveCanvas
      title="Random Forest"
      description={`${numTrees} trees — ensemble decision boundary shown in white`}
      controls={[
        { id: "trees", label: "Number of Trees", type: "slider", min: 1, max: 20, step: 1, defaultValue: numTrees },
        { id: "maxDepth", label: "Max Depth", type: "slider", min: 1, max: 5, step: 1, defaultValue: maxDepthVis },
      ]}
      onControlChange={handleControlChange}
      className={className}
    >
      <Canvas width={500} height={400} padding={40}>
        <Axis width={420} height={320} originX={0} originY={320} x={{ min: 0, max: 200 }} y={{ min: 0, max: 200 }} />
        {treeBoundaries.map((line, i) => (
          <Plane key={i} line={line} width={420} height={320} scaleX={1} scaleY={1} />
        ))}
        {points.map((p) => (
          <Point key={p.id} point={p} scaleX={1} scaleY={1} animate={false} />
        ))}
      </Canvas>
    </InteractiveCanvas>
  );
}
