import { loadAllQuestions } from "@/lib/questions";
import type { AppMode, Category } from "@/types/question";
import { HomeClient } from "@/components/home/HomeClient";
import { ProgressClient } from "@/components/home/ProgressClient";
import Link from "next/link";

export default function HomePage() {
  const questions = loadAllQuestions();

  const specialistQuestions = questions.filter((q) => q.mode === "specialist");
  const generalQuestions = questions.filter((q) => q.mode === "general");

  const specialistCategories = [
    ...new Set(specialistQuestions.map((q) => q.category)),
  ] as Category[];
  const generalCategories = [
    ...new Set(generalQuestions.map((q) => q.category)),
  ] as Category[];

  const categoryCounts = questions.reduce<Record<string, number>>((acc, q) => {
    acc[q.category] = (acc[q.category] ?? 0) + 1;
    return acc;
  }, {});

  const modeCounts: Record<AppMode, number> = {
    specialist: specialistQuestions.length,
    general: generalQuestions.length,
  };

  return (
    <main className="min-h-screen flex flex-col">
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
          <div>
            <h1 className="text-base font-bold text-primary">産婦人科専門医メーカー</h1>
            <p className="text-xs text-muted-foreground">公開ガイドライン準拠問題集 → 医書.jp で深掘り</p>
          </div>
          <Link
            href="/stats"
            className="text-xs text-muted-foreground hover:text-primary transition-colors px-2 py-1 rounded"
          >
            📊 統計
          </Link>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-6 w-full flex-1 space-y-6">
        <ProgressClient
          specialistTotal={modeCounts.specialist}
          generalTotal={modeCounts.general}
        />
        <HomeClient
          specialistCategories={specialistCategories}
          generalCategories={generalCategories}
          categoryCounts={categoryCounts}
          modeCounts={modeCounts}
        />
      </div>
    </main>
  );
}
