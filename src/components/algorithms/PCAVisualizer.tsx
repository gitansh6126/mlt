"use client";

import { useMemo, useState, useCallback, useEffect, useRef } from "react";
import { Canvas } from "@/components/canvas/Canvas";
import { Point } from "@/components/canvas/Point";
import { Axis } from "@/components/canvas/Axis";
import { Vector } from "@/components/canvas/Vector";
import { InteractiveCanvas } from "@/components/canvas/InteractiveCanvas";
import { generateRandomData, covarianceMatrix, eigenDecomposition } from "@/lib/visualizations/types";
import type { PointData, Vector2D } from "@/components/canvas/types";

interface PCAVisualizerProps {
  className?: string;
}

export function PCAVisualizer({ className }: PCAVisualizerProps) {
  const [components, setComponents] = useState(2);
  const [showVectors, setShowVectors] = useState(true);
  const [animateProjection, setAnimateProjection] = useState(true);
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const animRef = useRef<number | null>(null);

  const rawData = useMemo(() => generateRandomData(60, 3, 2, 42), []);
  const centered = useMemo(
    () => rawData.map((row) => row.map((v, i) => v - rawData.reduce((s, r) => s + r[i], 0) / rawData.length)),
    [rawData]
  );
  const cov = useMemo(() => covarianceMatrix(centered), [centered]);
  const eigen = useMemo(() => eigenDecomposition(cov), [cov]);

  const eigenvalues = eigen.values;
  const eigenvectors = eigen.vectors;

  const data2D: PointData[] = useMemo(
    () =>
      centered.slice(0, 50).map((row, i) => ({
        id: `pca-${i}`,
        x: row[0] * 1.5 + 50,
        y: row[1] * 1.5 + 50,
        cluster: i < 25 ? 0 : 1,
        color: i < 25 ? "#7c3aed" : "#10b981",
        opacity: 0.7,
      })),
    [centered]
  );

  const projected: PointData[] = useMemo(
    () =>
      data2D.map((p, i) => {
        const projX = data2D.reduce((s, d) => s + d.x, 0) / data2D.length;
        const projY = data2D.reduce((s, d) => s + d.y, 0) / data2D.length;
        const t = progress;
        return {
          id: `proj-${i}`,
          x: p.x * (1 - t) + ((p.x * eigenvectors[0][0] + p.y * eigenvectors[0][1]) * eigenvectors[0][0] + projX * (1 - eigenvectors[0][0])) * t,
          y: p.y * (1 - t) + ((p.x * eigenvectors[0][0] + p.y * eigenvectors[0][1]) * eigenvectors[0][1] + projY * (1 - eigenvectors[0][1])) * t,
          color: p.color,
          opacity: animateProjection ? 0.6 : p.opacity,
        };
      }),
    [data2D, eigenvectors, progress, animateProjection]
  );

  const vec1: Vector2D = {
    x: eigenvectors[0][0] * 30,
    y: eigenvectors[0][1] * 30,
    color: "#ef4444",
    label: `PC1 (${(eigenvalues[0] / eigenvalues.reduce((a, b) => a + b, 0) * 100).toFixed(0)}%)`,
  };
  const vec2: Vector2D = {
    x: eigenvectors[1]?.[0] * 20 || 0,
    y: eigenvectors[1]?.[1] * 20 || 0,
    color: "#3b82f6",
    label: `PC2 (${(eigenvalues[1] / eigenvalues.reduce((a, b) => a + b, 0) * 100).toFixed(0)}%)`,
  };

  const displayPoints = animateProjection && progress > 0 ? projected : data2D;

  const playAnimation = useCallback(() => {
    setIsPlaying(true);
    const startTime = Date.now();
    const duration = 2000;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const t = Math.min(elapsed / duration, 1);
      setProgress(t);
      if (t < 1) {
        animRef.current = requestAnimationFrame(animate);
      } else {
        setIsPlaying(false);
      }
    };
    animRef.current = requestAnimationFrame(animate);
  }, []);

  const pauseAnimation = useCallback(() => {
    setIsPlaying(false);
    if (animRef.current) cancelAnimationFrame(animRef.current);
  }, []);

  const reset = useCallback(() => {
    setIsPlaying(false);
    setProgress(0);
    if (animRef.current) cancelAnimationFrame(animRef.current);
  }, []);

  useEffect(() => {
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, []);

  const handleControlChange = useCallback((id: string, value: number | boolean | string) => {
    switch (id) {
      case "components": setComponents(value as number); break;
      case "showVectors": setShowVectors(value as boolean); break;
      case "animateProjection": setAnimateProjection(value as boolean); break;
    }
  }, []);

  return (
    <InteractiveCanvas
      title="Principal Component Analysis"
      description="See how PCA finds directions of maximum variance"
      onPlay={playAnimation}
      onPause={pauseAnimation}
      onReset={reset}
      isPlaying={isPlaying}
      controls={[
        { id: "components", label: "Components", type: "slider", min: 1, max: 3, step: 1, defaultValue: components },
        { id: "showVectors", label: "Show Eigenvectors", type: "toggle", defaultValue: showVectors },
        { id: "animateProjection", label: "Animate Projection", type: "toggle", defaultValue: animateProjection },
      ]}
      onControlChange={handleControlChange}
      className={className}
    >
      <Canvas width={500} height={400} padding={40}>
        <Axis
          width={420}
          height={320}
          originX={0}
          originY={320}
          x={{ min: -3, max: 3, label: "Feature 1" }}
          y={{ min: -3, max: 3, label: "Feature 2" }}
        />
        {displayPoints.map((p) => (
          <Point key={p.id} point={p} scaleX={60} scaleY={60} originX={210} originY={160} animate={false} />
        ))}
        {showVectors && (
          <>
            <Vector
              vector={vec1}
              scaleX={60}
              scaleY={60}
              originX={210}
              originY={160}
              animate={animateProjection && progress > 0}
            />
            <Vector
              vector={vec2}
              scaleX={60}
              scaleY={60}
              originX={210}
              originY={160}
              animate={animateProjection && progress > 0}
            />
          </>
        )}
      </Canvas>
    </InteractiveCanvas>
  );
}
