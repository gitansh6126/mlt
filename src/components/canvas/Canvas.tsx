"use client";

import { useCallback, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CanvasProps {
  children?: ReactNode;
  width?: number;
  height?: number;
  className?: string;
  padding?: number;
  grid?: boolean;
  animate?: boolean;
  onMouseMove?: (x: number, y: number) => void;
  onClick?: (x: number, y: number) => void;
}

export function Canvas({
  children,
  width = 600,
  height = 400,
  className,
  padding = 40,
  grid = true,
  animate = true,
  onMouseMove,
  onClick,
}: CanvasProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });

  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    setZoom((z) => Math.max(0.5, Math.min(3, z * delta)));
  }, []);

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (e.button === 1 || (e.button === 0 && e.shiftKey)) {
        setIsPanning(true);
        setPanStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
      }
    },
    [pan]
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (isPanning) {
        setPan({ x: e.clientX - panStart.x, y: e.clientY - panStart.y });
      }
      if (onMouseMove && svgRef.current) {
        const rect = svgRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left - padding) / (width - 2 * padding)) * zoom;
        const y = ((e.clientY - rect.top - padding) / (height - 2 * padding)) * zoom;
        onMouseClick(x, y);
      }
    },
    [isPanning, panStart, onMouseMove, padding, width, height, zoom]
  );

  const handleMouseUp = useCallback(() => {
    setIsPanning(false);
  }, []);

  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      if (onClick && svgRef.current) {
        const rect = svgRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left - padding) / (width - 2 * padding);
        const y = (e.clientY - rect.top - padding) / (height - 2 * padding);
        onClick(x, y);
      }
    },
    [onClick, padding, width, height]
  );

  const viewBox = `0 0 ${width} ${height}`;

  return (
    <div className={cn("relative overflow-hidden rounded-xl border border-border bg-card", className)}>
      <svg
        ref={svgRef}
        viewBox={viewBox}
        width="100%"
        height="100%"
        className={cn(
          "cursor-grab",
          isPanning && "cursor-grabbing",
          animate && "transition-transform duration-200"
        )}
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          transformOrigin: "center center",
        }}
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onClick={handleClick}
      >
        {grid && (
          <defs>
            <pattern id="grid" width={20} height={20} patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="var(--border)" strokeWidth={0.5} opacity={0.5} />
            </pattern>
          </defs>
        )}
        {grid && <rect width={width} height={height} fill="url(#grid)" />}
        <g transform={`translate(${padding}, ${padding})`}>
          <clipPath id="canvas-clip">
            <rect width={width - 2 * padding} height={height - 2 * padding} />
          </clipPath>
          <g clipPath="url(#canvas-clip)">{children}</g>
        </g>
      </svg>
      <div className="absolute bottom-2 right-2 flex items-center gap-1 text-[10px] text-muted-foreground bg-background/80 backdrop-blur-sm rounded-md px-2 py-1 border border-border">
        <span>{Math.round(zoom * 100)}%</span>
      </div>
    </div>
  );
}

function onMouseClick(x: number, y: number) {
  void x;
  void y;
}
