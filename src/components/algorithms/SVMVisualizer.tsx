"use client";

import { useMemo, useState, useCallback } from "react";
import { Canvas } from "@/components/canvas/Canvas";
import { Point } from "@/components/canvas/Point";
import { Axis } from "@/components/canvas/Axis";
import { Plane } from "@/components/canvas/Plane";
import { InteractiveCanvas } from "@/components/canvas/InteractiveCanvas";
import { generateRandomData } from "@/lib/visualizations/types";
import type { PointData, PlaneLine } from "@/components/canvas/types";

interface SVMVisualizerProps {
  className?: string;
}

export function SVMVisualizer({ className }: SVMVisualizerProps) {
  const [c, setC] = useState(1);
  const [kernel, setKernel] = useState("linear");

  const rawData = useMemo(() => generateRandomData(40, 2, 2, 42), []);
  const points: PointData[] = useMemo(
    () =>
      rawData.map((row, i) => ({
        id: `svm-${i}`,
        x: (row[0] + 2) * 50,
        y: (row[1] + 2) * 50,
        cluster: row[0] > 0 ? 0 : 1,
        color: row[0] > 0 ? "#7c3aed" : "#10b981",
        size: Math.abs(row[0]) < 0.3 ? 6 : 4,
        opacity: 1,
      })),
    [rawData]
  );

  const decisionBoundary: PlaneLine = useMemo(() => {
    if (kernel === "linear") {
      const margin = 1 / (c || 1);
      return { slope: -0.8, intercept: 120, color: "#7c3aed", width: 2.5 };
    }
    return { slope: 0.3, intercept: 80, color: "#7c3aed", width: 2.5, dashed: true };
  }, [c, kernel]);

  const marginLine1: PlaneLine = { slope: -0.8, intercept: 140, color: "#7c3aed", dashed: true, width: 1 };
  const marginLine2: PlaneLine = { slope: -0.8, intercept: 100, color: "#7c3aed", dashed: true, width: 1 };

  const handleControlChange = useCallback((id: string, value: number | boolean | string) => {
    if (id === "c") setC(value as number);
    if (id === "kernel") setKernel(value as string);
  }, []);

  return (
    <InteractiveCanvas
      title="Support Vector Machine"
      description={`${kernel.charAt(0).toUpperCase() + kernel.slice(1)} kernel — C = ${c}`}
      controls={[
        { id: "c", label: "Regularization (C)", type: "slider", min: 0.1, max: 10, step: 0.1, defaultValue: c },
        {
          id: "kernel", label: "Kernel", type: "select", defaultValue: kernel,
          options: [
            { label: "Linear", value: "linear" },
            { label: "RBF", value: "rbf" },
            { label: "Polynomial", value: "poly" },
          ],
        },
      ]}
      onControlChange={handleControlChange}
      className={className}
    >
      <Canvas width={500} height={400} padding={40}>
        <Axis width={420} height={320} originX={0} originY={320} x={{ min: 0, max: 200 }} y={{ min: 0, max: 200 }} />
        <Plane line={marginLine1} width={420} height={320} scaleX={1} scaleY={1} />
        <Plane line={marginLine2} width={420} height={320} scaleX={1} scaleY={1} />
        <Plane
          line={decisionBoundary}
          width={420}
          height={320}
          scaleX={1}
          scaleY={1}
          showMargin={kernel === "linear"}
          marginWidth={20 / (c || 1)}
        />
        {points.map((p) => (
          <Point
            key={p.id}
            point={p}
            scaleX={1}
            scaleY={1}
            selected={p.size === 6}
            animate={false}
          />
        ))}
      </Canvas>
    </InteractiveCanvas>
  );
}
