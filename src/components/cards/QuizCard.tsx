"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle, HelpCircle } from "lucide-react";
import type { QuizQuestion } from "@/types";

interface QuizCardProps {
  question: QuizQuestion;
  index?: number;
}

export function QuizCard({ question, index = 0 }: QuizCardProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const handleSelect = (optionIndex: number) => {
    if (showResult) return;
    setSelected(optionIndex);
    setShowResult(true);
  };

  const isCorrect = selected === question.correctAnswer;

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <Badge variant="secondary" className="text-xs">
            Question {index + 1}
          </Badge>
          {showResult && (
            <Badge variant={isCorrect ? "success" : "destructive"} className="text-xs">
              {isCorrect ? "Correct" : "Incorrect"}
            </Badge>
          )}
        </div>
        <CardTitle className="text-sm font-medium mt-2 leading-relaxed">
          {question.question}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {question.options.map((option, optIndex) => {
          const isSelected = selected === optIndex;
          const showCorrect = showResult && optIndex === question.correctAnswer;
          const showWrong = showResult && isSelected && !isCorrect;

          return (
            <button
              key={optIndex}
              onClick={() => handleSelect(optIndex)}
              disabled={showResult}
              className={cn(
                "w-full text-left flex items-start gap-3 rounded-xl border p-4 transition-all duration-200 text-sm",
                "hover:border-primary/30 hover:bg-accent/50",
                isSelected && !showResult && "border-primary bg-primary/5",
                showCorrect && "border-emerald-500 bg-emerald-500/5",
                showWrong && "border-destructive bg-destructive/5",
                showResult && "cursor-default"
              )}
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-muted-foreground/30 text-xs font-medium mt-0.5">
                {String.fromCharCode(65 + optIndex)}
              </span>
              <span className="flex-1">{option}</span>
              {showCorrect && <CheckCircle2 className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />}
              {showWrong && <XCircle className="h-4 w-4 text-destructive mt-0.5 shrink-0" />}
            </button>
          );
        })}
        {showResult && (
          <div className={cn("mt-3 rounded-xl p-4 text-sm", isCorrect ? "bg-emerald-500/5" : "bg-amber-500/5")}>
            <div className="flex items-start gap-2">
              <HelpCircle className={cn("h-4 w-4 mt-0.5 shrink-0", isCorrect ? "text-emerald-500" : "text-amber-500")} />
              <p className="text-muted-foreground leading-relaxed">{question.explanation}</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
