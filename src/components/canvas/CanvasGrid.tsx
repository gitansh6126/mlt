"use client";

interface CanvasGridProps {
  width: number;
  height: number;
  step?: number;
  color?: string;
  opacity?: number;
}

export function CanvasGrid({
  width,
  height,
  step = 50,
  color = "var(--border)",
  opacity = 0.3,
}: CanvasGridProps) {
  const lines: React.ReactElement[] = [];

  for (let x = 0; x <= width; x += step) {
    lines.push(
      <line key={`v-${x}`} x1={x} y1={0} x2={x} y2={height} stroke={color} strokeWidth={0.5} opacity={opacity} />
    );
  }
  for (let y = 0; y <= height; y += step) {
    lines.push(
      <line key={`h-${y}`} x1={0} y1={y} x2={width} y2={y} stroke={color} strokeWidth={0.5} opacity={opacity} />
    );
  }

  return <g>{lines}</g>;
}
