"use client";

import { useMemo, useState, useCallback, useEffect, useRef } from "react";
import { Canvas } from "@/components/canvas/Canvas";
import { Axis } from "@/components/canvas/Axis";
import { Cluster } from "@/components/canvas/Cluster";
import { InteractiveCanvas } from "@/components/canvas/InteractiveCanvas";
import { generateRandomData } from "@/lib/visualizations/types";
import type { ClusterGroup, PointData } from "@/components/canvas/types";

const CLUSTER_COLORS = ["#7c3aed", "#10b981", "#f59e0b", "#ef4444", "#3b82f6", "#ec4899", "#14b8a6", "#f97316"];

function kmeansStep(points: PointData[], k: number, centroids: { x: number; y: number }[]): {
  clusters: ClusterGroup[];
  newCentroids: { x: number; y: number }[];
  converged: boolean;
} {
  const assignments: number[] = points.map((p) => {
    let minDist = Infinity;
    let best = 0;
    centroids.forEach((c, i) => {
      const d = Math.sqrt((p.x - c.x) ** 2 + (p.y - c.y) ** 2);
      if (d < minDist) { minDist = d; best = i; }
    });
    return best;
  });

  const newCentroids = centroids.map((_, i) => {
    const assigned = points.filter((_, j) => assignments[j] === i);
    if (assigned.length === 0) return centroids[i];
    return {
      x: assigned.reduce((s, p) => s + p.x, 0) / assigned.length,
      y: assigned.reduce((s, p) => s + p.y, 0) / assigned.length,
    };
  });

  const converged = newCentroids.every((c, i) => Math.abs(c.x - centroids[i].x) < 0.01 && Math.abs(c.y - centroids[i].y) < 0.01);

  const clusters: ClusterGroup[] = newCentroids.map((centroid, i) => ({
    id: i,
    points: points.filter((_, j) => assignments[j] === i),
    centroid,
    color: CLUSTER_COLORS[i % CLUSTER_COLORS.length],
  }));

  return { clusters, newCentroids, converged };
}

interface KMeansVisualizerProps {
  className?: string;
}

export function KMeansVisualizer({ className }: KMeansVisualizerProps) {
  const [k, setK] = useState(3);
  const [speed, setSpeed] = useState(1);
  const [iteration, setIteration] = useState(0);
  const [centroids, setCentroids] = useState<{ x: number; y: number }[]>([]);
  const [clusters, setClusters] = useState<ClusterGroup[]>([]);
  const [converged, setConverged] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const intervalRef = useRef<number | null>(null);

  const rawPoints = useMemo(() => {
    const data = generateRandomData(80, 2, 3, 42);
    return data.map((row, i) => ({
      id: `km-${i}`,
      x: (row[0] + 1) * 50,
      y: (row[1] + 1) * 50,
      cluster: -1,
    }));
  }, []);

  const initCentroids = useCallback(() => {
    const shuffled = [...rawPoints].sort(() => Math.random() - 0.5);
    const initial = shuffled.slice(0, k).map((p) => ({ x: p.x, y: p.y }));
    setCentroids(initial);
    const { clusters: initialClusters } = kmeansStep(rawPoints, k, initial);
    setClusters(initialClusters);
    setIteration(0);
    setConverged(false);
  }, [rawPoints, k]);

  useEffect(() => {
    initCentroids();
  }, [initCentroids]);

  const step = useCallback(() => {
    if (converged) return;
    const result = kmeansStep(rawPoints, k, centroids);
    setCentroids(result.newCentroids);
    setClusters(result.clusters);
    setIteration((i) => i + 1);
    setConverged(result.converged);
  }, [rawPoints, k, centroids, converged]);

  useEffect(() => {
    if (isPlaying && !converged) {
      intervalRef.current = window.setInterval(step, 1000 / speed);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying, converged, step, speed]);

  const play = useCallback(() => setIsPlaying(true), []);
  const pause = useCallback(() => setIsPlaying(false), []);
  const resetAnim = useCallback(() => { setIsPlaying(false); initCentroids(); }, [initCentroids]);

  const handleControlChange = useCallback((id: string, value: number | boolean | string) => {
    if (id === "clusters") { setK(value as number); }
    if (id === "speed") { setSpeed(value as number); }
  }, []);

  return (
    <InteractiveCanvas
      title="K-Means Clustering"
      description={`Iteration ${iteration}${converged ? " — Converged!" : ""}`}
      onPlay={play}
      onPause={pause}
      onReset={resetAnim}
      isPlaying={isPlaying}
      controls={[
        { id: "clusters", label: "Number of Clusters (K)", type: "slider", min: 2, max: 8, step: 1, defaultValue: k },
        { id: "speed", label: "Animation Speed", type: "slider", min: 0.5, max: 3, step: 0.5, defaultValue: speed },
      ]}
      onControlChange={handleControlChange}
      className={className}
    >
      <Canvas width={500} height={400} padding={40}>
        <Axis width={420} height={320} originX={0} originY={320} x={{ min: 0, max: 100 }} y={{ min: 0, max: 100 }} />
        {clusters.map((cluster) => (
          <Cluster key={cluster.id} cluster={cluster} scaleX={1} scaleY={1} animate={false} />
        ))}
      </Canvas>
    </InteractiveCanvas>
  );
}
