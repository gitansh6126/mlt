"use client";

import { PageLayout } from "@/components/layout/PageLayout";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { SectionTitle } from "@/components/sections/SectionTitle";
import { FlowchartCanvas } from "@/components/flowchart/FlowchartCanvas";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { FadeIn } from "@/components/animations/FadeIn";

export default function FlowchartsPage() {
  return (
    <PageLayout>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Flowcharts", href: "/flowcharts" }]} />
      <SectionTitle
        title="Algorithm Flowcharts"
        subtitle="Step through machine learning algorithms visually with interactive flow diagrams."
        align="left"
        className="mb-6"
      />

      <Tabs defaultValue="ml-workflow">
        <TabsList className="mb-6">
          <TabsTrigger value="ml-workflow">ML Workflow</TabsTrigger>
          <TabsTrigger value="gradient-descent">Gradient Descent</TabsTrigger>
          <TabsTrigger value="kmeans">K-Means</TabsTrigger>
          <TabsTrigger value="pca">PCA</TabsTrigger>
        </TabsList>

        <TabsContent value="ml-workflow">
          <FadeIn>
            <div className="mb-4">
              <p className="text-sm text-muted-foreground">
                The standard machine learning workflow from data loading to model deployment.
              </p>
            </div>
            <FlowchartCanvas height="h-[500px]" />
          </FadeIn>
        </TabsContent>

        <TabsContent value="gradient-descent">
          <FadeIn>
            <FlowchartCanvas height="h-[500px]" />
          </FadeIn>
        </TabsContent>

        <TabsContent value="kmeans">
          <FadeIn>
            <FlowchartCanvas height="h-[500px]" />
          </FadeIn>
        </TabsContent>

        <TabsContent value="pca">
          <FadeIn>
            <FlowchartCanvas height="h-[500px]" />
          </FadeIn>
        </TabsContent>
      </Tabs>
    </PageLayout>
  );
}
