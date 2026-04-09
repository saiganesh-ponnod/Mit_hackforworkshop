"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";

interface FlashcardProps {
  front: string;
  back: string;
}

export function Flashcard({ front, back }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      className="perspective-1000 w-full max-w-xl aspect-[3/2] cursor-pointer group"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div
        className={`relative w-full h-full transition-all duration-500 preserve-3d ${
          isFlipped ? "rotate-y-180" : ""
        }`}
      >
        {/* Front */}
        <Card className="absolute inset-0 backface-hidden flex flex-col items-center justify-center p-8 text-center border-2 border-primary/20 bg-card shadow-xl rounded-3xl">
          <p className="text-2xl font-medium leading-relaxed">{front}</p>
          <p className="absolute bottom-6 text-sm text-muted-foreground animate-pulse">
            Tap to flip
          </p>
        </Card>

        {/* Back */}
        <Card className="absolute inset-0 backface-hidden rotate-y-180 flex items-center justify-center p-8 text-center border-2 border-primary/40 bg-primary/5 shadow-xl rounded-3xl">
          <p className="text-2xl font-semibold text-primary">{back}</p>
        </Card>
      </div>
    </div>
  );
}
