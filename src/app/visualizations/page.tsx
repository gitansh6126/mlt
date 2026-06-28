"use client";

import { PageLayout } from "@/components/layout/PageLayout";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { SectionTitle } from "@/components/sections/SectionTitle";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/animations/FadeIn";
import { cn } from "@/lib/utils";
import {
  TrendingDown,
  Map as PcaIcon,
  Orbit,
  SeparatorHorizontal,
  Network,
  TreePine,
  GitFork,
  CircleDot,
  Eye,
  type LucideIcon,
} from "lucide-react";

const vizItems = [
  { id: "gd", title: "Gradient Descent", icon: TrendingDown, color: "from-violet-500 to-purple-600", description: "Watch the optimization path as gradient descent converges." },
  { id: "pca", title: "PCA", icon: PcaIcon, color: "from-blue-500 to-cyan-600", description: "See how principal components capture variance in data." },
  { id: "kmeans", title: "K-Means", icon: Orbit, color: "from-emerald-500 to-teal-600", description: "Observe centroid updates during clustering iterations." },
  { id: "svm", title: "SVM", icon: SeparatorHorizontal, color: "from-rose-500 to-pink-600", description: "Visualize decision boundaries and support vectors." },
  { id: "nn", title: "Neural Network", icon: Network, color: "from-amber-500 to-orange-600", description: "See activations flow through network layers." },
  { id: "dt", title: "Decision Tree", icon: TreePine, color: "from-indigo-500 to-blue-600", description: "Watch recursive splitting build a decision tree." },
  { id: "rf", title: "Random Forest", icon: GitFork, color: "from-purple-500 to-pink-600", description: "Observe ensemble predictions from multiple trees." },
  { id: "kpca", title: "Kernel PCA", icon: CircleDot, color: "from-cyan-500 to-blue-600", description: "See how kernels map data to higher dimensions." },
];

export default function VisualizationsPage() {
  return (
    <PageLayout>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Visualizations", href: "/visualizations" }]} />
      <SectionTitle
        title="Interactive Visualizations"
        subtitle="See machine learning algorithms come to life. Click any card to explore."
        align="left"
        className="mb-8"
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {vizItems.map((item, i) => {
          const Icon: LucideIcon = item.icon;
          return (
            <FadeIn key={item.id} delay={i * 0.05}>
              <Card className="group cursor-pointer hover:shadow-lg transition-all duration-300 overflow-hidden">
                <div className={cn("h-2 bg-gradient-to-r", item.color)} />
                <CardHeader className="pb-2">
                  <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br shadow-sm", item.color)}>
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <CardTitle className="text-sm mt-2">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.description}</p>
                  <div className="flex items-center gap-1.5 mt-3 text-xs text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    <Eye className="h-3 w-3" />
                    <span>Open visualization</span>
                  </div>
                </CardContent>
              </Card>
            </FadeIn>
          );
        })}
      </div>
    </PageLayout>
  );
}
