"use client";

import { useMemo, useState, useCallback } from "react";
import { Canvas } from "@/components/canvas/Canvas";
import { Axis } from "@/components/canvas/Axis";
import { Point } from "@/components/canvas/Point";
import { Plane } from "@/components/canvas/Plane";
import { InteractiveCanvas } from "@/components/canvas/InteractiveCanvas";
import { generateRandomData } from "@/lib/visualizations/types";
import type { PointData, PlaneLine } from "@/components/canvas/types";

interface AdaBoostVisualizerProps {
  className?: string;
}

const STUMP_COLORS = ["#ef4444", "#f59e0b", "#3b82f6", "#10b981", "#ec4899", "#8b5cf6", "#14b8a6", "#f97316", "#6366f1", "#d946ef"];

export function AdaBoostVisualizer({ className }: AdaBoostVisualizerProps) {
  const [numEstimators, setNumEstimators] = useState(5);
  const [lrBoost, setLrBoost] = useState(1);

  const rawData = useMemo(() => generateRandomData(50, 2, 2, 42), []);
  const points: PointData[] = useMemo(
    () =>
      rawData.map((row, i) => {
        const label = (row[0] + row[1]) > 0 ? 1 : -1;
        const margin = Math.abs(row[0] + row[1]) / 2;
        return {
          id: `ab-${i}`,
          x: (row[0] + 2) * 50,
          y: (row[1] + 2) * 50,
          cluster: label === 1 ? 0 : 1,
          color: label === 1 ? "#7c3aed" : "#10b981",
          opacity: 0.5 + margin * 0.3,
          size: 3 + margin * 2,
        };
      }),
    [rawData]
  );

  const stumps: PlaneLine[] = useMemo(() => {
    const lines: PlaneLine[] = [];
    for (let i = 0; i < numEstimators; i++) {
      const slope = (i % 2 === 0) ? 0 : ((i % 3 === 1) ? 1.5 : -0.8);
      const intercept = 60 + (i * 15) % 100;
      lines.push({
        slope,
        intercept,
        color: STUMP_COLORS[i % STUMP_COLORS.length],
        dashed: true,
        width: 1.5,
        label: `h${i + 1}`,
      });
    }
    return lines;
  }, [numEstimators]);

  const handleControlChange = useCallback((id: string, value: number | boolean | string) => {
    if (id === "estimators") setNumEstimators(value as number);
    if (id === "learningRate") setLrBoost(value as number);
  }, []);

  return (
    <InteractiveCanvas
      title="AdaBoost"
      description={`${numEstimators} weak learners — learning rate: ${lrBoost}`}
      controls={[
        { id: "estimators", label: "Number of Estimators", type: "slider", min: 1, max: 10, step: 1, defaultValue: numEstimators },
        { id: "learningRate", label: "Learning Rate", type: "slider", min: 0.1, max: 2, step: 0.1, defaultValue: lrBoost },
      ]}
      onControlChange={handleControlChange}
      className={className}
    >
      <Canvas width={500} height={400} padding={40}>
        <Axis width={420} height={320} originX={0} originY={320} x={{ min: 0, max: 200 }} y={{ min: 0, max: 200 }} />
        {stumps.map((stump, i) => (
          <Plane key={i} line={stump} width={420} height={320} scaleX={1} scaleY={1} />
        ))}
        {points.map((p) => (
          <Point key={p.id} point={p} scaleX={1} scaleY={1} animate={false} />
        ))}
      </Canvas>
    </InteractiveCanvas>
  );
}
