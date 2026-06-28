import { NavItem } from "@/types";

export const sidebarItems: NavItem[] = [
  { label: "Roadmap", href: "/roadmap", icon: "Map" },
  {
    label: "Topics",
    href: "/topics",
    icon: "BookOpen",
    children: [
      { label: "ML Introduction", href: "/topics/ml-introduction", icon: "Brain" },
      { label: "Supervised Learning", href: "/topics/supervised-learning", icon: "Target" },
      { label: "Linear Regression", href: "/topics/linear-regression", icon: "TrendingUp" },
      { label: "Logistic Regression", href: "/topics/logistic-regression", icon: "GitBranch" },
      { label: "SVM", href: "/topics/support-vector-machines", icon: "SeparatorHorizontal" },
      { label: "Decision Trees", href: "/topics/decision-trees", icon: "TreePine" },
      { label: "Random Forest", href: "/topics/random-forest", icon: "GitFork" },
      { label: "Boosting", href: "/topics/boosting", icon: "TrendingUp" },
      { label: "Neural Networks", href: "/topics/neural-networks", icon: "Network" },
      { label: "Unsupervised Learning", href: "/topics/unsupervised-learning", icon: "Layers" },
      { label: "PCA", href: "/topics/principal-component-analysis", icon: "BarChart3" },
      { label: "Kernel PCA", href: "/topics/kernel-pca", icon: "CircleDot" },
      { label: "K-Means", href: "/topics/k-means-clustering", icon: "Orbit" },
      { label: "Representation Learning", href: "/topics/representation-learning", icon: "Database" },
    ],
  },
  { label: "Visualizations", href: "/visualizations", icon: "Eye" },
  { label: "Mind Maps", href: "/mindmaps", icon: "Brain" },
  { label: "Flowcharts", href: "/flowcharts", icon: "GitMerge" },
  { label: "Practice", href: "/practice", icon: "SquareCheck" },
  { label: "PYQs", href: "/pyqs", icon: "FileText" },
  { label: "Revision", href: "/revision", icon: "RefreshCw" },
  { label: "Progress", href: "/progress", icon: "BarChart3" },
  { label: "Settings", href: "/settings", icon: "Settings" },
];
