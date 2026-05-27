import {
  loadAllQuestions,
  loadQuestionsByMode,
  getQuestionsByCategory,
  getRelatedQuestions,
} from "@/lib/questions";
import type { AppMode, Category } from "@/types/question";
import type { RelatedQuestion } from "@/lib/questions";
import { QuizClient } from "@/components/quiz/QuizClient";
import Link from "next/link";

interface Props {
  searchParams: Promise<{
    mode?: string;
    category?: string;
    ids?: string;
  }>;
}

export default async function QuizPage({ searchParams }: Props) {
  const params = await searchParams;
  const allQuestions = loadAllQuestions();
  const mode = (params.mode as AppMode) || "specialist";

  let questions = loadQuestionsByMode(mode);
  let title = mode === "specialist" ? "専攻医ランダム出題" : "非産婦人科医ランダム出題";

  if (params.ids) {
    const ids = params.ids.split(",").filter(Boolean);
    questions = ids
      .map((id) => allQuestions.find((q) => q.id === id))
      .filter(Boolean) as typeof allQuestions;
    title = "類縁問題";
  } else if (params.category) {
    const cat = decodeURIComponent(params.category) as Category;
    questions = allQuestions.filter((q) => q.mode === mode && q.category === cat);
    title = cat;
  } else {
    questions = [...loadQuestionsByMode(mode)].sort(() => Math.random() - 0.5).slice(0, 10);
  }

  if (questions.length === 0) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center text-center px-4">
        <p className="text-muted-foreground mb-4">問題が見つかりませんでした</p>
        <Link href="/" className="text-primary hover:underline text-sm">
          ← ホームに戻る
        </Link>
      </main>
    );
  }

  const relatedMap: Record<string, RelatedQuestion[]> = {};
  for (const q of questions) {
    relatedMap[q.id] = getRelatedQuestions(q, allQuestions);
  }

  return (
    <QuizClient
      questions={questions}
      title={title}
      mode={mode}
      relatedMap={relatedMap}
    />
  );
}
