import { loadAllQuestions } from "@/lib/questions";
import { StatsClient } from "@/components/stats/StatsClient";
import Link from "next/link";

export default function StatsPage() {
  const questions = loadAllQuestions().map((q) => ({
    id: q.id,
    category: q.category,
    mode: q.mode,
  }));

  return (
    <main className="min-h-screen flex flex-col">
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
          <div>
            <h1 className="text-base font-bold text-primary">学習統計</h1>
            <p className="text-xs text-muted-foreground">カテゴリ別の正解率と進捗</p>
          </div>
          <Link
            href="/"
            className="text-xs text-muted-foreground hover:text-primary transition-colors px-2 py-1 rounded"
          >
            ← ホーム
          </Link>
        </div>
      </header>
      <div className="max-w-2xl mx-auto px-4 py-6 w-full flex-1">
        <StatsClient questions={questions} />
      </div>
    </main>
  );
}
