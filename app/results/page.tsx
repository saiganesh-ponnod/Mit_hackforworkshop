"use client";

import { useSearchParams } from "next/navigation";
import { ScoreCircle } from "@/components/ScoreCircle";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, XCircle, Home, RotateCcw, ChevronRight } from "lucide-react";
import Link from "next/link";
import type { QuizQuestion } from "@/lib/ai";

interface ReviewData {
  questions: QuizQuestion[];
  selectedOptions: Record<number, number>;
  score: number;
  total: number;
}

export default function ResultsPage() {
  const searchParams = useSearchParams();
  const rawData = searchParams.get("data");

  let reviewData: ReviewData | null = null;
  if (rawData) {
    try {
      reviewData = JSON.parse(decodeURIComponent(rawData));
    } catch {
      reviewData = null;
    }
  }

  const score = reviewData?.score ?? 8;
  const total = reviewData?.total ?? 10;
  const percentage = Math.round((score / total) * 100);

  const getMessage = () => {
    if (percentage === 100) return "Perfect Score! 🎉";
    if (percentage >= 80) return "Great Job! 🚀";
    if (percentage >= 60) return "Good Effort! 💪";
    return "Keep Practising! 📚";
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8 flex flex-col items-center">
      <div className="w-full max-w-3xl space-y-12">
        {/* Header */}
        <div className="flex items-center">
          <Link href="/">
            <Button variant="ghost" className="gap-2 rounded-full">
              <Home className="w-5 h-5" />
              <span>Back to Home</span>
            </Button>
          </Link>
        </div>

        {/* Hero Score Section */}
        <div className="flex flex-col items-center justify-center space-y-6">
          <ScoreCircle score={score} total={total} />
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold">{getMessage()}</h1>
            <p className="text-muted-foreground">
              You scored <span className="font-semibold text-foreground">{score} out of {total}</span> — {percentage}% correct.
            </p>
          </div>
        </div>

        {/* Review List */}
        {reviewData && (
          <div className="space-y-6">
            <h3 className="text-xl font-bold px-2">Review Answers</h3>
            <div className="grid gap-4">
              {reviewData.questions.map((q, i) => {
                const selected = reviewData!.selectedOptions[i];
                const isCorrect = selected === q.correctIndex;
                return (
                  <Card
                    key={i}
                    className={`border-none shadow-sm ${
                      isCorrect ? "bg-primary/5" : "bg-destructive/5"
                    }`}
                  >
                    <CardContent className="p-6 flex gap-4">
                      <div className="shrink-0 pt-1">
                        {isCorrect ? (
                          <CheckCircle2 className="w-6 h-6 text-green-500" />
                        ) : (
                          <XCircle className="w-6 h-6 text-destructive" />
                        )}
                      </div>
                      <div className="space-y-2 min-w-0">
                        <p className="font-semibold leading-tight">{q.question}</p>
                        {!isCorrect && selected !== undefined && (
                          <p className="text-sm line-through text-muted-foreground">
                            Your answer: {q.options[selected]}
                          </p>
                        )}
                        <p
                          className={`text-sm font-medium ${
                            isCorrect
                              ? "text-muted-foreground"
                              : "text-green-600 dark:text-green-400"
                          }`}
                        >
                          {isCorrect ? "✓ " : "Correct: "}
                          {q.options[q.correctIndex]}
                        </p>
                        <p className="text-xs text-muted-foreground italic">
                          {q.explanation}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {/* Bottom Actions */}
        <div className="pt-8 flex flex-col sm:flex-row gap-4">
          <Link href="/" className="flex-1">
            <Button className="w-full h-16 rounded-2xl text-lg gap-3 shadow-xl shadow-primary/20">
              <RotateCcw className="w-5 h-5" />
              New Quiz
            </Button>
          </Link>
          <Link href="/" className="flex-1">
            <Button variant="outline" className="w-full h-16 rounded-2xl text-lg gap-3 border-2">
              Home
              <ChevronRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
