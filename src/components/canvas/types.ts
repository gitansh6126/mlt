export interface Point2D {
  x: number;
  y: number;
}

export interface PointData extends Point2D {
  id: string;
  cluster?: number;
  label?: string;
  color?: string;
  size?: number;
  opacity?: number;
}

export interface AxisConfig {
  min: number;
  max: number;
  step?: number;
  label?: string;
  visible?: boolean;
}

export interface CanvasConfig {
  width: number;
  height: number;
  padding: number;
  grid?: boolean;
  animate?: boolean;
  backgroundColor?: string;
}

export interface Vector2D {
  x: number;
  y: number;
  color?: string;
  label?: string;
  dashed?: boolean;
  opacity?: number;
}

export interface ClusterGroup {
  id: number;
  points: PointData[];
  centroid: Point2D;
  color: string;
  label?: string;
}

export interface PlaneLine {
  slope: number;
  intercept: number;
  color?: string;
  label?: string;
  dashed?: boolean;
  width?: number;
}

export interface CanvasAnimation {
  duration: number;
  delay?: number;
  easing?: "ease-in" | "ease-out" | "linear";
  loop?: boolean;
}

export type CanvasTool = "pan" | "select" | "zoom" | "draw";

export interface CanvasState {
  offsetX: number;
  offsetY: number;
  scale: number;
  selectedPoints: string[];
  activeTool: CanvasTool;
}
