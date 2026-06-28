"use client";

import { useMemo, useState, useCallback } from "react";
import { Canvas } from "@/components/canvas/Canvas";
import { InteractiveCanvas } from "@/components/canvas/InteractiveCanvas";
import { cn } from "@/lib/utils";

interface NeuralNetworkVisualizerProps {
  className?: string;
}

interface Neuron {
  id: string;
  layer: number;
  index: number;
  x: number;
  y: number;
  activation: number;
}

interface Connection {
  from: string;
  to: string;
  weight: number;
}

export function NeuralNetworkVisualizer({ className }: NeuralNetworkVisualizerProps) {
  const [hiddenLayers, setHiddenLayers] = useState(2);
  const [neuronsPerLayer, setNeuronsPerLayer] = useState(8);
  const [activation, setActivation] = useState("relu");

  const layerConfig = useMemo(() => {
    return [3, ...Array(hiddenLayers).fill(neuronsPerLayer), 2];
  }, [hiddenLayers, neuronsPerLayer]);

  const { neurons, connections } = useMemo(() => {
    const n: Neuron[] = [];
    const conns: Connection[] = [];
    const layerWidth = 400;
    const maxNeurons = Math.max(...layerConfig);
    const layerGap = layerWidth / (layerConfig.length - 1 || 1);

    layerConfig.forEach((numNeurons, layerIdx) => {
      const layerHeight = Math.min(numNeurons * 30, 300);
      const startY = (320 - layerHeight) / 2;
      const gap = numNeurons > 1 ? layerHeight / (numNeurons - 1) : 0;

      for (let i = 0; i < numNeurons; i++) {
        n.push({
          id: `n-${layerIdx}-${i}`,
          layer: layerIdx,
          index: i,
          x: layerIdx * layerGap + 20,
          y: startY + i * gap,
          activation: Math.random(),
        });
      }
    });

    for (let l = 0; l < layerConfig.length - 1; l++) {
      const fromNeurons = n.filter((ne) => ne.layer === l);
      const toNeurons = n.filter((ne) => ne.layer === l + 1);
      for (const fn of fromNeurons) {
        for (const tn of toNeurons) {
          conns.push({ from: fn.id, to: tn.id, weight: (Math.random() - 0.5) * 2 });
        }
      }
    }

    return { neurons: n, connections: conns };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hiddenLayers, neuronsPerLayer]);

  const getActivationColor = (val: number) => {
    const h = 270 - val * 270;
    return `hsl(${h}, 70%, ${40 + val * 30}%)`;
  };

  const handleControlChange = useCallback((id: string, value: number | boolean | string) => {
    if (id === "layers") setHiddenLayers(value as number);
    if (id === "neurons") setNeuronsPerLayer(value as number);
    if (id === "activation") setActivation(value as string);
  }, []);

  return (
    <InteractiveCanvas
      title="Neural Network"
      description={`${hiddenLayers} hidden layers · ${activation.toUpperCase()} activation · ${connections.length} connections`}
      controls={[
        { id: "layers", label: "Hidden Layers", type: "slider", min: 1, max: 4, step: 1, defaultValue: hiddenLayers },
        { id: "neurons", label: "Neurons per Layer", type: "slider", min: 2, max: 16, step: 1, defaultValue: neuronsPerLayer },
        {
          id: "activation", label: "Activation", type: "select", defaultValue: activation,
          options: [
            { label: "ReLU", value: "relu" },
            { label: "Sigmoid", value: "sigmoid" },
            { label: "Tanh", value: "tanh" },
          ],
        },
      ]}
      onControlChange={handleControlChange}
      className={className}
    >
      <Canvas width={500} height={400} padding={20} grid={false}>
        {connections.map((conn) => {
          const fromN = neurons.find((n) => n.id === conn.from);
          const toN = neurons.find((n) => n.id === conn.to);
          if (!fromN || !toN) return null;
          return (
            <line
              key={`${conn.from}-${conn.to}`}
              x1={fromN.x}
              y1={fromN.y}
              x2={toN.x}
              y2={toN.y}
              stroke={conn.weight > 0 ? "#7c3aed" : "#ef4444"}
              strokeWidth={Math.abs(conn.weight) * 1.5 + 0.5}
              opacity={0.15}
            />
          );
        })}
        {neurons.map((neuron) => (
          <g key={neuron.id}>
            <circle
              cx={neuron.x}
              cy={neuron.y}
              r={6}
              fill={getActivationColor(neuron.activation)}
              stroke="var(--border)"
              strokeWidth={1}
              opacity={0.9}
            />
            <text
              x={neuron.x}
              y={neuron.y + 1}
              textAnchor="middle"
              className="fill-white text-[5px] font-medium"
            >
              {neuron.activation.toFixed(1)}
            </text>
          </g>
        ))}
      </Canvas>
    </InteractiveCanvas>
  );
}
