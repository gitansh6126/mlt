export interface ConceptNode {
  id: string;
  label: string;
  description: string;
  category: "foundation" | "supervised" | "unsupervised" | "optimization" | "deep-learning" | "ensemble";
  difficulty: 1 | 2 | 3 | 4 | 5;
  slug?: string;
}

export interface ConceptEdge {
  source: string;
  target: string;
  type: "prerequisite" | "related" | "extension";
}

export const conceptNodes: ConceptNode[] = [
  { id: "ml", label: "Machine Learning", description: "The study of algorithms that improve through experience", category: "foundation", difficulty: 1, slug: "/topics/ml-introduction" },
  { id: "supervised", label: "Supervised Learning", description: "Learning from labeled data", category: "foundation", difficulty: 1, slug: "/topics/supervised-learning" },
  { id: "unsupervised", label: "Unsupervised Learning", description: "Finding patterns in unlabeled data", category: "foundation", difficulty: 1, slug: "/topics/unsupervised-learning" },
  { id: "linear-regression", label: "Linear Regression", description: "Modeling linear relationships between variables", category: "supervised", difficulty: 1, slug: "/topics/linear-regression" },
  { id: "logistic-regression", label: "Logistic Regression", description: "Binary classification using the logistic function", category: "supervised", difficulty: 2, slug: "/topics/logistic-regression" },
  { id: "gd", label: "Gradient Descent", description: "Iterative optimization algorithm for minimizing loss", category: "optimization", difficulty: 2 },
  { id: "loss-function", label: "Loss Function", description: "Measures how far predictions are from targets", category: "optimization", difficulty: 1 },
  { id: "optimization", label: "Optimization", description: "Finding the parameters that minimize loss", category: "optimization", difficulty: 2 },
  { id: "svm", label: "Support Vector Machines", description: "Maximum margin classification with kernels", category: "supervised", difficulty: 3, slug: "/topics/support-vector-machines" },
  { id: "decision-trees", label: "Decision Trees", description: "Tree-based model using recursive partitioning", category: "supervised", difficulty: 2, slug: "/topics/decision-trees" },
  { id: "random-forest", label: "Random Forest", description: "Ensemble of decision trees via bagging", category: "ensemble", difficulty: 3, slug: "/topics/random-forest" },
  { id: "boosting", label: "Boosting", description: "Sequential ensemble of weak learners", category: "ensemble", difficulty: 4, slug: "/topics/boosting" },
  { id: "adaboost", label: "AdaBoost", description: "Adaptive boosting algorithm", category: "ensemble", difficulty: 4 },
  { id: "xgboost", label: "XGBoost", description: "Gradient boosted decision trees with regularization", category: "ensemble", difficulty: 5 },
  { id: "pca", label: "Principal Component Analysis", description: "Linear dimensionality reduction via eigendecomposition", category: "unsupervised", difficulty: 3, slug: "/topics/principal-component-analysis" },
  { id: "kernel-pca", label: "Kernel PCA", description: "Non-linear dimensionality reduction using kernels", category: "unsupervised", difficulty: 4, slug: "/topics/kernel-pca" },
  { id: "kmeans", label: "K-Means Clustering", description: "Partitioning data into K clusters", category: "unsupervised", difficulty: 2, slug: "/topics/k-means-clustering" },
  { id: "neural-nets", label: "Neural Networks", description: "Multi-layer perceptrons for complex pattern learning", category: "deep-learning", difficulty: 3, slug: "/topics/neural-networks" },
  { id: "backprop", label: "Backpropagation", description: "Algorithm for training neural networks", category: "deep-learning", difficulty: 4 },
  { id: "representation", label: "Representation Learning", description: "Automatically discovering useful data representations", category: "deep-learning", difficulty: 5, slug: "/topics/representation-learning" },
  { id: "regularization", label: "Regularization", description: "Techniques to prevent overfitting", category: "optimization", difficulty: 2 },
  { id: "cross-val", label: "Cross Validation", description: "Evaluating model generalization", category: "foundation", difficulty: 2 },
];

export const conceptEdges: ConceptEdge[] = [
  { source: "ml", target: "supervised", type: "extension" },
  { source: "ml", target: "unsupervised", type: "extension" },
  { source: "supervised", target: "linear-regression", type: "extension" },
  { source: "supervised", target: "logistic-regression", type: "extension" },
  { source: "supervised", target: "svm", type: "extension" },
  { source: "supervised", target: "decision-trees", type: "extension" },
  { source: "linear-regression", target: "gd", type: "prerequisite" },
  { source: "linear-regression", target: "loss-function", type: "related" },
  { source: "gd", target: "optimization", type: "extension" },
  { source: "loss-function", target: "optimization", type: "prerequisite" },
  { source: "logistic-regression", target: "neural-nets", type: "prerequisite" },
  { source: "linear-regression", target: "logistic-regression", type: "prerequisite" },
  { source: "decision-trees", target: "random-forest", type: "prerequisite" },
  { source: "random-forest", target: "boosting", type: "related" },
  { source: "boosting", target: "adaboost", type: "extension" },
  { source: "boosting", target: "xgboost", type: "extension" },
  { source: "unsupervised", target: "pca", type: "extension" },
  { source: "unsupervised", target: "kmeans", type: "extension" },
  { source: "pca", target: "kernel-pca", type: "prerequisite" },
  { source: "svm", target: "kernel-pca", type: "related" },
  { source: "neural-nets", target: "backprop", type: "prerequisite" },
  { source: "neural-nets", target: "representation", type: "extension" },
  { source: "pca", target: "representation", type: "related" },
  { source: "optimization", target: "neural-nets", type: "related" },
  { source: "optimization", target: "svm", type: "related" },
  { source: "supervised", target: "regularization", type: "related" },
  { source: "supervised", target: "cross-val", type: "related" },
  { source: "gd", target: "backprop", type: "prerequisite" },
];

export function getConcept(id: string): ConceptNode | undefined {
  return conceptNodes.find((n) => n.id === id);
}

export function getPrerequisites(id: string): ConceptNode[] {
  const prereqIds = conceptEdges.filter((e) => e.target === id && e.type === "prerequisite").map((e) => e.source);
  return prereqIds.map((pid) => getConcept(pid)).filter(Boolean) as ConceptNode[];
}

export function getNextTopics(id: string): ConceptNode[] {
  const nextIds = conceptEdges.filter((e) => e.source === id && e.type === "extension").map((e) => e.target);
  return nextIds.map((nid) => getConcept(nid)).filter(Boolean) as ConceptNode[];
}

export function getRelatedConcepts(id: string): ConceptNode[] {
  const relatedIds = conceptEdges.filter((e) => (e.source === id || e.target === id) && e.type === "related").map((e) => (e.source === id ? e.target : e.source));
  return [...new Set(relatedIds)].map((rid) => getConcept(rid)).filter(Boolean) as ConceptNode[];
}
