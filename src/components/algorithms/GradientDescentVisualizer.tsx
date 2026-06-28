"use client";

import { useMemo, useState, useCallback, useEffect, useRef } from "react";
import { Canvas } from "@/components/canvas/Canvas";
import { Axis } from "@/components/canvas/Axis";
import { Point } from "@/components/canvas/Point";
import { InteractiveCanvas } from "@/components/canvas/InteractiveCanvas";
import type { PointData } from "@/components/canvas/types";

function lossFunction(x: number): number {
  return x * x + 2 * Math.sin(2 * x) + 1;
}

function derivative(x: number): number {
  return 2 * x + 4 * Math.cos(2 * x);
}

interface GradientDescentVisualizerProps {
  className?: string;
}

export function GradientDescentVisualizer({ className }: GradientDescentVisualizerProps) {
  const [lr, setLr] = useState(0.1);
  const [epochs, setEpochs] = useState(100);
  const [autoPlay, setAutoPlay] = useState(true);
  const [currentX, setCurrentX] = useState(2.5);
  const [path, setPath] = useState<{ x: number; y: number }[]>([{ x: 2.5, y: lossFunction(2.5) }]);
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const animRef = useRef<number | null>(null);

  const curvePoints: PointData[] = useMemo(
    () =>
      Array.from({ length: 100 }, (_, i) => {
        const x = -3 + (i / 99) * 6;
        return { id: `c-${i}`, x: (x + 3) * 80, y: lossFunction(x) * 30 + 20, opacity: 0.5, size: 2 };
      }),
    []
  );

  const minY = 0;
  const maxY = 80;
  const scaleY = (y: number) => maxY - ((y - minY) / 12) * (maxY - minY);

  const reset = useCallback(() => {
    setIsPlaying(false);
    setCurrentX(2.5);
    setPath([{ x: 2.5, y: lossFunction(2.5) }]);
    setStep(0);
    if (animRef.current) cancelAnimationFrame(animRef.current);
  }, []);

  const runStep = useCallback(() => {
    setCurrentX((prev) => {
      const grad = derivative(prev);
      const newX = prev - lr * grad;
      setPath((p) => [...p, { x: newX, y: lossFunction(newX) }]);
      return newX;
    });
    setStep((s) => s + 1);
  }, [lr]);

  useEffect(() => {
    if (autoPlay && isPlaying && step < epochs) {
      const interval = setInterval(runStep, 200);
      return () => clearInterval(interval);
    }
    if (step >= epochs) setIsPlaying(false);
  }, [autoPlay, isPlaying, step, epochs, runStep]);

  const play = useCallback(() => setIsPlaying(true), []);
  const pause = useCallback(() => setIsPlaying(false), []);

  const handleControlChange = useCallback(
    (id: string, value: number | boolean | string) => {
      if (id === "learningRate") setLr(value as number);
      if (id === "epochs") setEpochs(value as number);
      if (id === "autoPlay") setAutoPlay(value as boolean);
      if (id === "step") runStep();
    },
    [runStep]
  );

  const currentPoint: PointData = {
    id: "current",
    x: (currentX + 3) * 80,
    y: scaleY(lossFunction(currentX)),
    color: "#ef4444",
    size: 7,
    opacity: 1,
  };

  return (
    <InteractiveCanvas
      title="Gradient Descent"
      description={`Step ${step}/${epochs} | x = ${currentX.toFixed(3)}, f(x) = ${lossFunction(currentX).toFixed(3)}`}
      onPlay={play}
      onPause={pause}
      onReset={reset}
      isPlaying={isPlaying}
      controls={[
        { id: "learningRate", label: "Learning Rate", type: "slider", min: 0.01, max: 1, step: 0.01, defaultValue: lr },
        { id: "epochs", label: "Epochs", type: "slider", min: 10, max: 500, step: 10, defaultValue: epochs },
        { id: "autoPlay", label: "Auto Play", type: "toggle", defaultValue: autoPlay },
        { id: "step", label: "Step", type: "button", defaultValue: 0 },
      ]}
      onControlChange={handleControlChange}
      className={className}
    >
      <Canvas width={500} height={300} padding={40}>
        <Axis width={420} height={220} originX={0} originY={220} x={{ min: -3, max: 3 }} y={{ min: 0, max: 12 }} />
        <g>
          {curvePoints.slice(0, -1).map((p, i) => (
            <line
              key={`line-${i}`}
              x1={curvePoints[i].x}
              y1={curvePoints[i].y}
              x2={curvePoints[i + 1].x}
              y2={curvePoints[i + 1].y}
              stroke="var(--primary)"
              strokeWidth={2}
              opacity={0.4}
            />
          ))}
        </g>
        {path.slice(0, -1).map((p, i) => (
          <line
            key={`path-${i}`}
            x1={(path[i].x + 3) * 80}
            y1={scaleY(path[i].y)}
            x2={(path[i + 1].x + 3) * 80}
            y2={scaleY(path[i + 1].y)}
            stroke="#ef4444"
            strokeWidth={2}
            strokeDasharray="4 3"
            opacity={0.6}
          />
        ))}
        <Point point={currentPoint} scaleX={1} scaleY={1} animate={false} />
      </Canvas>
    </InteractiveCanvas>
  );
}
