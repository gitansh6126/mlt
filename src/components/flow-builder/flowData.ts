export interface FlowNodeData {
  id: string;
  label: string;
  description: string;
  icon?: string;
  details?: string[];
  children?: FlowNodeData[];
}

export const mlWorkflowData: FlowNodeData = {
  id: "root",
  label: "ML Pipeline",
  description: "End-to-end machine learning workflow",
  children: [
    {
      id: "data",
      label: "Dataset",
      description: "Collect and prepare raw data",
      details: [
        "Identify data sources",
        "Collect labeled/unlabeled data",
        "Ensure data quality",
        "Split into train/test sets",
      ],
      children: [
        { id: "collect", label: "Collection", description: "Gather data from sources", details: ["Databases", "APIs", "Files", "Web scraping"] },
        { id: "label", label: "Labeling", description: "Annotate data with ground truth", details: ["Manual labeling", "Active learning", "Synthetic data"] },
      ],
    },
    {
      id: "preprocess",
      label: "Preprocessing",
      description: "Clean and transform raw data",
      details: [
        "Handle missing values",
        "Normalize/standardize features",
        "Encode categorical variables",
        "Remove outliers",
      ],
      children: [
        { id: "clean", label: "Cleaning", description: "Handle missing data and outliers", details: ["Imputation", "Outlier removal", "Deduplication"] },
        { id: "transform", label: "Transformation", description: "Scale and encode features", details: ["StandardScaler", "One-hot encoding", "Log transform"] },
      ],
    },
    {
      id: "train",
      label: "Training",
      description: "Fit a model to the training data",
      details: [
        "Select an algorithm",
        "Initialize parameters",
        "Run optimization",
        "Monitor convergence",
      ],
      children: [
        { id: "select", label: "Algorithm Selection", description: "Choose appropriate ML algorithm", details: ["Task type", "Data size", "Interpretability"] },
        { id: "fit", label: "Model Fitting", description: "Optimize parameters on training data", details: ["Forward pass", "Loss computation", "Backpropagation"] },
      ],
    },
    {
      id: "eval",
      label: "Evaluation",
      description: "Assess model performance",
      details: [
        "Compute metrics on test set",
        "Analyze errors",
        "Compare baselines",
        "Check for overfitting",
      ],
      children: [
        { id: "metrics", label: "Metrics", description: "Performance metrics", details: ["Accuracy", "Precision/Recall", "F1-Score", "MSE/RMSE"] },
        { id: "validate", label: "Validation", description: "Cross-validation strategies", details: ["K-Fold", "Stratified", "Leave-one-out"] },
      ],
    },
    {
      id: "deploy",
      label: "Deployment",
      description: "Serve model in production",
      details: [
        "Export model artifact",
        "Set up serving infrastructure",
        "Monitor performance",
        "Handle data drift",
      ],
    },
  ],
};

export function flattenFlowData(node: FlowNodeData): FlowNodeData[] {
  const result: FlowNodeData[] = [node];
  if (node.children) {
    for (const child of node.children) {
      result.push(...flattenFlowData(child));
    }
  }
  return result;
}
