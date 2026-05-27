import type { AppMode, Category, CategoryStats, Question, UserProgress } from "@/types/question";

export function computeCategoryStats(
  progress: UserProgress,
  questions: { id: string; category: Category; mode: AppMode }[]
): CategoryStats[] {
  const map = new Map<string, { total: number; correct: number; mode: AppMode; category: Category }>();

  for (const q of questions) {
    const key = `${q.mode}::${q.category}`;
    if (!map.has(key)) {
      map.set(key, { total: 0, correct: 0, mode: q.mode, category: q.category });
    }
    map.get(key)!.total++;
  }

  for (const result of progress.results) {
    const q = questions.find((q) => q.id === result.questionId);
    if (!q) continue;
    const key = `${q.mode}::${q.category}`;
    const entry = map.get(key);
    if (!entry) continue;
    if (result.correct) entry.correct++;
  }

  return Array.from(map.values()).map(({ category, mode, total, correct }) => ({
    category,
    mode,
    total,
    correct,
    rate: total > 0 ? Math.round((correct / total) * 100) : 0,
  }));
}

export function computeModeSummary(
  progress: UserProgress,
  questions: { id: string; mode: AppMode }[],
  mode: AppMode
): { answered: number; correct: number; total: number } {
  const modeQuestions = questions.filter((q) => q.mode === mode);
  const modeIds = new Set(modeQuestions.map((q) => q.id));
  const modeResults = progress.results.filter((r) => modeIds.has(r.questionId));

  return {
    answered: modeResults.length,
    correct: modeResults.filter((r) => r.correct).length,
    total: modeQuestions.length,
  };
}
