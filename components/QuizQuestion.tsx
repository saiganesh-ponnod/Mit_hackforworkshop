"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface QuizQuestionProps {
  question: string;
  options: string[];
  selectedOption?: number;
  correctIndex?: number;
  onSelect: (index: number) => void;
}

export function QuizQuestion({
  question,
  options,
  selectedOption,
  correctIndex,
  onSelect,
}: QuizQuestionProps) {
  const letters = ["A", "B", "C", "D"];

  const getVariant = (index: number) => {
    if (selectedOption === undefined) return "outline";
    if (index === correctIndex) return "default";
    if (index === selectedOption && selectedOption !== correctIndex) return "destructive";
    return "outline";
  };

  const getClassName = (index: number) => {
    const base =
      "h-auto min-h-[80px] p-4 text-left justify-start gap-4 text-base whitespace-normal transition-all hover:scale-[1.02] border-2";

    if (selectedOption === undefined) {
      return `${base} border-border/50`;
    }

    if (index === correctIndex) {
      return `${base} border-green-500 bg-green-50/60 text-green-900 dark:bg-green-900/20 dark:text-green-200 hover:scale-100`;
    }

    if (index === selectedOption && selectedOption !== correctIndex) {
      return `${base} border-destructive/60 bg-destructive/5 text-destructive hover:scale-100`;
    }

    return `${base} border-border/30 opacity-60 hover:scale-100`;
  };

  return (
    <div className="space-y-8 w-full max-w-2xl mx-auto">
      <Card className="border-none shadow-lg bg-card/80 backdrop-blur-sm">
        <CardContent className="p-8">
          <h2 className="text-2xl font-semibold leading-snug text-center">{question}</h2>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {options.map((option, index) => (
          <button
            key={index}
            disabled={selectedOption !== undefined}
            onClick={() => onSelect(index)}
            className={getClassName(index)}
            style={{
              borderRadius: "1rem",
              display: "flex",
              alignItems: "center",
              gap: "1rem",
              padding: "1rem",
              background: "transparent",
              cursor: selectedOption !== undefined ? "default" : "pointer",
            }}
          >
            <span
              className={`flex-shrink-0 w-9 h-9 rounded-full border-2 flex items-center justify-center font-bold text-sm transition-colors ${
                selectedOption !== undefined && index === correctIndex
                  ? "border-green-500 bg-green-500 text-white"
                  : selectedOption === index && selectedOption !== correctIndex
                  ? "border-destructive bg-destructive text-destructive-foreground"
                  : "border-border"
              }`}
            >
              {letters[index]}
            </span>
            <span className="flex-1 leading-tight text-sm font-medium text-left">{option}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
