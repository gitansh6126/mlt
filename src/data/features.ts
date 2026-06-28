import { Feature } from "@/types";

export const features: Feature[] = [
  {
    id: "roadmap",
    title: "Interactive Roadmap",
    description: "Navigate through a structured learning path from fundamentals to advanced topics.",
    icon: "Map",
    href: "/roadmap",
    gradient: "from-violet-500 to-purple-600",
  },
  {
    id: "visualizations",
    title: "Live Visualizations",
    description: "Watch algorithms come alive with interactive, real-time visual demonstrations.",
    icon: "Eye",
    href: "/visualizations",
    gradient: "from-blue-500 to-cyan-600",
  },
  {
    id: "mindmaps",
    title: "Mind Maps",
    description: "Connect concepts visually and build a mental model of machine learning.",
    icon: "Brain",
    href: "/mindmaps",
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    id: "practice",
    title: "Practice & PYQs",
    description: "Test your knowledge with curated questions and previous year papers.",
    icon: "SquareCheck",
    href: "/practice",
    gradient: "from-amber-500 to-orange-600",
  },
  {
    id: "flowcharts",
    title: "Algorithm Flowcharts",
    description: "Step through algorithms visually with interactive flowchart diagrams.",
    icon: "GitMerge",
    href: "/flowcharts",
    gradient: "from-rose-500 to-pink-600",
  },
  {
    id: "revision",
    title: "Smart Revision",
    description: "Review key concepts with spaced repetition and personalized summaries.",
    icon: "RefreshCw",
    href: "/revision",
    gradient: "from-indigo-500 to-blue-600",
  },
];
