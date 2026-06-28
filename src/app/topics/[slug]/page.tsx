"use client";

import { useParams, notFound } from "next/navigation";
import { useState, useCallback } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { SectionTitle } from "@/components/sections/SectionTitle";
import { InfoBox } from "@/components/sections/InfoBox";
import { MathBlock } from "@/components/sections/MathBlock";
import { VisualizationPlaceholder } from "@/components/graphs/VisualizationPlaceholder";
import { FlowchartBlock } from "@/components/graphs/FlowchartBlock";
import { MindMapBlock } from "@/components/graphs/MindMapBlock";
import { PlaygroundPlaceholder } from "@/components/playground/PlaygroundPlaceholder";
import { FadeIn } from "@/components/animations/FadeIn";
import { QuizCard } from "@/components/cards/QuizCard";
import { PYQCard } from "@/components/cards/PYQCard";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { LearningTimeline, createDefaultStages, type StageStatus } from "@/components/timeline/LearningTimeline";
import { KnowledgeGraph } from "@/components/knowledge-graph/KnowledgeGraph";
import { FlowBuilder } from "@/components/flow-builder/FlowBuilder";
import { PCAVisualizer } from "@/components/algorithms/PCAVisualizer";
import { Canvas } from "@/components/canvas/Canvas";
import { Point } from "@/components/canvas/Point";
import { Axis } from "@/components/canvas/Axis";
import { Vector } from "@/components/canvas/Vector";
import { InteractiveCanvas } from "@/components/canvas/InteractiveCanvas";
import { topics } from "@/data/topics";
import { cn } from "@/lib/utils";
import {
  BookOpen,
  ListChecks,
  GitBranch,
  Eye,
  Infinity,
  FileText,
  AlertTriangle,
  RefreshCw,
  ArrowRight,
  Brain,
  Target,
  TrendingUp,
  SeparatorHorizontal,
  TreePine,
  GitFork,
  Network,
  Layers,
  BarChart3,
  CircleDot,
  Orbit,
  Database,
  type LucideIcon,
  ChevronRight,
  Lightbulb,
  Sigma,
  Play,
} from "lucide-react";
import Link from "next/link";
import type { QuizQuestion, PYQ } from "@/types";

const iconMap: Record<string, LucideIcon> = {
  Brain, Target, TrendingUp, GitBranch, SeparatorHorizontal,
  TreePine, GitFork, Network, Layers, BarChart3, CircleDot, Orbit, Database,
};

const difficultyColors = {
  beginner: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  intermediate: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  advanced: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
};

const pcaQuizzes: QuizQuestion[] = [
  {
    id: "pca-q1",
    question: "What is the primary goal of Principal Component Analysis (PCA)?",
    options: [
      "To maximize the number of features in a dataset",
      "To reduce dimensionality while preserving maximum variance",
      "To cluster similar data points together",
      "To classify data into predefined categories",
    ],
    correctAnswer: 1,
    explanation: "PCA finds a lower-dimensional representation of data that preserves as much variance as possible. It transforms the original features into principal components that are orthogonal and capture decreasing amounts of variance.",
  },
  {
    id: "pca-q2",
    question: "What mathematical concept is central to computing principal components?",
    options: [
      "Gradient descent",
      "Eigendecomposition of the covariance matrix",
      "Bayes' theorem",
      "Convolution",
    ],
    correctAnswer: 1,
    explanation: "PCA uses eigendecomposition of the covariance matrix to find eigenvectors (principal component directions) and eigenvalues (amount of variance explained). The eigenvectors point in the directions of maximum variance.",
  },
  {
    id: "pca-q3",
    question: "If the first principal component explains 85% of the variance and the second explains 10%, what does this tell you?",
    options: [
      "You need at least 5 components",
      "The data is mostly one-dimensional and can be safely reduced to 1-2 dimensions",
      "PCA has failed to capture the structure",
      "The eigenvalues are negative",
    ],
    correctAnswer: 1,
    explanation: "When the first few components capture most of the variance, it indicates the data lies near a lower-dimensional subspace. Reducing to 1-2 dimensions would preserve most of the information (95% in this case).",
  },
  {
    id: "pca-q4",
    question: "What does it mean for principal components to be orthogonal?",
    options: [
      "They have the same length",
      "They are statistically independent",
      "Their dot product is zero — they are perpendicular",
      "They sum to zero",
    ],
    correctAnswer: 2,
    explanation: "Orthogonal vectors are perpendicular — their dot product is zero. This ensures that each principal component captures unique variance not already captured by other components, making PCA efficient.",
  },
];

const pcaPYQs: PYQ[] = [
  {
    id: "pca-pyq1", year: 2024, exam: "Mid Semester",
    question: "Explain the steps involved in performing PCA on a dataset. How do you determine the number of principal components to retain?",
    solution: "Steps: (1) Standardize the data (zero mean, unit variance). (2) Compute the covariance matrix. (3) Compute eigenvectors and eigenvalues. (4) Sort eigenvectors by descending eigenvalues. (5) Select top k eigenvectors. (6) Project data onto the selected eigenvectors. To determine k: use the explained variance ratio (cumulative), scree plot (elbow method), or Kaiser criterion (eigenvalues > 1).",
    topic: "pca", difficulty: "intermediate",
  },
  {
    id: "pca-pyq2", year: 2024, exam: "End Semester",
    question: "Compare PCA with t-SNE for dimensionality reduction. When would you use one over the other?",
    solution: "PCA is linear, deterministic, faster, and preserves global structure (variance). t-SNE is non-linear, stochastic, slower, and preserves local structure. Use PCA for: preprocessing, feature extraction, when interpretability matters. Use t-SNE for: visualization of high-dimensional data (2D/3D), exploring clusters. PCA is better for downstream ML tasks; t-SNE is primarily for visualization.",
    topic: "pca", difficulty: "advanced",
  },
  {
    id: "pca-pyq3", year: 2023, exam: "Mid Semester",
    question: "A dataset has 100 features. After applying PCA, the first 10 components explain 95% of the variance. What does this imply? How many components would you use?",
    solution: "This implies high redundancy in the features — the data effectively lies in a ~10-dimensional subspace. You would use 10 components, reducing dimensionality from 100 to 10 while preserving 95% of the information. This is typical when features are highly correlated (e.g., pixel values, sensor readings).",
    topic: "pca", difficulty: "beginner",
  },
];

function generateCovarianceData() {
  const points: { x: number; y: number; id: string }[] = [];
  for (let i = 0; i < 30; i++) {
    const angle = Math.random() * Math.PI * 2;
    const r = Math.sqrt(Math.random()) * 40;
    points.push({
      id: `cov-${i}`,
      x: 50 + r * Math.cos(angle) * 1.5 + r * Math.sin(angle) * 0.5,
      y: 50 + r * Math.sin(angle) * 0.8,
    });
  }
  return points;
}

export default function TopicPage() {
  const params = useParams();
  const slug = params.slug as string;
  const topic = topics.find((t) => t.slug === slug);
  const isPCA = slug === "principal-component-analysis";
  const [timelineStatuses, setTimelineStatuses] = useState<Record<string, StageStatus>>({
    watch: "available", visualize: "available", experiment: "available",
    practice: "locked", pyqs: "locked", mastered: "locked",
  });

  const [covAnimation, setCovAnimation] = useState(0);
  const [showCovPlay, setShowCovPlay] = useState(false);

  const covData = generateCovarianceData();

  const handleStageClick = useCallback((stageId: string) => {
    setTimelineStatuses((prev) => ({ ...prev, [stageId]: "in-progress" }));
  }, []);

  if (!topic) {
    notFound();
  }

  const Icon = iconMap[topic.icon] || Brain;

  const relatedTopics = topics.filter(
    (t) => t.id !== topic.id && (t.category === topic.category || t.prerequisites.includes(topic.id))
  );

  const timelineStages = createDefaultStages(timelineStatuses);

  return (
    <PageLayout>
      <Breadcrumb items={[
        { label: "Home", href: "/" },
        { label: "Topics", href: "/topics" },
        { label: topic.title, href: `/topics/${slug}` },
      ]} />

      <div className="mb-6">
        <div className="flex items-start gap-5">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 shadow-md">
            <Icon className="h-7 w-7 text-white" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold tracking-tight">{topic.title}</h1>
              <Badge variant="outline" className={cn("text-xs", difficultyColors[topic.difficulty])}>
                {topic.difficulty}
              </Badge>
            </div>
            <p className="text-base text-muted-foreground max-w-2xl">{topic.description}</p>
          </div>
        </div>
      </div>

      <FadeIn>
        <div className="mb-10 p-5 rounded-xl border border-border bg-card">
          <LearningTimeline stages={timelineStages} onStageClick={handleStageClick} />
        </div>
      </FadeIn>

      <div className="space-y-12">
        {/* Overview */}
        <FadeIn>
          <SectionTitle title="Overview" align="left" className="mb-4" />
          <div className="prose prose-sm dark:prose-invert max-w-none space-y-3">
            <p className="text-muted-foreground leading-relaxed">
              {isPCA
                ? "Principal Component Analysis (PCA) is a dimensionality reduction technique that transforms a dataset with possibly correlated features into a set of linearly uncorrelated variables called principal components. These components are ordered so that the first few retain most of the variation present in the original data."
                : `This section provides an overview of ${topic.title}. Detailed content will be added in the next phase of development.`}
            </p>
            {isPCA && (
              <InfoBox variant="tip" className="mt-4">
                <strong>Why PCA matters:</strong> In real-world ML, datasets often have hundreds or thousands of features. PCA helps by reducing this complexity while keeping the most important information. It&apos;s used everywhere — from genetics to finance to image compression.
              </InfoBox>
            )}
          </div>
        </FadeIn>

        {/* Learning Objectives */}
        <FadeIn delay={0.1}>
          <SectionTitle title="Learning Objectives" align="left" className="mb-4" />
          <div className="space-y-3">
            {topic.learningObjectives.map((obj, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 mt-0.5">
                  <ListChecks className="h-3.5 w-3.5 text-primary" />
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{obj}</p>
              </div>
            ))}
            {isPCA && (
              <>
                {["Understand eigenvalue decomposition for PCA", "Apply PCA for dimensionality reduction", "Interpret explained variance ratios", "Visualize high-dimensional data in 2D/3D using PCA"].map((obj, i) => (
                  <div key={`pca-lo-${i}`} className="flex items-start gap-3">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 mt-0.5">
                      <ListChecks className="h-3.5 w-3.5 text-primary" />
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{obj}</p>
                  </div>
                ))}
              </>
            )}
          </div>
        </FadeIn>

        {/* Prerequisites */}
        <FadeIn delay={0.2}>
          <SectionTitle title="Prerequisites" align="left" className="mb-4" />
          {topic.prerequisites.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {topic.prerequisites.map((preq) => {
                const preqTopic = topics.find((t) => t.id === preq);
                return (
                  <Link key={preq} href={`/topics/${preqTopic?.slug || preq}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium hover:border-primary/30 hover:bg-primary/5 transition-colors">
                    <BookOpen className="h-3 w-3" />
                    {preqTopic?.title || preq}<ChevronRight className="h-3 w-3" />
                  </Link>
                );
              })}
              {isPCA && (
                <>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium">
                    <Sigma className="h-3 w-3" />Linear Algebra
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium">
                    <BarChart3 className="h-3 w-3" />Statistics
                  </span>
                </>
              )}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No prerequisites. Start here!</p>
          )}
        </FadeIn>

        {/* Why PCA exists */}
        {isPCA && (
          <FadeIn delay={0.25}>
            <SectionTitle title="Why PCA Exists" subtitle="The curse of dimensionality and why we need PCA" align="left" className="mb-4" />
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-border bg-card p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-rose-500/10 text-rose-500 mb-3">
                    <BarChart3 className="h-5 w-5" />
                  </div>
                  <h4 className="text-sm font-medium mb-1">Curse of Dimensionality</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">As dimensions increase, data becomes sparse. Distances become meaningless. Models need exponentially more data.</p>
                </div>
                <div className="rounded-xl border border-border bg-card p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500 mb-3">
                    <GitBranch className="h-5 w-5" />
                  </div>
                  <h4 className="text-sm font-medium mb-1">Feature Correlation</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">Many features are redundant or highly correlated. PCA removes this redundancy by creating uncorrelated components.</p>
                </div>
                <div className="rounded-xl border border-border bg-card p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-500 mb-3">
                    <Eye className="h-5 w-5" />
                  </div>
                  <h4 className="text-sm font-medium mb-1">Visualization</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">Human vision works in 2D/3D. PCA reduces high-dimensional data so we can see patterns, clusters, and outliers.</p>
                </div>
              </div>
            </div>
          </FadeIn>
        )}

        {/* Visual Intuition - PCA Visualizer */}
        <FadeIn delay={0.3}>
          <Separator />
          <SectionTitle title="Visual Intuition" subtitle="See PCA in action" align="left" className="mb-4 pt-4" />
          {isPCA ? (
            <div className="space-y-6">
              <PCAVisualizer />
              <InfoBox variant="note" title="What to observe">
                The eigenvectors (red and blue arrows) point in the directions of maximum variance. PC1 captures the most spread, PC2 captures the next. Watch how data points project onto these axes when you click Play. The percentages show how much variance each component explains.
              </InfoBox>
            </div>
          ) : (
            <VisualizationPlaceholder title={topic.title} description="Interactive visualization coming soon." />
          )}
        </FadeIn>

        {/* Covariance Animation */}
        {isPCA && (
          <FadeIn delay={0.35}>
            <SectionTitle title="Covariance Matrix" subtitle="Understanding how features vary together" align="left" className="mb-4" />
            <div className="grid gap-6 lg:grid-cols-2">
              <InteractiveCanvas
                title="Data Distribution"
                description="How features co-vary determines PCA directions"
                isPlaying={showCovPlay}
                onPlay={() => setShowCovPlay(true)}
                onPause={() => setShowCovPlay(false)}
                onReset={() => { setShowCovPlay(false); setCovAnimation(0); }}
                onControlChange={(id, val) => id === "rotation" && setCovAnimation(val as number)}
                controls={[{ id: "rotation", label: "Rotate", type: "slider", min: 0, max: 100, step: 1, defaultValue: 0 }]}
              >
                <Canvas width={500} height={350} padding={30}>
                  <Axis width={440} height={290} originX={0} originY={290}
                    x={{ min: 0, max: 100, label: "Feature 1" }}
                    y={{ min: 0, max: 100, label: "Feature 2" }} />
                  {covData.map((p) => (
                    <Point key={p.id} point={{ ...p, color: "#7c3aed", opacity: 0.6, size: 3.5 }} scaleX={1} scaleY={1} animate={false} />
                  ))}
                </Canvas>
              </InteractiveCanvas>

              <div className="space-y-4">
                <InfoBox variant="info">
                  <strong>Covariance</strong> measures how two features vary together. A positive covariance means they increase together; negative means one increases while the other decreases. PCA performs eigendecomposition on this matrix.
                </InfoBox>
                <MathBlock title="Covariance Matrix">
                  <p className="text-muted-foreground italic">
                    cov(X,Y) = (1/(n-1)) Σ(xi - x̄)(yi - ȳ)
                  </p>
                </MathBlock>
                <MathBlock title="PCA Eigendecomposition">
                  <p className="text-muted-foreground italic">
                    Σ = QΛQᵀ where Q = eigenvectors, Λ = eigenvalues
                  </p>
                </MathBlock>
              </div>
            </div>
          </FadeIn>
        )}

        {/* Mathematical Explanation */}
        <FadeIn delay={0.4}>
          <SectionTitle title="Mathematical Explanation" align="left" className="mb-4" />
          <div className="space-y-4">
            {isPCA ? (
              <>
                <InfoBox variant="tip" title="The PCA Algorithm — Step by Step">
                  <ol className="list-decimal list-inside space-y-1.5 mt-2">
                    <li><strong>Standardize</strong> the data (subtract mean, divide by standard deviation)</li>
                    <li>Compute the <strong>covariance matrix</strong> Σ of the standardized data</li>
                    <li>Compute <strong>eigenvectors</strong> and <strong>eigenvalues</strong> of Σ</li>
                    <li>Sort eigenvectors by eigenvalues in <strong>descending order</strong></li>
                    <li>Select the top <strong>k eigenvectors</strong> as principal components</li>
                    <li><strong>Project</strong> the data onto the selected components</li>
                  </ol>
                </InfoBox>
                <MathBlock title="Projection Formula">
                  <p className="text-muted-foreground italic">
                    Z = X · W where Z = projected data, X = standardized data, W = top k eigenvectors
                  </p>
                </MathBlock>
                <MathBlock title="Explained Variance Ratio">
                  <p className="text-muted-foreground italic">
                    variance_ratio = λᵢ / Σ(λⱼ) for j = 1 to d
                  </p>
                  <p className="text-muted-foreground text-xs mt-1">where λ are the eigenvalues and d is the number of dimensions</p>
                </MathBlock>
              </>
            ) : (
              <>
                <InfoBox variant="info" title="Coming Soon">
                  Detailed mathematical explanation with step-by-step derivations, equations, and intuitive explanations will be available here.
                </InfoBox>
                <MathBlock title="Key Equation">
                  <p className="text-muted-foreground italic">Mathematical content coming soon...</p>
                </MathBlock>
              </>
            )}
          </div>
        </FadeIn>

        {/* Worked Example */}
        <FadeIn delay={0.5}>
          <SectionTitle title="Worked Example" subtitle="Walk through a concrete example step by step" align="left" className="mb-4" />
          {isPCA ? (
            <div className="space-y-4">
              <InfoBox variant="tip" title="Example: Reducing 2D to 1D">
                <p className="mb-2">Consider three data points in 2D: (1,2), (2,3), (3,4). These points lie roughly along a diagonal.</p>
                <ol className="list-decimal list-inside space-y-1 text-sm">
                  <li><strong>Standardize:</strong> Mean is (2,3), variance is (1,1) → standardized: (-1,-1), (0,0), (1,1)</li>
                  <li><strong>Covariance matrix:</strong> [[1, 1], [1, 1]] — features are perfectly correlated</li>
                  <li><strong>Eigenvalues:</strong> λ₁ = 2, λ₂ = 0</li>
                  <li><strong>Eigenvectors:</strong> v₁ = [0.707, 0.707]ᵀ (45° direction)</li>
                  <li><strong>Projection:</strong> Project onto v₁ → points become: -1.414, 0, 1.414</li>
                  <li>100% of variance is captured by the first principal component!</li>
                </ol>
              </InfoBox>
            </div>
          ) : (
            <InfoBox variant="tip" title="Coming Soon">
              A detailed worked example with intermediate calculations and explanations will be available here.
            </InfoBox>
          )}
        </FadeIn>

        {/* Common Mistakes */}
        <FadeIn delay={0.6}>
          <SectionTitle title="Common Mistakes" subtitle="Avoid these pitfalls" align="left" className="mb-4" />
          <div className="space-y-3">
            {(isPCA ? [
              "Forgetting to standardize data before PCA (features on different scales distort results)",
              "Assuming PCA components are interpretable (they are linear combinations, not original features)",
              "Retaining too few components and losing important information",
              "Using PCA on categorical data (PCA assumes continuous, normally distributed features)",
              "Thinking PCA is feature selection (it's feature extraction — components are new features)",
            ] : [
              "Confusing correlation with causation",
              "Not normalizing features before training",
              "Overfitting to training data",
              "Ignoring assumptions of the algorithm",
            ]).map((mistake, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-destructive/10 mt-0.5">
                  <AlertTriangle className="h-3.5 w-3.5 text-destructive" />
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{mistake}</p>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Real World Analogy */}
        {isPCA && (
          <FadeIn delay={0.65}>
            <SectionTitle title="Real-World Analogy" subtitle="Understanding PCA through everyday examples" align="left" className="mb-4" />
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-card p-5">
                <div className="flex items-center gap-3 mb-3">
                  <Lightbulb className="h-5 w-5 text-amber-500" />
                  <h4 className="text-sm font-medium">The Shadow Analogy</h4>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Imagine a 3D object. When you shine a light on it from different angles, you get different 2D shadows. PCA finds the best angle to cast the shadow so that the shadow reveals the most information about the object. The direction of the light is the principal component.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-card p-5">
                <div className="flex items-center gap-3 mb-3">
                  <Lightbulb className="h-5 w-5 text-amber-500" />
                  <h4 className="text-sm font-medium">The Pizza Box Analogy</h4>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  If you have a stack of pizza boxes, measuring the height of the stack tells you how many boxes there are (1 dimension captures most info). The length and width of individual boxes are less important. PCA discovers that &quot;height&quot; is the most informative measurement — the first principal component.
                </p>
              </div>
            </div>
          </FadeIn>
        )}

        {/* Knowledge Graph */}
        <FadeIn delay={0.7}>
          <Separator />
          <SectionTitle title="Knowledge Graph" subtitle="See how this concept connects to others" align="left" className="mb-4 pt-4" />
          <KnowledgeGraph activeConceptId={isPCA ? "pca" : undefined} />
        </FadeIn>

        {/* Interactive Flow */}
        <FadeIn delay={0.75}>
          <SectionTitle title="ML Pipeline Flow" subtitle="Understand where this fits in the ML workflow" align="left" className="mb-4" />
          <FlowBuilder />
        </FadeIn>

        {/* Flowchart + Mind Map */}
        <FadeIn delay={0.8}>
          <Separator />
          <div className="grid gap-4 pt-4 sm:grid-cols-2">
            <div>
              <SectionTitle title="Flowchart" subtitle="Algorithm workflow" align="left" className="mb-4" />
              <FlowchartBlock title={topic.title + " Workflow"} height="h-64" />
            </div>
            <div>
              <SectionTitle title="Mind Map" subtitle="Concept connections" align="left" className="mb-4" />
              <MindMapBlock title={topic.title + " Concepts"} height="h-64" />
            </div>
          </div>
        </FadeIn>

        {/* Interactive Playground */}
        <FadeIn delay={0.85}>
          <SectionTitle title="Interactive Playground" subtitle="Experiment with parameters in real time" align="left" className="mb-4" />
          {isPCA ? (
            <div className="space-y-4">
              <InteractiveCanvas
                title="PCA Parameter Explorer"
                description="Adjust the data and see how PCA responds"
                controls={[
                  { id: "spread", label: "Data Spread", type: "slider", min: 0.5, max: 3, step: 0.1, defaultValue: 1.5 },
                  { id: "rotation", label: "Data Rotation", type: "slider", min: 0, max: 360, step: 5, defaultValue: 45 },
                  { id: "outliers", label: "Show Outliers", type: "toggle", defaultValue: false },
                ]}
              >
                <Canvas width={500} height={350} padding={30}>
                  <Axis width={440} height={290} originX={0} originY={290}
                    x={{ min: 0, max: 100 }} y={{ min: 0, max: 100 }} />
                  {covData.map((p) => (
                    <Point key={p.id} point={{ ...p, color: "#7c3aed", opacity: 0.5, size: 3 }} scaleX={1} scaleY={1} animate={false} />
                  ))}
                </Canvas>
              </InteractiveCanvas>
            </div>
          ) : (
            <PlaygroundPlaceholder title={topic.title} />
          )}
        </FadeIn>

        {/* Quizzes */}
        <FadeIn delay={0.9}>
          <SectionTitle title="Practice Quiz" subtitle="Test your understanding" align="left" className="mb-4" />
          <Tabs defaultValue="quiz">
            <TabsList className="mb-4">
              <TabsTrigger value="quiz">Quiz</TabsTrigger>
              <TabsTrigger value="flashcards">Flashcards</TabsTrigger>
            </TabsList>
            <TabsContent value="quiz">
              <div className="space-y-4">
                {(isPCA ? pcaQuizzes : [
                  {
                    id: "q1", question: "What is the primary goal of supervised learning?",
                    options: ["To learn from unlabeled data", "To predict labels from labeled training data", "To reduce dimensionality", "To group similar data"],
                    correctAnswer: 1,
                    explanation: "Supervised learning uses labeled training data to learn from input to output mappings.",
                  },
                ]).map((q, i) => (
                  <QuizCard key={q.id} question={q} index={i} />
                ))}
              </div>
            </TabsContent>
            <TabsContent value="flashcards">
              <InfoBox variant="note">Flashcards coming soon.</InfoBox>
            </TabsContent>
          </Tabs>
        </FadeIn>

        {/* PYQs */}
        <FadeIn delay={0.95}>
          <SectionTitle title="Previous Year Questions" subtitle="Practice with real IITM exam questions" align="left" className="mb-4" />
          <div className="space-y-4">
            {(isPCA ? pcaPYQs : []).length > 0 ? (
              (isPCA ? pcaPYQs : []).map((pyq) => <PYQCard key={pyq.id} pyq={pyq} />)
            ) : (
              <InfoBox variant="note" title="Coming Soon">
                Curated PYQs specific to {topic.title} will be available here with detailed solutions.
              </InfoBox>
            )}
          </div>
        </FadeIn>

        {/* Revision */}
        <FadeIn delay={1.0}>
          <SectionTitle title="Quick Revision" subtitle="Key points to remember" align="left" className="mb-4" />
          <div className="grid gap-3 sm:grid-cols-2">
            {(isPCA ? [
              { title: "Purpose", desc: "Dimensionality reduction that preserves maximum variance" },
              { title: "Key Math", desc: "Eigendecomposition of the covariance matrix" },
              { title: "Output", desc: "Principal components — orthogonal directions of maximum variance" },
              { title: "Variance Explained", desc: "λᵢ / Σ(λ) — tells you how much information each component captures" },
              { title: "Assumptions", desc: "Linearity, large variance = important, features are continuous" },
              { title: "Limitations", desc: "Linear only, sensitive to scaling, components are hard to interpret" },
            ] : [
              { title: "Definition", desc: "Core concept in machine learning" },
              { title: "Key Formula", desc: "Mathematical representation of the idea" },
              { title: "Applications", desc: "Where this is used in practice" },
            ]).map((item, i) => (
              <div key={i} className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
                <RefreshCw className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">{item.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Related Topics */}
        <FadeIn delay={1.05}>
          <SectionTitle title="Related Topics" align="left" className="mb-4" />
          <div className="grid gap-3 sm:grid-cols-2">
            {(isPCA ? topics.filter((t) => ["unsupervised-learning", "kernel-pca", "k-means-clustering", "representation-learning"].includes(t.id)) : relatedTopics).length > 0 ? (
              (isPCA ? topics.filter((t) => ["unsupervised-learning", "kernel-pca", "k-means-clustering", "representation-learning"].includes(t.id)) : relatedTopics).slice(0, 4).map((related) => {
                const RelIcon = iconMap[related.icon] || Brain;
                return (
                  <Link key={related.id} href={`/topics/${related.slug}`}
                    className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 hover:border-primary/20 hover:shadow-sm transition-all">
                    <RelIcon className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">{related.title}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{related.description}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0 mt-1 ml-auto" />
                  </Link>
                );
              })
            ) : (
              <p className="text-sm text-muted-foreground col-span-2">No related topics yet.</p>
            )}
          </div>
        </FadeIn>
      </div>
    </PageLayout>
  );
}
