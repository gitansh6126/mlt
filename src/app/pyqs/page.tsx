"use client";

import { PageLayout } from "@/components/layout/PageLayout";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { SectionTitle } from "@/components/sections/SectionTitle";
import { PYQCard } from "@/components/cards/PYQCard";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { FadeIn } from "@/components/animations/FadeIn";
import { InfoBox } from "@/components/sections/InfoBox";
import { Search } from "lucide-react";
import type { PYQ } from "@/types";

const samplePYQs: PYQ[] = [
  {
    id: "pyq1",
    year: 2024,
    exam: "Mid Semester",
    question: "Explain the bias-variance tradeoff in machine learning. How does it relate to overfitting and underfitting?",
    solution: "The bias-variance tradeoff describes the tension between a model's ability to fit the training data (low bias) and its sensitivity to small fluctuations in the training set (high variance). High bias leads to underfitting (model too simple), while high variance leads to overfitting (model too complex). The goal is to find the sweet spot that minimizes total error.",
    topic: "ml-introduction",
    difficulty: "intermediate",
  },
  {
    id: "pyq2",
    year: 2024,
    exam: "End Semester",
    question: "Derive the normal equation for linear regression. What are its advantages and disadvantages compared to gradient descent?",
    solution: "The normal equation is θ = (X^T X)^(-1) X^T y. Advantages: No need to choose learning rate, no iteration, directly computes optimal parameters. Disadvantages: O(n^3) complexity for matrix inversion, becomes impractical for large feature sets (>10,000). Gradient descent is preferred for large datasets.",
    topic: "linear-regression",
    difficulty: "advanced",
  },
  {
    id: "pyq3",
    year: 2023,
    exam: "Mid Semester",
    question: "What is the kernel trick in SVM? Explain with an example of a non-linearly separable dataset.",
    solution: "The kernel trick allows SVM to implicitly map input features into a higher-dimensional space without computing the transformation explicitly. For example, data that is not linearly separable in 2D (like concentric circles) can be separated by a polynomial or RBF kernel that maps it to a higher dimension where a hyperplane can separate the classes.",
    topic: "svm",
    difficulty: "intermediate",
  },
  {
    id: "pyq4",
    year: 2023,
    exam: "End Semester",
    question: "Compare and contrast K-Means clustering with Hierarchical clustering. When would you prefer one over the other?",
    solution: "K-Means is faster (O(n)) but requires specifying K beforehand and assumes spherical clusters. Hierarchical clustering doesn't need K but is slower (O(n^3)) and produces a dendrogram. K-Means is preferred for large datasets with roughly spherical clusters. Hierarchical is better for small datasets where you want to explore cluster hierarchies.",
    topic: "kmeans",
    difficulty: "intermediate",
  },
];

export default function PYQsPage() {
  return (
    <PageLayout>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "PYQs", href: "/pyqs" }]} />
      <SectionTitle
        title="Previous Year Questions"
        subtitle="Practice with real exam questions from IIT Madras BS assessments."
        align="left"
        className="mb-6"
      />

      <div className="relative mb-6 max-w-md">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search PYQs by topic..." className="pl-10" />
      </div>

      <Tabs defaultValue="all">
        <TabsList className="mb-6">
          <TabsTrigger value="all">All Years</TabsTrigger>
          <TabsTrigger value="2024">2024</TabsTrigger>
          <TabsTrigger value="2023">2023</TabsTrigger>
          <TabsTrigger value="2022">2022</TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <FadeIn>
            <div className="space-y-4">
              {samplePYQs.length > 0 ? (
                samplePYQs.map((pyq) => <PYQCard key={pyq.id} pyq={pyq} />)
              ) : (
                <InfoBox variant="note">
                  PYQs will be added as they become available. Check back later.
                </InfoBox>
              )}
            </div>
          </FadeIn>
        </TabsContent>

        <TabsContent value="2024">
          <FadeIn>
            <div className="space-y-4">
              {samplePYQs
                .filter((pyq) => pyq.year === 2024)
                .map((pyq) => <PYQCard key={pyq.id} pyq={pyq} />)}
            </div>
          </FadeIn>
        </TabsContent>

        <TabsContent value="2023">
          <FadeIn>
            <div className="space-y-4">
              {samplePYQs
                .filter((pyq) => pyq.year === 2023)
                .map((pyq) => <PYQCard key={pyq.id} pyq={pyq} />)}
            </div>
          </FadeIn>
        </TabsContent>

        <TabsContent value="2022">
          <FadeIn>
            <InfoBox variant="info">
              PYQs from 2022 will be added soon.
            </InfoBox>
          </FadeIn>
        </TabsContent>
      </Tabs>
    </PageLayout>
  );
}
