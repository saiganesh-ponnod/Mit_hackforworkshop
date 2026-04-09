"use client";

import { useRef, useState, useTransition } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowRight,
  Upload,
  BrainCircuit,
  Lightbulb,
  FileText,
  X,
  Loader2,
} from "lucide-react";
import { generateContent } from "@/app/actions";

export function HomeClient() {
  const [notes, setNotes] = useState("");
  const [mode, setMode] = useState<"quiz" | "flashcard">("quiz");
  const [file, setFile] = useState<File | null>(null);
  const [isPending, startTransition] = useTransition();
  const fileRef = useRef<HTMLInputElement>(null);

  const handleSubmit = () => {
    const fd = new FormData();
    fd.append("notes", notes);
    fd.append("mode", mode);
    if (file) fd.append("file", file);
    startTransition(() => generateContent(fd));
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      setFile(f);
      setNotes("");
    }
  };

  return (
    <Card className="border-none shadow-2xl bg-card/50 backdrop-blur-md rounded-[2.5rem] overflow-hidden">
      <CardContent className="p-8 md:p-12 space-y-8">
        {/* Drop Zone / Input Area */}
        <div className="group relative">
          <div className="absolute inset-0 bg-primary/5 rounded-3xl transition-all group-hover:bg-primary/[0.08]" />
          <div className="relative border-2 border-dashed border-primary/20 rounded-3xl p-8 flex flex-col items-center justify-center gap-4 transition-all group-hover:border-primary/40">
            {file ? (
              <div className="flex items-center gap-3 w-full justify-between bg-primary/5 rounded-2xl p-4">
                <div className="flex items-center gap-3">
                  <FileText className="w-8 h-8 text-primary shrink-0" />
                  <div>
                    <p className="font-semibold text-sm truncate max-w-[200px] sm:max-w-xs">
                      {file.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {(file.size / 1024).toFixed(1)} KB
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full h-8 w-8 shrink-0"
                  onClick={() => {
                    setFile(null);
                    if (fileRef.current) fileRef.current.value = "";
                  }}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <>
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <Upload className="w-8 h-8" />
                </div>
                <div className="space-y-1 text-center">
                  <p className="text-xl font-semibold">Drop your notes here</p>
                  <p className="text-sm text-muted-foreground">
                    PDF, DOCX, TXT — or paste text below
                  </p>
                </div>
              </>
            )}

            <input
              ref={fileRef}
              type="file"
              accept=".pdf,.docx,.txt"
              className="hidden"
              onChange={handleFile}
            />

            {!file && (
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Or type / paste your notes here..."
                className="mt-2 bg-transparent border-none focus-visible:ring-0 resize-none min-h-[100px] text-center text-base shadow-none"
              />
            )}

            <Button
              type="button"
              variant="outline"
              size="sm"
              className="rounded-xl gap-2 border-dashed"
              onClick={() => fileRef.current?.click()}
            >
              <Upload className="w-4 h-4" />
              {file ? "Replace file" : "Upload file"}
            </Button>
          </div>
        </div>

        {/* Mode Selection */}
        <div className="grid grid-cols-2 gap-4">
          <Button
            variant="outline"
            onClick={() => setMode("quiz")}
            className={`h-20 rounded-2xl flex flex-col gap-1 border-2 transition-all ${
              mode === "quiz"
                ? "border-primary bg-primary/5"
                : "hover:bg-primary/5 hover:border-primary/50"
            }`}
          >
            <BrainCircuit
              className={`w-6 h-6 ${mode === "quiz" ? "text-primary" : "text-muted-foreground"}`}
            />
            <span className="font-bold">Quiz</span>
          </Button>
          <Button
            variant="outline"
            onClick={() => setMode("flashcard")}
            className={`h-20 rounded-2xl flex flex-col gap-1 border-2 transition-all ${
              mode === "flashcard"
                ? "border-yellow-400 bg-yellow-50/40 dark:bg-yellow-900/10"
                : "hover:bg-primary/5 hover:border-primary/50"
            }`}
          >
            <Lightbulb
              className={`w-6 h-6 ${mode === "flashcard" ? "text-yellow-500" : "text-muted-foreground"}`}
            />
            <span className="font-bold">Flash cards</span>
          </Button>
        </div>

        {/* Generate Button */}
        <div className="flex items-center justify-end">
          <Button
            onClick={handleSubmit}
            disabled={isPending || (!notes.trim() && !file)}
            className="h-14 px-8 rounded-2xl text-lg font-semibold shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all gap-3 disabled:opacity-50 disabled:scale-100"
          >
            {isPending ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                Generate
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </Button>
        </div>

        {isPending && (
          <p className="text-center text-sm text-muted-foreground animate-pulse">
            AI is analysing your notes and crafting 10{" "}
            {mode === "quiz" ? "questions" : "flashcards"}…
          </p>
        )}
      </CardContent>
    </Card>
  );
}
