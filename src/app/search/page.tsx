"use client";

import { useState } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { SectionTitle } from "@/components/sections/SectionTitle";
import { Input } from "@/components/ui/input";
import { Search, BookOpen } from "lucide-react";
import { topics } from "@/data/topics";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const difficultyColors = {
  beginner: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  intermediate: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  advanced: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
};

export default function SearchPage() {
  const [query, setQuery] = useState("");

  const results = query.trim()
    ? topics.filter(
        (t) =>
          t.title.toLowerCase().includes(query.toLowerCase()) ||
          t.description.toLowerCase().includes(query.toLowerCase()) ||
          t.category.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <PageLayout>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Search", href: "/search" }]} />
      <SectionTitle
        title="Search"
        subtitle="Find any topic, concept, or resource."
        align="left"
        className="mb-6"
      />

      <div className="relative mx-auto max-w-2xl mb-10">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          placeholder="Search for topics, concepts, algorithms..."
          className="pl-12 h-14 text-base rounded-2xl"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoFocus
        />
      </div>

      {query.trim() && (
        <div className="mx-auto max-w-2xl">
          <p className="text-sm text-muted-foreground mb-4">
            {results.length} result{results.length !== 1 ? "s" : ""} for &quot;{query}&quot;
          </p>
          {results.length > 0 ? (
            <div className="space-y-2">
              {results.map((topic) => (
                <Link
                  key={topic.id}
                  href={`/topics/${topic.slug}`}
                  className="flex items-start gap-4 rounded-xl border border-border bg-card p-4 hover:border-primary/20 hover:shadow-sm transition-all"
                >
                  <BookOpen className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium">{topic.title}</p>
                      <Badge variant="outline" className={cn("text-[10px]", difficultyColors[topic.difficulty])}>
                        {topic.difficulty}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">{topic.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No results found.</p>
              <p className="text-xs text-muted-foreground mt-1">Try different keywords.</p>
            </div>
          )}
        </div>
      )}
    </PageLayout>
  );
}
