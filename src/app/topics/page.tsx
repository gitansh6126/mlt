"use client";

import { useState } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { SectionTitle } from "@/components/sections/SectionTitle";
import { TopicCard } from "@/components/cards/TopicCard";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { topics } from "@/data/topics";

const categories = [
  { id: "all", label: "All Topics" },
  { id: "foundations", label: "Foundations" },
  { id: "supervised", label: "Supervised" },
  { id: "unsupervised", label: "Unsupervised" },
  { id: "deep-learning", label: "Deep Learning" },
];

export default function TopicsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const filtered = topics.filter((topic) => {
    const matchesSearch =
      topic.title.toLowerCase().includes(search.toLowerCase()) ||
      topic.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "all" || topic.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <PageLayout>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Topics", href: "/topics" }]} />
      <SectionTitle
        title="All Topics"
        subtitle="Browse the complete Machine Learning Techniques curriculum."
        align="left"
        className="mb-6"
      />

      <div className="relative mb-6 max-w-md">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search topics..."
          className="pl-10"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <Tabs value={category} onValueChange={setCategory} className="mb-8">
        <TabsList>
          {categories.map((cat) => (
            <TabsTrigger key={cat.id} value={cat.id}>
              {cat.label}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsContent value={category} className="mt-6">
          <div className="grid gap-3 sm:grid-cols-2">
            {filtered.map((topic, i) => (
              <TopicCard key={topic.id} topic={topic} index={i} />
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="text-center text-muted-foreground py-12">
              No topics found matching your search.
            </p>
          )}
        </TabsContent>
      </Tabs>
    </PageLayout>
  );
}
