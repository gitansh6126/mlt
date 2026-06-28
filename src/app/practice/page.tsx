"use client";

import { PageLayout } from "@/components/layout/PageLayout";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { SectionTitle } from "@/components/sections/SectionTitle";
import { QuizCard } from "@/components/cards/QuizCard";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { FadeIn } from "@/components/animations/FadeIn";
import { InfoBox } from "@/components/sections/InfoBox";
import type { QuizQuestion } from "@/types";

const sampleQuestions: QuizQuestion[] = [
  {
    id: "q1",
    question: "What is the primary goal of supervised learning?",
    options: [
      "To learn patterns from unlabeled data",
      "To predict labels or values from labeled training data",
      "To reduce the dimensionality of the dataset",
      "To group similar data points together",
    ],
    correctAnswer: 1,
    explanation:
      "Supervised learning uses labeled training data to learn a mapping from inputs to outputs, enabling predictions on new, unseen data.",
  },
  {
    id: "q2",
    question: "Which of the following is an example of a regression problem?",
    options: [
      "Classifying emails as spam or not spam",
      "Predicting the price of a house based on its features",
      "Identifying handwritten digits",
      "Clustering customers into segments",
    ],
    correctAnswer: 1,
    explanation:
      "Regression problems involve predicting a continuous value. House price prediction is a classic regression task.",
  },
  {
    id: "q3",
    question: "What does the 'kernel trick' allow SVM to do?",
    options: [
      "Train faster on large datasets",
      "Handle non-linearly separable data without explicit feature mapping",
      "Reduce the number of support vectors needed",
      "Automatically tune hyperparameters",
    ],
    correctAnswer: 1,
    explanation:
      "The kernel trick enables SVMs to operate in a high-dimensional feature space without explicitly computing the transformation, making non-linear classification possible.",
  },
  {
    id: "q4",
    question: "What is the main advantage of Random Forest over a single Decision Tree?",
    options: [
      "Faster training time",
      "Easier interpretability",
      "Reduced overfitting through ensemble averaging",
      "Requires less memory",
    ],
    correctAnswer: 2,
    explanation:
      "Random Forest combines multiple decision trees trained on different subsets of data, averaging their predictions to reduce overfitting and improve generalization.",
  },
];

export default function PracticePage() {
  return (
    <PageLayout>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Practice", href: "/practice" }]} />
      <SectionTitle
        title="Practice Questions"
        subtitle="Test your understanding with curated quizzes."
        align="left"
        className="mb-6"
      />

      <Tabs defaultValue="quiz">
        <TabsList className="mb-6">
          <TabsTrigger value="quiz">Quizzes</TabsTrigger>
          <TabsTrigger value="flashcards">Flashcards</TabsTrigger>
          <TabsTrigger value="mock">Mock Tests</TabsTrigger>
        </TabsList>

        <TabsContent value="quiz">
          <FadeIn>
            <InfoBox variant="info" className="mb-6">
              Select an answer to each question to check your understanding. Explanations are provided after each attempt.
            </InfoBox>
            <div className="space-y-6">
              {sampleQuestions.map((q, i) => (
                <QuizCard key={q.id} question={q} index={i} />
              ))}
            </div>
          </FadeIn>
        </TabsContent>

        <TabsContent value="flashcards">
          <FadeIn>
            <InfoBox variant="tip">
              Flashcard mode coming soon. This will help you review key concepts through spaced repetition.
            </InfoBox>
          </FadeIn>
        </TabsContent>

        <TabsContent value="mock">
          <FadeIn>
            <InfoBox variant="note">
              Full-length mock tests with timed conditions and detailed analytics are in development.
            </InfoBox>
          </FadeIn>
        </TabsContent>
      </Tabs>
    </PageLayout>
  );
}
