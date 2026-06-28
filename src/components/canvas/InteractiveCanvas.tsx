"use client";

import { useState, useCallback, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Play, Pause, RotateCcw, ZoomIn, ZoomOut, Maximize2 } from "lucide-react";

interface ControlDef {
  id: string;
  label: string;
  type: "slider" | "toggle" | "select" | "button";
  min?: number;
  max?: number;
  step?: number;
  defaultValue: number | boolean | string;
  options?: { label: string; value: string }[];
}

interface InteractiveCanvasProps {
  title: string;
  description?: string;
  children: ReactNode;
  controls?: ControlDef[];
  onControlChange?: (id: string, value: number | boolean | string) => void;
  onPlay?: () => void;
  onPause?: () => void;
  onReset?: () => void;
  isPlaying?: boolean;
  className?: string;
}

export function InteractiveCanvas({
  title,
  description,
  children,
  controls = [],
  onControlChange,
  onPlay,
  onPause,
  onReset,
  isPlaying = false,
  className,
}: InteractiveCanvasProps) {
  const [controlValues, setControlValues] = useState<Record<string, number | boolean | string>>(
    Object.fromEntries(controls.map((c) => [c.id, c.defaultValue]))
  );
  const [isFullscreen, setIsFullscreen] = useState(false);

  const handleControlChange = useCallback(
    (id: string, value: number | boolean | string) => {
      setControlValues((prev) => ({ ...prev, [id]: value }));
      onControlChange?.(id, value);
    },
    [onControlChange]
  );

  const containerRef = useCallback((node: HTMLDivElement | null) => {
    if (node) {
      const handler = () => setIsFullscreen(!!document.fullscreenElement);
      document.addEventListener("fullscreenchange", handler);
    }
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!isFullscreen) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  }, [isFullscreen]);

  return (
    <Card className={cn("overflow-hidden", className)} ref={containerRef}>
      <div className="flex items-center justify-between px-5 py-3 border-b border-border">
        <div>
          <h3 className="text-sm font-medium">{title}</h3>
          {description && <p className="text-xs text-muted-foreground mt-0.5">{description}</p>}
        </div>
        <div className="flex items-center gap-1">
          {onPlay && (
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={isPlaying ? onPause : onPlay}>
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </Button>
          )}
          {onReset && (
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onReset}>
              <RotateCcw className="h-4 w-4" />
            </Button>
          )}
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={toggleFullscreen}>
            <Maximize2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className={cn("relative bg-muted/20", isFullscreen ? "h-screen" : "min-h-[400px]")}>
        {children}
      </div>

      {controls.length > 0 && (
        <div className="border-t border-border px-5 py-4 space-y-4">
          {controls.map((control) => (
            <div key={control.id}>
              {control.type === "slider" && (
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs text-muted-foreground">{control.label}</label>
                    <span className="text-xs font-mono text-muted-foreground">
                      {(controlValues[control.id] as number)?.toFixed(control.step && control.step < 1 ? 2 : 0)}
                    </span>
                  </div>
                  <Slider
                    value={[(controlValues[control.id] as number) || 0]}
                    min={control.min}
                    max={control.max}
                    step={control.step}
                    onValueChange={([v]) => handleControlChange(control.id, v)}
                  />
                </div>
              )}
              {control.type === "toggle" && (
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="text-xs text-muted-foreground">{control.label}</span>
                  <button
                    role="switch"
                    aria-checked={!!controlValues[control.id]}
                    onClick={() => handleControlChange(control.id, !controlValues[control.id])}
                    className={cn(
                      "relative h-5 w-9 rounded-full transition-colors",
                      controlValues[control.id] ? "bg-primary" : "bg-input"
                    )}
                  >
                    <span
                      className={cn(
                        "absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-background shadow-sm transition-transform",
                        controlValues[control.id] && "translate-x-4"
                      )}
                    />
                  </button>
                </label>
              )}
              {control.type === "select" && control.options && (
                <div>
                  <label className="text-xs text-muted-foreground block mb-1">{control.label}</label>
                  <select
                    value={controlValues[control.id] as string}
                    onChange={(e) => handleControlChange(control.id, e.target.value)}
                    className="w-full rounded-lg border border-input bg-background px-3 py-1.5 text-xs"
                  >
                    {control.options.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
