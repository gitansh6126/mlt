import type { VisualizationDef } from "./types";

export const visualizationRegistry: VisualizationDef[] = [
  {
    id: "gradient-descent",
    title: "Gradient Descent",
    description: "Watch the optimization path as gradient descent converges to the minimum of a loss function.",
    category: "optimization",
    component: "GradientDescentVisualizer",
    controls: [
      { id: "learningRate", label: "Learning Rate", type: "slider", min: 0.01, max: 1, step: 0.01, defaultValue: 0.1 },
      { id: "epochs", label: "Epochs", type: "slider", min: 10, max: 500, step: 10, defaultValue: 100 },
      { id: "autoPlay", label: "Auto Play", type: "toggle", defaultValue: true },
    ],
    defaultAnimate: true,
    tags: ["optimization", "gradient", "loss"],
  },
  {
    id: "pca",
    title: "Principal Component Analysis",
    description: "See how PCA finds the directions of maximum variance in high-dimensional data.",
    category: "dimensionality",
    component: "PCAVisualizer",
    controls: [
      { id: "components", label: "Components", type: "slider", min: 1, max: 3, step: 1, defaultValue: 2 },
      { id: "showVectors", label: "Show Eigenvectors", type: "toggle", defaultValue: true },
      { id: "animateProjection", label: "Animate Projection", type: "toggle", defaultValue: true },
    ],
    defaultAnimate: true,
    tags: ["pca", "dimensionality", "eigenvectors", "covariance"],
  },
  {
    id: "kmeans",
    title: "K-Means Clustering",
    description: "Observe how cluster centroids move and converge during the K-Means algorithm.",
    category: "clustering",
    component: "KMeansVisualizer",
    controls: [
      { id: "clusters", label: "Number of Clusters (K)", type: "slider", min: 2, max: 8, step: 1, defaultValue: 3 },
      { id: "speed", label: "Animation Speed", type: "slider", min: 0.5, max: 3, step: 0.5, defaultValue: 1 },
    ],
    defaultAnimate: true,
    tags: ["clustering", "k-means", "unsupervised"],
  },
  {
    id: "svm",
    title: "Support Vector Machines",
    description: "Visualize decision boundaries, support vectors, and margin maximization.",
    category: "classification",
    component: "SVMVisualizer",
    controls: [
      { id: "c", label: "Regularization (C)", type: "slider", min: 0.1, max: 10, step: 0.1, defaultValue: 1 },
      { id: "kernel", label: "Kernel", type: "select", defaultValue: "linear", options: [
        { label: "Linear", value: "linear" },
        { label: "RBF", value: "rbf" },
        { label: "Polynomial", value: "poly" },
      ]},
    ],
    defaultAnimate: false,
    tags: ["svm", "classification", "kernel"],
  },
  {
    id: "linear-regression",
    title: "Linear Regression",
    description: "See how the line of best fit is computed using ordinary least squares.",
    category: "regression",
    component: "LinearRegressionVisualizer",
    controls: [
      { id: "noise", label: "Noise Level", type: "slider", min: 0, max: 2, step: 0.1, defaultValue: 0.5 },
      { id: "fitLine", label: "Show Fit Line", type: "toggle", defaultValue: true },
    ],
    defaultAnimate: true,
    tags: ["regression", "linear", "least-squares"],
  },
  {
    id: "decision-tree",
    title: "Decision Tree",
    description: "Watch how a decision tree recursively partitions the feature space.",
    category: "classification",
    component: "DecisionTreeVisualizer",
    controls: [
      { id: "maxDepth", label: "Max Depth", type: "slider", min: 1, max: 6, step: 1, defaultValue: 3 },
      { id: "animate", label: "Animate Split", type: "toggle", defaultValue: true },
    ],
    defaultAnimate: true,
    tags: ["tree", "classification", "partition"],
  },
  {
    id: "random-forest",
    title: "Random Forest",
    description: "See how an ensemble of decision trees combines to make robust predictions.",
    category: "ensemble",
    component: "RandomForestVisualizer",
    controls: [
      { id: "trees", label: "Number of Trees", type: "slider", min: 1, max: 20, step: 1, defaultValue: 5 },
      { id: "maxDepth", label: "Max Depth", type: "slider", min: 1, max: 5, step: 1, defaultValue: 3 },
    ],
    defaultAnimate: true,
    tags: ["ensemble", "forest", "bagging"],
  },
  {
    id: "neural-network",
    title: "Neural Network",
    description: "Visualize activations flowing through a multi-layer perceptron.",
    category: "neural",
    component: "NeuralNetworkVisualizer",
    controls: [
      { id: "layers", label: "Hidden Layers", type: "slider", min: 1, max: 4, step: 1, defaultValue: 2 },
      { id: "neurons", label: "Neurons per Layer", type: "slider", min: 2, max: 16, step: 1, defaultValue: 8 },
      { id: "activation", label: "Activation", type: "select", defaultValue: "relu", options: [
        { label: "ReLU", value: "relu" },
        { label: "Sigmoid", value: "sigmoid" },
        { label: "Tanh", value: "tanh" },
      ]},
    ],
    defaultAnimate: true,
    tags: ["neural", "deep-learning", "activation"],
  },
  {
    id: "adaboost",
    title: "AdaBoost",
    description: "See how weak learners are combined sequentially to create a strong classifier.",
    category: "ensemble",
    component: "AdaBoostVisualizer",
    controls: [
      { id: "estimators", label: "Number of Estimators", type: "slider", min: 1, max: 10, step: 1, defaultValue: 5 },
      { id: "learningRate", label: "Learning Rate", type: "slider", min: 0.1, max: 2, step: 0.1, defaultValue: 1 },
    ],
    defaultAnimate: true,
    tags: ["boosting", "ensemble", "adaboost"],
  },
];

export function getVisualization(id: string): VisualizationDef | undefined {
  return visualizationRegistry.find((v) => v.id === id);
}

export function getVisualizationsByCategory(category: string): VisualizationDef[] {
  return visualizationRegistry.filter((v) => v.category === category);
}
