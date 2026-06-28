"use client";

import { cn } from "@/lib/utils";

interface PageLayoutProps {
  children: React.ReactNode;
  className?: string;
  wide?: boolean;
}

export function PageLayout({ children, className, wide = false }: PageLayoutProps) {
  return (
    <div
      className={cn(
        "flex-1 px-6 py-8 lg:px-8 lg:py-10",
        wide ? "max-w-full" : "mx-auto max-w-5xl",
        className
      )}
    >
      {children}
    </div>
  );
}
