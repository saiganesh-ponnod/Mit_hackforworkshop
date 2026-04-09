
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Flashcard } from "@/components/Flashcard";
import { ChevronLeft, ChevronRight, BrainCircuit, Home } from "lucide-react";
import Link from "next/link";

export default function FlashcardPage() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const totalCards = 7;

  const cards = [
    { front: "What is JSX?", back: "A syntax extension for JavaScript that looks like HTML." },
    { front: "State vs Props", back: "State is internal/mutable; Props are external/immutable." },
    { front: "Virtual DOM", back: "A lightweight copy of the real DOM used for performance optimization." },
    { front: "React Hooks", back: "Functions that let you use state and other React features in functional components." },
    { front: "Pure Component", back: "A component that renders the same output for the same props and state." },
    { front: "Higher Order Component", back: "A function that takes a component and returns a new component." },
    { front: "Context API", back: "A way to share data through the component tree without passing props manually." },
  ];

  return (
    <div className="min-h-screen bg-background p-4 md:p-8 flex flex-col items-center">
      <div className="w-full max-w-4xl flex flex-col h-full gap-8">
        {/* Top Header */}
        <div className="flex items-center justify-between gap-6">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full">
              <Home className="w-5 h-5" />
            </Button>
          </Link>

          <div className="flex gap-2 bg-muted/30 p-1.5 rounded-2xl overflow-x-auto no-scrollbar">
            {Array.from({ length: totalCards }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIdx(i)}
                className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold transition-all shrink-0 ${currentIdx === i
                  ? "bg-primary text-primary-foreground shadow-lg scale-105"
                  : "bg-card hover:bg-muted text-muted-foreground"
                  }`}
              >
                {i + 1}
              </button>
            ))}
          </div>

          <Link href="/quiz">
            <Button variant="outline" className="gap-2 rounded-full border-2">
              <BrainCircuit className="w-4 h-4 text-primary" />
              <span className="hidden sm:inline">Switch Quiz</span>
            </Button>
          </Link>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col justify-center items-center py-12 min-h-[50vh]">
          <Flashcard
            front={cards[currentIdx].front}
            back={cards[currentIdx].back}
          />
        </div>

        {/* Bottom Navigation */}
        <div className="flex items-center justify-between pt-8 border-t">
          <Button
            variant="ghost"
            className="gap-2 text-lg h-12 px-6"
            onClick={() => setCurrentIdx(Math.max(0, currentIdx - 1))}
            disabled={currentIdx === 0}
          >
            <ChevronLeft className="w-5 h-5" />
            Previous
          </Button>
          <div className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            {currentIdx + 1} / {totalCards}
          </div>
          <Button
            variant="ghost"
            className="gap-2 text-lg h-12 px-6"
            onClick={() => setCurrentIdx(Math.min(totalCards - 1, currentIdx + 1))}
            disabled={currentIdx === totalCards - 1}
          >
            Next
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
