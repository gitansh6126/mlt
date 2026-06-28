"use client";

import { useState, useCallback } from "react";
import type { Progress } from "@/types";

const defaultProgress: Progress = {
  completedTopics: 0,
  totalTopics: 14,
  streak: 0,
  lastActive: new Date().toISOString(),
};

export function useProgress() {
  const [progress, setProgress] = useState<Progress>(defaultProgress);

  const updateProgress = useCallback((updates: Partial<Progress>) => {
    setProgress((prev) => ({ ...prev, ...updates }));
  }, []);

  return { progress, updateProgress };
}
