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
  type NodeProps,
  Handle,
  Position,
  useNodesState,
  useEdgesState,
  MarkerType,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { PageLayout } from "@/components/layout/PageLayout";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { SectionTitle } from "@/components/sections/SectionTitle";
import { roadmapNodes as dataNodes, roadmapEdges as dataEdges } from "@/data/roadmap";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Brain,
  Target,
  TrendingUp,
  GitBranch,
  SeparatorHorizontal,
  TreePine,
  GitFork,
  Network,
  Layers,
  BarChart3,
  CircleDot,
  Orbit,
  Database,
  Map,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Brain,
  Target,
  TrendingUp,
  GitBranch,
  SeparatorHorizontal,
  TreePine,
  GitFork,
  Network,
  Layers,
  BarChart3,
  CircleDot,
  Orbit,
  Database,
  Map,
};

function RoadmapNode({ data, selected }: NodeProps) {
  const nodeData = data as { label: string; description?: string; icon?: string; slug?: string };
  const Icon = nodeData.icon ? iconMap[nodeData.icon] : undefined;

  return (
    <div
      className={cn(
        "px-4 py-3 rounded-xl border-2 transition-all duration-200 cursor-pointer min-w-[140px]",
        "bg-card hover:shadow-md",
        selected
          ? "border-primary shadow-lg ring-2 ring-primary/20"
          : "border-border hover:border-primary/30"
      )}
    >
      <Handle type="target" position={Position.Top} className="!bg-primary/30 !w-2 !h-2" />
      <div className="flex items-center gap-2.5">
        {Icon && <Icon className="h-4 w-4 text-primary shrink-0" />}
        <span className="text-sm font-medium">{nodeData.label}</span>
      </div>
      {nodeData.description && (
        <p className="text-[10px] text-muted-foreground mt-1 leading-tight">{nodeData.description}</p>
      )}
      <Handle type="source" position={Position.Bottom} className="!bg-primary/30 !w-2 !h-2" />
    </div>
  );
}

const nodeTypes = { roadmap: RoadmapNode };

export default function RoadmapPage() {
  const router = useRouter();
  const [nodes, setNodes, onNodesChange] = useNodesState(dataNodes as unknown as Node[]);
  const [edges, setEdges, onEdgesChange] = useEdgesState(
    dataEdges.map((e) => ({
      ...e,
      markerEnd: { type: MarkerType.ArrowClosed, color: "#7c3aed" },
      style: { stroke: "#7c3aed", strokeWidth: 2, opacity: 0.4 },
      animated: e.animated,
    })) as Edge[]
  );

  const onNodeClick = useCallback(
    (_: React.MouseEvent, node: Node) => {
      const nodeData = node.data as { slug?: string };
      if (nodeData.slug) {
        router.push(nodeData.slug);
      }
    },
    [router]
  );

  return (
    <PageLayout>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Roadmap", href: "/roadmap" }]} />
      <SectionTitle
        title="ML Learning Roadmap"
        subtitle="Navigate through the complete machine learning curriculum. Click any node to start learning."
        align="left"
        className="mb-6"
      />
      <div className="h-[600px] w-full rounded-xl border border-border overflow-hidden">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onNodeClick={onNodeClick}
          nodeTypes={nodeTypes}
          fitView
          attributionPosition="bottom-left"
          minZoom={0.5}
          maxZoom={1.5}
        >
          <Background variant={BackgroundVariant.Dots} gap={16} size={1} color="var(--border)" />
          <Controls className="rounded-lg border-border shadow-sm" />
          <MiniMap
            className="rounded-lg border-border shadow-sm"
            nodeStrokeWidth={3}
            nodeColor={(node) => {
              if (node.type === "roadmap") return "#7c3aed";
              return "#6366f1";
            }}
            maskColor="rgba(0,0,0,0.1)"
          />
        </ReactFlow>
      </div>
    </PageLayout>
  );
}
