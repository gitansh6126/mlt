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
  type NodeTypes,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

const initialNodes: Node[] = [
  {
    id: "ml",
    type: "default",
    position: { x: 400, y: 0 },
    data: { label: "Machine Learning" },
    className: "font-semibold",
  },
  {
    id: "supervised",
    type: "default",
    position: { x: 200, y: 150 },
    data: { label: "Supervised" },
  },
  {
    id: "unsupervised",
    type: "default",
    position: { x: 600, y: 150 },
    data: { label: "Unsupervised" },
  },
  {
    id: "regression",
    type: "default",
    position: { x: 50, y: 300 },
    data: { label: "Regression" },
  },
  {
    id: "classification",
    type: "default",
    position: { x: 250, y: 300 },
    data: { label: "Classification" },
  },
  {
    id: "clustering",
    type: "default",
    position: { x: 500, y: 300 },
    data: { label: "Clustering" },
  },
  {
    id: "dimension",
    type: "default",
    position: { x: 700, y: 300 },
    data: { label: "Dim. Reduction" },
  },
];

const initialEdges: Edge[] = [
  { id: "e-ml-sup", source: "ml", target: "supervised" },
  { id: "e-ml-unsup", source: "ml", target: "unsupervised" },
  { id: "e-sup-reg", source: "supervised", target: "regression" },
  { id: "e-sup-cls", source: "supervised", target: "classification" },
  { id: "e-unsup-clu", source: "unsupervised", target: "clustering" },
  { id: "e-unsup-dim", source: "unsupervised", target: "dimension" },
];

interface MindMapCanvasProps {
  nodes?: Node[];
  edges?: Edge[];
  height?: string;
}

export function MindMapCanvas({
  nodes: externalNodes,
  edges: externalEdges,
  height = "h-[600px]",
}: MindMapCanvasProps) {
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
        <MiniMap
          className="rounded-lg border-border shadow-sm"
          nodeStrokeWidth={3}
          nodeColor={(node) => {
            if (node.id === "ml") return "#7c3aed";
            if (node.data.label === "Supervised") return "#3b82f6";
            if (node.data.label === "Unsupervised") return "#10b981";
            return "#6366f1";
          }}
        />
      </ReactFlow>
    </div>
  );
}
