import { HeroSection } from "@/components/sections/HeroSection";
import { SectionTitle } from "@/components/sections/SectionTitle";
import { FeatureCard } from "@/components/cards/FeatureCard";
import { TopicCard } from "@/components/cards/TopicCard";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { features } from "@/data/features";
import { topics } from "@/data/topics";
import { Map, BookOpen, Brain, TrendingUp, BarChart3, Flame } from "lucide-react";

export default function Home() {
  const popularTopics = topics.filter((t) => ["ml-introduction", "linear-regression", "neural-networks", "random-forest", "pca", "kmeans"].includes(t.id));

  return (
    <div>
      <HeroSection />

      <section className="py-16 px-6">
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            title="Everything you need to master ML"
            subtitle="Explore concepts through multiple lenses — visual, mathematical, and practical."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, i) => (
              <FeatureCard key={feature.id} feature={feature} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-muted/30">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-end justify-between mb-8">
            <SectionTitle
              title="Popular Topics"
              subtitle="Start with the fundamentals and progress to advanced concepts."
              align="left"
              className="mb-0"
            />
            <a
              href="/topics"
              className="hidden sm:flex text-sm text-muted-foreground hover:text-foreground transition-colors items-center gap-1"
            >
              View all <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {popularTopics.map((topic, i) => (
              <TopicCard key={topic.id} topic={topic} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            title="Your Learning Journey"
            subtitle="Track your progress and build consistency."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
                <p className="text-2xl font-bold">0/14</p>
                <Progress value={0} className="mt-2" />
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
                <p className="text-xs text-muted-foreground mt-1">Start learning today!</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center gap-3 pb-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10">
                  <TrendingUp className="h-5 w-5 text-emerald-500" />
                </div>
                <div>
                  <CardTitle className="text-sm font-medium">Practice</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">0</p>
                <p className="text-xs text-muted-foreground mt-1">Questions solved</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center gap-3 pb-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-500/10">
                  <BarChart3 className="h-5 w-5 text-violet-500" />
                </div>
                <div>
                  <CardTitle className="text-sm font-medium">Weak Areas</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">--</p>
                <p className="text-xs text-muted-foreground mt-1">Data coming soon</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
