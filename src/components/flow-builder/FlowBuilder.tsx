"use client";

import { useState, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronRight, ChevronLeft, Database, Filter, GitPullRequest, BarChart3, Rocket } from "lucide-react";
import { mlWorkflowData, type FlowNodeData } from "./flowData";

const iconMap: Record<string, React.ReactNode> = {
  data: <Database className="h-5 w-5" />,
  preprocess: <Filter className="h-5 w-5" />,
  train: <GitPullRequest className="h-5 w-5" />,
  eval: <BarChart3 className="h-5 w-5" />,
  deploy: <Rocket className="h-5 w-5" />,
};

const stageColors: Record<string, string> = {
  data: "border-l-blue-500 bg-blue-500/5",
  preprocess: "border-l-amber-500 bg-amber-500/5",
  train: "border-l-violet-500 bg-violet-500/5",
  eval: "border-l-emerald-500 bg-emerald-500/5",
  deploy: "border-l-rose-500 bg-rose-500/5",
};

function FlowNodeCard({
  node,
  depth = 0,
  onSelect,
}: {
  node: FlowNodeData;
  depth?: number;
  onSelect: (node: FlowNodeData) => void;
}) {
  const [expanded, setExpanded] = useState(depth < 1);

  return (
    <div className={cn("relative", depth > 0 && "ml-6 pl-4 border-l border-border")}>
      <button
        onClick={() => {
          setExpanded(!expanded);
          onSelect(node);
        }}
        className={cn(
          "w-full text-left flex items-center gap-3 rounded-xl border border-border p-4 mb-2 transition-all hover:shadow-sm",
          stageColors[node.id] || "bg-card",
          "border-l-4"
        )}
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-background shadow-sm shrink-0">
          {iconMap[node.id] || <ChevronRight className="h-4 w-4 text-muted-foreground" />}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium">{node.label}</p>
          <p className="text-xs text-muted-foreground">{node.description}</p>
        </div>
        {node.children && (
          <ChevronDown
            className={cn(
              "h-4 w-4 text-muted-foreground transition-transform",
              expanded && "rotate-180"
            )}
          />
        )}
      </button>

      <AnimatePresence>
        {expanded && node.details && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden ml-3 mb-2"
          >
            <Card className="p-3">
              <ul className="space-y-1">
                {node.details.map((detail, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="h-1 w-1 rounded-full bg-muted-foreground/40" />
                    {detail}
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {expanded && node.children && (
        <div className="mb-2">
          {node.children.map((child) => (
            <FlowNodeCard key={child.id} node={child} depth={depth + 1} onSelect={onSelect} />
          ))}
        </div>
      )}
    </div>
  );
}

export function FlowBuilder() {
  const [selectedNode, setSelectedNode] = useState<FlowNodeData | null>(null);

  const handleSelect = useCallback((node: FlowNodeData) => {
    setSelectedNode(node);
  }, []);

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <FlowNodeCard node={mlWorkflowData} depth={0} onSelect={handleSelect} />
      </div>
      <div>
        <Card className="p-5 sticky top-24">
          <h3 className="text-sm font-medium mb-3 flex items-center gap-2">
            <ChevronLeft className="h-4 w-4 text-muted-foreground" />
            Step Details
          </h3>
          {selectedNode ? (
            <div className="space-y-3">
              <div>
                <p className="text-sm font-semibold">{selectedNode.label}</p>
                <p className="text-xs text-muted-foreground">{selectedNode.description}</p>
              </div>
              {selectedNode.details && (
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-1">Key Tasks</p>
                  <ul className="space-y-1">
                    {selectedNode.details.map((d, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary/40 mt-1.5 shrink-0" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {selectedNode.children && (
                <p className="text-xs text-muted-foreground/60">
                  {selectedNode.children.length} sub-step{selectedNode.children.length !== 1 ? "s" : ""} available
                </p>
              )}
            </div>
          ) : (
            <p className="text-xs text-muted-foreground/60">Click any step to see details</p>
          )}
        </Card>
      </div>
    </div>
  );
}
