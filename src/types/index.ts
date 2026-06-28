export type TopicStatus = "not-started" | "in-progress" | "completed" | "reviewing";

export type Difficulty = "beginner" | "intermediate" | "advanced";

export interface Topic {
  id: string;
  slug: string;
  title: string;
  description: string;
  icon: string;
  difficulty: Difficulty;
  status: TopicStatus;
  prerequisites: string[];
  learningObjectives: string[];
  category: string;
  order: number;
}

export interface RoadmapNodeData {
  label: string;
  description?: string;
  icon?: string;
  slug?: string;
  [key: string]: unknown;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
  href: string;
  gradient: string;
}

export interface Progress {
  completedTopics: number;
  totalTopics: number;
  streak: number;
  lastActive: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface PYQ {
  id: string;
  year: number;
  exam: string;
  question: string;
  solution: string;
  topic: string;
  difficulty: Difficulty;
}

export interface NavItem {
  label: string;
  href: string;
  icon: string;
  children?: NavItem[];
}

export interface BreadcrumbItem {
  label: string;
  href: string;
}
