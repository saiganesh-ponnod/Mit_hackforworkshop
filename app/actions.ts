"use server";

import { redirect } from "next/navigation";
import { generateQuizOrFlashcard } from "@/lib/ai";

async function extractTextFromFile(file: File): Promise<string> {
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  const name = file.name.toLowerCase();

  if (name.endsWith(".txt")) {
    return buffer.toString("utf-8");
  }

  if (name.endsWith(".docx")) {
    const mammoth = await import("mammoth");
    const result = await mammoth.extractRawText({ buffer });
    return result.value;
  }

  if (name.endsWith(".pdf")) {
    const PDFParser = (await import("pdf2json")).default;
    return new Promise((resolve, reject) => {
      const pdfParser = new (PDFParser as any)(null, 1);

      pdfParser.on("pdfParser_dataError", (err: any) => {
        reject(new Error(err.parserError ?? "PDF parse error"));
      });

      pdfParser.on("pdfParser_dataReady", (pdfData: any) => {
        try {
          const text = (pdfParser as any).getRawTextContent();
          resolve(text);
        } catch {
          reject(new Error("Failed to extract PDF text."));
        }
      });

      pdfParser.parseBuffer(buffer);
    });
  }

  throw new Error("Unsupported file type. Please upload a .pdf, .docx, or .txt file.");
}

export async function generateContent(formData: FormData) {
  const mode = formData.get("mode") as "quiz" | "flashcard";
  const file = formData.get("file") as File | null;
  let notes = (formData.get("notes") as string) ?? "";

  if (mode !== "quiz" && mode !== "flashcard") {
    throw new Error("Invalid mode. Please select Quiz or Flashcard.");
  }

  if (file && file.size > 0) {
    notes = await extractTextFromFile(file);
  }

  if (!notes || notes.trim().length < 20) {
    throw new Error("Please provide at least 20 characters of notes, or upload a valid file.");
  }

  const result = await generateQuizOrFlashcard(notes.trim(), mode, 10);
  const encoded = encodeURIComponent(JSON.stringify(result.data));

  if (mode === "quiz") {
    redirect(`/quiz?data=${encoded}`);
  } else {
    redirect(`/flashcard?data=${encoded}`);
  }
}
