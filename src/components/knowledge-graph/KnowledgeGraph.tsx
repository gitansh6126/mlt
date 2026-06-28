"use client";

import { useCallback, useMemo, useState } from "react";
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
import { cn } from "@/lib/utils";
import { conceptNodes, conceptEdges, getPrerequisites, getNextTopics, getRelatedConcepts, type ConceptNode } from "./knowledgeData";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { X, BookOpen, ArrowRight, Link2 } from "lucide-react";

const categoryColors: Record<string, string> = {
  foundation: "from-slate-500 to-gray-600",
  supervised: "from-blue-500 to-indigo-600",
  unsupervised: "from-emerald-500 to-teal-600",
  optimization: "from-amber-500 to-orange-600",
  "deep-learning": "from-violet-500 to-purple-600",
  ensemble: "from-rose-500 to-pink-600",
};

function ConceptGraphNode({ data, selected }: NodeProps) {
  const node = data as unknown as ConceptNode;
  const difficultyColors: Record<number, string> = {
    1: "bg-green-500/20 text-green-600",
    2: "bg-blue-500/20 text-blue-600",
    3: "bg-amber-500/20 text-amber-600",
    4: "bg-orange-500/20 text-orange-600",
    5: "bg-rose-500/20 text-rose-600",
  };

  return (
    <div
      className={cn(
        "px-4 py-3 rounded-xl border-2 transition-all duration-200 min-w-[140px]",
        "bg-card hover:shadow-lg",
        selected ? "border-primary shadow-lg ring-2 ring-primary/20" : "border-border hover:border-primary/30"
      )}
    >
      <Handle type="target" position={Position.Top} className="!bg-primary/30 !w-2 !h-2" />
      <div className="flex items-center gap-2 mb-1.5">
        <span className={cn("text-[9px] font-medium px-1.5 py-0.5 rounded", difficultyColors[node.difficulty])}>
          L{node.difficulty}
        </span>
      </div>
      <p className="text-sm font-medium leading-tight">{node.label}</p>
      <Handle type="source" position={Position.Bottom} className="!bg-primary/30 !w-2 !h-2" />
    </div>
  );
}

const nodeTypes = { conceptNode: ConceptGraphNode };

export function KnowledgeGraph({ activeConceptId }: { activeConceptId?: string }) {
  const [selectedConcept, setSelectedConcept] = useState<ConceptNode | null>(null);
  const [selectedRelated, setSelectedRelated] = useState<{
    prereqs: ConceptNode[];
    next: ConceptNode[];
    related: ConceptNode[];
  } | null>(null);

  const initialNodes: Node[] = useMemo(
    () =>
      conceptNodes.map((c, i) => ({
        id: c.id,
        type: "conceptNode",
        position: {
          x: 200 * (i % 5) + 50,
          y: 150 * Math.floor(i / 5) + 50,
        },
        data: { ...c },
      })),
    []
  );

  const initialEdges: Edge[] = useMemo(
    () =>
      conceptEdges.map((e, i) => ({
        id: `e-${i}`,
        source: e.source,
        target: e.target,
        type: "smoothstep",
        animated: e.type === "prerequisite",
        markerEnd: { type: MarkerType.ArrowClosed, color: "#7c3aed", width: 15 },
        style: {
          stroke: e.type === "prerequisite" ? "#7c3aed" : e.type === "extension" ? "#10b981" : "#f59e0b",
          strokeWidth: e.type === "prerequisite" ? 2 : 1.5,
          opacity: 0.5,
        },
        label: e.type,
      })),
    []
  );

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onNodeClick = useCallback(
    (_: React.MouseEvent, node: Node) => {
      const data = node.data as unknown as ConceptNode;
      setSelectedConcept(data);
      setSelectedRelated({
        prereqs: getPrerequisites(data.id),
        next: getNextTopics(data.id),
        related: getRelatedConcepts(data.id),
      });
    },
    []
  );

  return (
    <div className="relative">
      <div className="h-[500px] rounded-xl border border-border overflow-hidden">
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
            maskColor="rgba(0,0,0,0.1)"
            nodeColor={(n) => {
              const data = n.data as unknown as ConceptNode;
              return categoryColors[data.category] ? "#7c3aed" : "#6366f1";
            }}
          />
        </ReactFlow>
      </div>

      {selectedConcept && (
        <Card className="mt-4">
          <div className="flex items-start justify-between p-4 pb-2">
            <div className="flex items-center gap-3">
              <div className={cn("h-10 w-10 rounded-xl bg-gradient-to-br flex items-center justify-center", categoryColors[selectedConcept.category])}>
                <BookOpen className="h-5 w-5 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-sm">{selectedConcept.label}</h4>
                <p className="text-xs text-muted-foreground">{selectedConcept.description}</p>
              </div>
            </div>
            <button onClick={() => { setSelectedConcept(null); setSelectedRelated(null); }} className="text-muted-foreground hover:text-foreground">
              <X className="h-4 w-4" />
            </button>
          </div>
          {selectedRelated && (
            <CardContent className="grid gap-4 sm:grid-cols-3 pt-2">
              <div>
                <p className="text-xs font-medium text-muted-foreground flex items-center gap-1 mb-2">
                  <ArrowRight className="h-3 w-3 rotate-180" /> Prerequisites
                </p>
                {selectedRelated.prereqs.length > 0 ? (
                  <div className="flex flex-wrap gap-1">
                    {selectedRelated.prereqs.map((p) => (
                      <Badge key={p.id} variant="secondary" className="text-[10px]">{p.label}</Badge>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-muted-foreground/60">None</p>
                )}
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground flex items-center gap-1 mb-2">
                  <ArrowRight className="h-3 w-3" /> Next Topics
                </p>
                {selectedRelated.next.length > 0 ? (
                  <div className="flex flex-wrap gap-1">
                    {selectedRelated.next.map((n) => (
                      <Badge key={n.id} variant="secondary" className="text-[10px]">{n.label}</Badge>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-muted-foreground/60">None</p>
                )}
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground flex items-center gap-1 mb-2">
                  <Link2 className="h-3 w-3" /> Related
                </p>
                {selectedRelated.related.length > 0 ? (
                  <div className="flex flex-wrap gap-1">
                    {selectedRelated.related.map((r) => (
                      <Badge key={r.id} variant="secondary" className="text-[10px]">{r.label}</Badge>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-muted-foreground/60">None</p>
                )}
              </div>
            </CardContent>
          )}
        </Card>
      )}
    </div>
  );
}
