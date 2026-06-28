"use client";

import { PageLayout } from "@/components/layout/PageLayout";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { SectionTitle } from "@/components/sections/SectionTitle";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FadeIn } from "@/components/animations/FadeIn";
import { GraduationCap, BookOpen, Eye, Brain, Heart, Sparkles } from "lucide-react";

export default function AboutPage() {
  return (
    <PageLayout>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "About", href: "/about" }]} />
      <SectionTitle
        title="About MLT Learning OS"
        subtitle="Built for IIT Madras BS students, by learners who understand the journey."
        align="left"
        className="mb-8"
      />

      <div className="grid gap-6 lg:grid-cols-2 mb-10">
        <FadeIn>
          <Card>
            <CardHeader>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 mb-3">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <CardTitle>Our Mission</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed">
                To make Machine Learning Techniques accessible, visual, and deeply understandable
                for every IIT Madras BS student. We believe learning should be active, not passive.
              </p>
            </CardContent>
          </Card>
        </FadeIn>

        <FadeIn delay={0.1}>
          <Card>
            <CardHeader>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 mb-3">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <CardTitle>Learning Philosophy</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Understand &rarr; Visualize &rarr; Interact &rarr; Practice &rarr; Master.
                Every concept is explored through multiple lenses: visual, mathematical, and practical.
              </p>
            </CardContent>
          </Card>
        </FadeIn>
      </div>

      <SectionTitle
        title="Key Features"
        align="left"
        className="mb-6"
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mb-10">
        {[
          { icon: BookOpen, title: "Structured Roadmap", desc: "Follow a carefully designed curriculum from fundamentals to advanced topics." },
          { icon: Eye, title: "Live Visualizations", desc: "Watch algorithms execute step by step with interactive controls." },
          { icon: Brain, title: "Mind Maps", desc: "Build mental models by connecting related concepts visually." },
          { icon: Heart, title: "Practice Questions", desc: "Test your understanding with curated quizzes and PYQs." },
          { icon: GraduationCap, title: "Exam Focused", desc: "Aligned with IIT Madras BS syllabus and exam patterns." },
          { icon: Sparkles, title: "Smart Revision", desc: "Review effectively with spaced repetition and summaries." },
        ].map((item, i) => (
          <FadeIn key={i} delay={i * 0.05}>
            <Card className="h-full">
              <CardHeader className="pb-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 mb-2">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-sm">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
              </CardContent>
            </Card>
          </FadeIn>
        ))}
      </div>
    </PageLayout>
  );
}
