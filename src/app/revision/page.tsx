"use client";

import { PageLayout } from "@/components/layout/PageLayout";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { SectionTitle } from "@/components/sections/SectionTitle";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/animations/FadeIn";
import { InfoBox } from "@/components/sections/InfoBox";
import { Button } from "@/components/ui/button";
import {
  RefreshCw,
  Brain,
  FileText,
  ListChecks,
  Sparkles,
  ArrowRight,
  Clock,
} from "lucide-react";
import { topics } from "@/data/topics";
import { cn } from "@/lib/utils";

export default function RevisionPage() {
  return (
    <PageLayout>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Revision", href: "/revision" }]} />
      <SectionTitle
        title="Smart Revision"
        subtitle="Review key concepts with personalized summaries and spaced repetition."
        align="left"
        className="mb-6"
      />

      <div className="grid gap-6 lg:grid-cols-3 mb-10">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary" />
              Due for Review
            </CardTitle>
          </CardHeader>
          <CardContent>
            <InfoBox variant="tip">
              Start learning topics to get personalized revision recommendations. Topics you have
              completed will appear here when they are due for review.
            </InfoBox>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              Quick Stats
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Topics mastered</span>
              <span className="text-sm font-medium">0 / {topics.length}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Due for review</span>
              <span className="text-sm font-medium">0</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Revision streak</span>
              <span className="text-sm font-medium">0 days</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <SectionTitle
        title="Revision Notes"
        subtitle="Quick summaries of each topic for rapid review."
        align="left"
        className="mb-6"
      />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {topics.slice(0, 6).map((topic, i) => (
          <FadeIn key={topic.id} delay={i * 0.05}>
            <Card className="group cursor-pointer hover:shadow-md transition-all">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="text-[10px]">
                    {topic.category}
                  </Badge>
                </div>
                <CardTitle className="text-sm mt-2">{topic.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
                  {topic.description}
                </p>
                <div className="flex flex-wrap gap-1">
                  {topic.learningObjectives.slice(0, 2).map((obj, j) => (
                    <span
                      key={j}
                      className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-0.5 text-[10px] text-muted-foreground"
                    >
                      <ListChecks className="h-2.5 w-2.5" />
                      {obj.length > 30 ? obj.slice(0, 30) + "..." : obj}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </FadeIn>
        ))}
      </div>
    </PageLayout>
  );
}
