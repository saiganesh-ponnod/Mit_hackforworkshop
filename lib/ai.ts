import Groq from "groq-sdk";

const getGroqClient = () => {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    throw new Error("GROQ_API_KEY is missing. Please add it to your .env.local file.");
  }
  return new Groq({ apiKey });
};

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface FlashCard {
  front: string;
  back: string;
}

export type GenerateResult =
  | { mode: "quiz"; data: QuizQuestion[] }
  | { mode: "flashcard"; data: FlashCard[] };

const QUIZ_SYSTEM_PROMPT = `You are a strict JSON-only quiz generator. You MUST respond with ONLY a valid JSON object and absolutely nothing else — no markdown, no code fences, no explanations, no text before or after the JSON.

The JSON must have exactly this structure:
{"questions": [{"question": "...", "options": ["A. ...", "B. ...", "C. ...", "D. ..."], "correctIndex": 0, "explanation": "..."}, ...]}

Rules you MUST follow:
- The "questions" array must contain EXACTLY the number of items requested.
- Each "question" must be a clear, distinct, educational multiple-choice question based ONLY on the provided notes.
- "options" must contain EXACTLY 4 strings each starting with "A. ", "B. ", "C. ", or "D. ".
- "correctIndex" must be an integer: 0 for A, 1 for B, 2 for C, 3 for D.
- "explanation" must be a concise 1-2 sentence explanation of why the correct answer is right.
- Questions must cover different aspects of the content. Do NOT repeat similar questions.
- Your entire response must be parseable by JSON.parse() with no modifications.`;

const FLASHCARD_SYSTEM_PROMPT = `You are a strict JSON-only flashcard generator. You MUST respond with ONLY a valid JSON object and absolutely nothing else — no markdown, no code fences, no explanations, no text before or after the JSON.

The JSON must have exactly this structure:
{"cards": [{"front": "...", "back": "..."}, ...]}

Rules you MUST follow:
- The "cards" array must contain EXACTLY the number of items requested.
- Each "front" must be a concise question or term based on the provided notes.
- Each "back" must be a clear, accurate, concise answer (1-3 sentences max).
- Cards must cover different key concepts from the notes. Do NOT repeat similar cards.
- Your entire response must be parseable by JSON.parse() with no modifications.`;

export async function generateQuizOrFlashcard(
  notes: string,
  mode: "quiz" | "flashcard",
  count: number = 10
): Promise<GenerateResult> {
  const systemPrompt = mode === "quiz" ? QUIZ_SYSTEM_PROMPT : FLASHCARD_SYSTEM_PROMPT;

  const userPrompt =
    mode === "quiz"
      ? `Generate exactly ${count} multiple-choice quiz questions based on the following notes. Remember: respond with ONLY the JSON object.\n\nNOTES:\n${notes}`
      : `Generate exactly ${count} flashcards based on the following notes. Remember: respond with ONLY the JSON object.\n\nNOTES:\n${notes}`;

  const groq = getGroqClient();
  const response = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
    response_format: { type: "json_object" },
    temperature: 0.4,
    max_tokens: 4096,
  });

  const raw = response.choices[0]?.message?.content;
  if (!raw) throw new Error("Empty response from AI model.");

  const parsed = JSON.parse(raw);

  if (mode === "quiz") {
    const questions: QuizQuestion[] = parsed.questions;
    if (!Array.isArray(questions) || questions.length === 0) {
      throw new Error("Invalid quiz JSON: missing 'questions' array.");
    }
    return { mode: "quiz", data: questions };
  } else {
    const cards: FlashCard[] = parsed.cards;
    if (!Array.isArray(cards) || cards.length === 0) {
      throw new Error("Invalid flashcard JSON: missing 'cards' array.");
    }
    return { mode: "flashcard", data: cards };
  }
}
