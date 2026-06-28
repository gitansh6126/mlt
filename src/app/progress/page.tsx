"use client";

import { PageLayout } from "@/components/layout/PageLayout";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { SectionTitle } from "@/components/sections/SectionTitle";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/animations/FadeIn";
import { InfoBox } from "@/components/sections/InfoBox";
import { topics } from "@/data/topics";
import { cn } from "@/lib/utils";
import {
  BookOpen,
  TrendingUp,
  Flame,
  Brain,
  Target,
  BarChart3,
  Clock,
  CheckCircle2,
} from "lucide-react";

export default function ProgressPage() {
  const completedCount = topics.filter((t) => t.status === "completed").length;
  const inProgressCount = topics.filter((t) => t.status === "in-progress").length;
  const totalCount = topics.length;
  const overallProgress = Math.round((completedCount / totalCount) * 100);

  const categories = [
    { id: "foundations", label: "Foundations", count: topics.filter((t) => t.category === "foundations").length },
    { id: "supervised", label: "Supervised", count: topics.filter((t) => t.category === "supervised").length },
    { id: "unsupervised", label: "Unsupervised", count: topics.filter((t) => t.category === "unsupervised").length },
    { id: "deep-learning", label: "Deep Learning", count: topics.filter((t) => t.category === "deep-learning").length },
  ];

  return (
    <PageLayout>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Progress", href: "/progress" }]} />
      <SectionTitle
        title="Learning Analytics"
        subtitle="Track your progress and identify areas for improvement."
        align="left"
        className="mb-6"
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center gap-3 pb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <BookOpen className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-sm font-medium">Topics</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{completedCount}/{totalCount}</p>
            <Progress value={overallProgress} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center gap-3 pb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10">
              <Flame className="h-5 w-5 text-amber-500" />
            </div>
            <div>
              <CardTitle className="text-sm font-medium">Streak</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">0 days</p>
            <p className="text-xs text-muted-foreground mt-1">Keep learning daily!</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center gap-3 pb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10">
              <TrendingUp className="h-5 w-5 text-emerald-500" />
            </div>
            <div>
              <CardTitle className="text-sm font-medium">In Progress</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{inProgressCount}</p>
            <p className="text-xs text-muted-foreground mt-1">Active learning</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center gap-3 pb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-500/10">
              <Clock className="h-5 w-5 text-violet-500" />
            </div>
            <div>
              <CardTitle className="text-sm font-medium">Time Spent</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">0h</p>
            <p className="text-xs text-muted-foreground mt-1">Tracking coming soon</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2 mb-8">
        <FadeIn>
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-primary" />
                Progress by Category
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {categories.map((cat) => (
                <div key={cat.id}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-medium">{cat.label}</span>
                    <span className="text-xs text-muted-foreground">0/{cat.count}</span>
                  </div>
                  <Progress value={0} className="h-2" />
                </div>
              ))}
            </CardContent>
          </Card>
        </FadeIn>

        <FadeIn delay={0.1}>
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Brain className="h-4 w-4 text-primary" />
                Weak Areas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <InfoBox variant="note">
                Complete more topics to get personalized weak area analysis. The system will identify
                topics where you need more practice based on quiz performance and time spent.
              </InfoBox>
            </CardContent>
          </Card>
        </FadeIn>
      </div>

      <FadeIn delay={0.2}>
        <SectionTitle
          title="Topic Status"
          subtitle="Overview of all topics and your progress."
          align="left"
          className="mb-4"
        />
        <div className="space-y-2">
          {topics.map((topic) => (
            <div
              key={topic.id}
              className={cn(
                "flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3"
              )}
            >
              <CheckCircle2
                className={cn(
                  "h-4 w-4 shrink-0",
                  topic.status === "completed"
                    ? "text-emerald-500"
                    : topic.status === "in-progress"
                    ? "text-amber-500"
                    : "text-muted-foreground/30"
                )}
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{topic.title}</p>
              </div>
              <Badge
                variant="outline"
                className={cn(
                  "text-[10px] shrink-0",
                  topic.status === "completed" && "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
                  topic.status === "in-progress" && "bg-amber-500/10 text-amber-600 dark:text-amber-400",
                  topic.status === "not-started" && "text-muted-foreground"
                )}
              >
                {topic.status.replace("-", " ")}
              </Badge>
            </div>
          ))}
        </div>
      </FadeIn>
    </PageLayout>
  );
}
