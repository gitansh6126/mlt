"use client";

import { useMemo, useState, useCallback } from "react";
import { Canvas } from "@/components/canvas/Canvas";
import { Point } from "@/components/canvas/Point";
import { Axis } from "@/components/canvas/Axis";
import { Plane } from "@/components/canvas/Plane";
import { InteractiveCanvas } from "@/components/canvas/InteractiveCanvas";
import type { PointData, PlaneLine } from "@/components/canvas/types";

interface LinearRegressionVisualizerProps {
  className?: string;
}

export function LinearRegressionVisualizer({ className }: LinearRegressionVisualizerProps) {
  const [noise, setNoise] = useState(0.5);
  const [fitLine, setFitLine] = useState(true);

  const points: PointData[] = useMemo(
    () =>
      Array.from({ length: 40 }, (_, i) => {
        const x = (i / 39) * 180 + 10;
        const y = 0.6 * x + 20 + (Math.sin(i * 0.8) * 30 * noise) + (Math.random() - 0.5) * 20 * noise;
        return { id: `lr-${i}`, x, y, color: "#7c3aed", opacity: 0.7, size: 3.5 };
      }),
    [noise]
  );

  const regressionLine: PlaneLine = useMemo(() => {
    const n = points.length;
    const mx = points.reduce((s, p) => s + p.x, 0) / n;
    const my = points.reduce((s, p) => s + p.y, 0) / n;
    const num = points.reduce((s, p) => s + (p.x - mx) * (p.y - my), 0);
    const den = points.reduce((s, p) => s + (p.x - mx) ** 2, 0);
    const slope = den === 0 ? 0 : num / den;
    const intercept = my - slope * mx;
    return { slope, intercept, color: "#ef4444", width: 2.5, label: "y = " + slope.toFixed(2) + "x + " + intercept.toFixed(1) };
  }, [points]);

  const handleControlChange = useCallback((id: string, value: number | boolean | string) => {
    if (id === "noise") setNoise(value as number);
    if (id === "fitLine") setFitLine(value as boolean);
  }, []);

  return (
    <InteractiveCanvas
      title="Linear Regression"
      description="Ordinary least squares fit"
      controls={[
        { id: "noise", label: "Noise Level", type: "slider", min: 0, max: 2, step: 0.1, defaultValue: noise },
        { id: "fitLine", label: "Show Fit Line", type: "toggle", defaultValue: fitLine },
      ]}
      onControlChange={handleControlChange}
      className={className}
    >
      <Canvas width={500} height={400} padding={40}>
        <Axis width={420} height={320} originX={0} originY={320} x={{ min: 0, max: 200 }} y={{ min: 0, max: 200 }} />
        {points.map((p) => (
          <Point key={p.id} point={p} scaleX={1} scaleY={1} animate={false} />
        ))}
        {fitLine && (
          <Plane line={regressionLine} width={420} height={320} scaleX={1} scaleY={1} />
        )}
      </Canvas>
    </InteractiveCanvas>
  );
}
