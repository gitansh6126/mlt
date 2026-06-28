export interface ControlConfig {
  id: string;
  label: string;
  type: "slider" | "toggle" | "select" | "button";
  min?: number;
  max?: number;
  step?: number;
  defaultValue: number | boolean | string;
  options?: { label: string; value: string }[];
}

export interface VisualizationDef {
  id: string;
  title: string;
  description: string;
  category: "dimensionality" | "clustering" | "classification" | "regression" | "optimization" | "ensemble" | "neural";
  component: string;
  controls: ControlConfig[];
  defaultAnimate: boolean;
  tags: string[];
}

export interface VisualizationAPI {
  title: string;
  description: string;
  controls: ControlConfig[];
  isPlaying: boolean;
  reset(): void;
  play(): void;
  pause(): void;
  setParam(id: string, value: number | boolean | string): void;
}

export type VizParams = Record<string, number | boolean | string>;

export function generateRandomData(
  n: number,
  dims: number,
  clusters: number,
  seed?: number
): number[][] {
  let s = seed ?? 42;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };

  const centers: number[][] = Array.from({ length: clusters }, () =>
    Array.from({ length: dims }, () => rand() * 10 - 5)
  );

  return Array.from({ length: n }, () => {
    const c = Math.floor(rand() * clusters);
    return centers[c].map((center) => center + (rand() - 0.5) * 2);
  });
}

export function normalizeData(data: number[][]): number[][] {
  const dims = data[0].length;
  const mins = Array.from({ length: dims }, (_, i) => Math.min(...data.map((d) => d[i])));
  const maxs = Array.from({ length: dims }, (_, i) => Math.max(...data.map((d) => d[i])));
  return data.map((row) => row.map((v, i) => (v - mins[i]) / (maxs[i] - mins[i] || 1)));
}

export function covarianceMatrix(data: number[][]): number[][] {
  const n = data.length;
  const dims = data[0].length;
  const means = Array.from({ length: dims }, (_, i) => data.reduce((s, r) => s + r[i], 0) / n);
  const cov: number[][] = Array.from({ length: dims }, () => Array(dims).fill(0));
  for (const row of data) {
    for (let i = 0; i < dims; i++) {
      for (let j = 0; j < dims; j++) {
        cov[i][j] += (row[i] - means[i]) * (row[j] - means[j]);
      }
    }
  }
  for (let i = 0; i < dims; i++) {
    for (let j = 0; j < dims; j++) {
      cov[i][j] /= n - 1;
    }
  }
  return cov;
}

export function eigenDecomposition(matrix: number[][]): {
  values: number[];
  vectors: number[][];
} {
  const n = matrix.length;
  let vecs: number[][] = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => (i === j ? 1 : 0))
  );
  const vals = matrix.map((row) => [...row]);

  for (let iter = 0; iter < 100; iter++) {
    let maxOff = 0;
    let p = 0;
    let q = 0;
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        if (Math.abs(vals[i][j]) > maxOff) {
          maxOff = Math.abs(vals[i][j]);
          p = i;
          q = j;
        }
      }
    }
    if (maxOff < 1e-10) break;

    const theta = vals[q][q] === vals[p][p]
      ? Math.PI / 4
      : 0.5 * Math.atan2(2 * vals[p][q], vals[q][q] - vals[p][p]);
    const c = Math.cos(theta);
    const s = Math.sin(theta);

    const newVals = vals.map((r) => [...r]);
    for (let i = 0; i < n; i++) {
      newVals[p][i] = c * vals[p][i] + s * vals[q][i];
      newVals[q][i] = -s * vals[p][i] + c * vals[q][i];
    }
    for (let i = 0; i < n; i++) {
      vals[i][p] = c * newVals[i][p] + s * newVals[i][q];
      vals[i][q] = -s * newVals[i][p] + c * newVals[i][q];
    }
    vals[p][q] = 0;
    vals[q][p] = 0;

    for (let i = 0; i < n; i++) {
      const nvpi = c * vecs[i][p] + s * vecs[i][q];
      const nvqi = -s * vecs[i][p] + c * vecs[i][q];
      vecs[i][p] = nvpi;
      vecs[i][q] = nvqi;
    }
  }

  const eigenvalues = Array.from({ length: n }, (_, i) => vals[i][i]);
  const order = eigenvalues.map((_, i) => i).sort((a, b) => eigenvalues[b] - eigenvalues[a]);
  return {
    values: order.map((i) => eigenvalues[i]),
    vectors: order.map((i) => vecs.map((r) => r[i])),
  };
}
