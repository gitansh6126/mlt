"use client";

import { PageLayout } from "@/components/layout/PageLayout";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { SectionTitle } from "@/components/sections/SectionTitle";
import { MindMapCanvas } from "@/components/mindmap/MindMapCanvas";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { FadeIn } from "@/components/animations/FadeIn";

export default function MindMapsPage() {
  return (
    <PageLayout>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Mind Maps", href: "/mindmaps" }]} />
      <SectionTitle
        title="Mind Maps"
        subtitle="Visualize the connections between machine learning concepts."
        align="left"
        className="mb-6"
      />

      <Tabs defaultValue="ml-basics">
        <TabsList className="mb-6">
          <TabsTrigger value="ml-basics">ML Basics</TabsTrigger>
          <TabsTrigger value="supervised">Supervised</TabsTrigger>
          <TabsTrigger value="unsupervised">Unsupervised</TabsTrigger>
          <TabsTrigger value="deep-learning">Deep Learning</TabsTrigger>
        </TabsList>

        <TabsContent value="ml-basics">
          <FadeIn>
            <div className="mb-4">
              <p className="text-sm text-muted-foreground">
                Explore the fundamental branches of machine learning and how they relate to each other.
              </p>
            </div>
            <MindMapCanvas height="h-[500px]" />
          </FadeIn>
        </TabsContent>

        <TabsContent value="supervised">
          <FadeIn>
            <MindMapCanvas height="h-[500px]" />
          </FadeIn>
        </TabsContent>

        <TabsContent value="unsupervised">
          <FadeIn>
            <MindMapCanvas height="h-[500px]" />
          </FadeIn>
        </TabsContent>

        <TabsContent value="deep-learning">
          <FadeIn>
            <MindMapCanvas height="h-[500px]" />
          </FadeIn>
        </TabsContent>
      </Tabs>
    </PageLayout>
  );
}
