"use client";

import { useCallback } from "react";
import {
  ReactFlow,
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  type Node,
  type Edge,
  type Connection,
  addEdge,
  useNodesState,
  useEdgesState,
  MarkerType,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

const initialNodes: Node[] = [
  {
    id: "start",
    type: "input",
    position: { x: 150, y: 0 },
    data: { label: "Load Data" },
    className: "bg-primary/10 border-primary/30 font-medium",
  },
  {
    id: "split",
    position: { x: 150, y: 100 },
    data: { label: "Train/Test Split" },
  },
  {
    id: "preprocess",
    position: { x: 150, y: 200 },
    data: { label: "Preprocess Data" },
  },
  {
    id: "train",
    position: { x: 150, y: 300 },
    data: { label: "Train Model" },
  },
  {
    id: "evaluate",
    position: { x: 150, y: 400 },
    data: { label: "Evaluate" },
  },
  {
    id: "decision",
    type: "default",
    position: { x: 150, y: 500 },
    data: { label: "Good Enough?" },
    className: "border-amber-500/50",
  },
  {
    id: "tune",
    position: { x: 0, y: 500 },
    data: { label: "Hyperparameter Tuning" },
  },
  {
    id: "end",
    type: "output",
    position: { x: 150, y: 600 },
    data: { label: "Deploy Model" },
    className: "bg-emerald-500/10 border-emerald-500/30 font-medium",
  },
];

const initialEdges: Edge[] = [
  { id: "e-start-split", source: "start", target: "split", markerEnd: { type: MarkerType.ArrowClosed } },
  { id: "e-split-pre", source: "split", target: "preprocess", markerEnd: { type: MarkerType.ArrowClosed } },
  { id: "e-pre-train", source: "preprocess", target: "train", markerEnd: { type: MarkerType.ArrowClosed } },
  { id: "e-train-eval", source: "train", target: "evaluate", markerEnd: { type: MarkerType.ArrowClosed } },
  { id: "e-eval-dec", source: "evaluate", target: "decision", markerEnd: { type: MarkerType.ArrowClosed } },
  { id: "e-dec-tune", source: "decision", target: "tune", markerEnd: { type: MarkerType.ArrowClosed }, label: "No", style: { stroke: "#f59e0b" } },
  { id: "e-tune-train", source: "tune", target: "train", markerEnd: { type: MarkerType.ArrowClosed }, style: { stroke: "#f59e0b" } },
  { id: "e-dec-end", source: "decision", target: "end", markerEnd: { type: MarkerType.ArrowClosed }, label: "Yes", style: { stroke: "#10b981" } },
];

interface FlowchartCanvasProps {
  nodes?: Node[];
  edges?: Edge[];
  height?: string;
}

export function FlowchartCanvas({
  nodes: externalNodes,
  edges: externalEdges,
  height = "h-[600px]",
}: FlowchartCanvasProps) {
  const [nodes, setNodes, onNodesChange] = useNodesState(externalNodes || initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(externalEdges || initialEdges);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  return (
    <div className={height + " w-full rounded-xl border border-border overflow-hidden"}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        fitView
        attributionPosition="bottom-left"
      >
        <Background variant={BackgroundVariant.Dots} gap={16} size={1} />
        <Controls className="rounded-lg border-border shadow-sm" />
        <MiniMap className="rounded-lg border-border shadow-sm" />
      </ReactFlow>
    </div>
  );
}
