"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { QuizQuestion } from "@/components/QuizQuestion";
import { ChevronLeft, ChevronRight, Zap, Home } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { QuizQuestion as QuizQuestionType } from "@/lib/ai";

const FALLBACK_QUESTIONS: QuizQuestionType[] = [
  {
    question: "What is the primary purpose of the 'useEffect' hook in React?",
    options: [
      "A. To manage local state in a functional component",
      "B. To perform side effects in functional components",
      "C. To improve the performance of expensive calculations",
      "D. To handle form submissions automatically",
    ],
    correctIndex: 1,
    explanation: "useEffect is used to perform side effects like data fetching, subscriptions, or DOM mutations.",
  },
];

export default function QuizPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const rawData = searchParams.get("data");
  const questions: QuizQuestionType[] = rawData
    ? (() => {
        try {
          return JSON.parse(decodeURIComponent(rawData));
        } catch {
          return FALLBACK_QUESTIONS;
        }
      })()
    : FALLBACK_QUESTIONS;

  const total = questions.length;
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<number, number>>({});
  const [showExplanation, setShowExplanation] = useState(false);

  const progress = ((currentStep + 1) / total) * 100;
  const current = questions[currentStep];
  const selected = selectedOptions[currentStep];

  const handleNext = () => {
    setShowExplanation(false);
    if (currentStep < total - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      const score = Object.entries(selectedOptions).filter(
        ([idx, ans]) => questions[Number(idx)].correctIndex === ans
      ).length;
      const reviewData = encodeURIComponent(
        JSON.stringify({ questions, selectedOptions, score, total })
      );
      router.push(`/results?data=${reviewData}`);
    }
  };

  const handleSelect = (index: number) => {
    setSelectedOptions({ ...selectedOptions, [currentStep]: index });
    setShowExplanation(true);
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8 flex flex-col items-center">
      <div className="w-full max-w-4xl space-y-8">
        {/* Top Header */}
        <div className="flex items-center justify-between gap-6">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full">
              <Home className="w-5 h-5" />
            </Button>
          </Link>
          <div className="flex-1 max-w-xl">
            <div className="flex justify-between text-xs font-semibold mb-2 uppercase tracking-wider text-muted-foreground">
              <span>Question {currentStep + 1} of {total}</span>
              <span>{Math.round(progress)}% Complete</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
          <Link href="/flashcard">
            <Button variant="outline" className="gap-2 rounded-full border-2">
              <Zap className="w-4 h-4 text-yellow-500" />
              <span className="hidden sm:inline">Switch Flash</span>
            </Button>
          </Link>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col justify-center min-h-[60vh] py-8 gap-6">
          <QuizQuestion
            question={current.question}
            options={current.options}
            selectedOption={selected}
            correctIndex={current.correctIndex}
            onSelect={handleSelect}
          />

          {showExplanation && selected !== undefined && (
            <div
              className={`p-4 rounded-2xl text-sm border-2 animate-in fade-in slide-in-from-bottom-2 ${
                selected === current.correctIndex
                  ? "bg-green-50 border-green-200 text-green-800 dark:bg-green-900/20 dark:border-green-700 dark:text-green-300"
                  : "bg-destructive/5 border-destructive/20 text-destructive"
              }`}
            >
              <span className="font-bold">
                {selected === current.correctIndex ? "✓ Correct! " : "✗ Incorrect. "}
              </span>
              {current.explanation}
            </div>
          )}
        </div>

        {/* Bottom Navigation */}
        <div className="flex items-center justify-between pt-8 border-t">
          <Button
            variant="ghost"
            className="gap-2 text-lg h-12 px-6"
            onClick={() => {
              setShowExplanation(false);
              setCurrentStep(Math.max(0, currentStep - 1));
            }}
            disabled={currentStep === 0}
          >
            <ChevronLeft className="w-5 h-5" />
            Previous
          </Button>
          <Button
            className="gap-2 text-lg h-12 px-8 rounded-xl shadow-lg shadow-primary/20"
            onClick={handleNext}
            disabled={selected === undefined}
          >
            {currentStep === total - 1 ? "See Results" : "Next"}
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
