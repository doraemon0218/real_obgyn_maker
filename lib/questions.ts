import "server-only";
import type { AppMode, Category, Question } from "@/types/question";
import path from "path";
import fs from "fs";

export { getCategoryColor, getCategoryIcon } from "@/lib/categories";

export function loadAllQuestions(): Question[] {
  const baseDir = path.join(process.cwd(), "data", "questions");
  if (!fs.existsSync(baseDir)) return [];

  const questions: Question[] = [];
  const modes: AppMode[] = ["specialist", "general"];

  for (const mode of modes) {
    const modeDir = path.join(baseDir, mode);
    if (!fs.existsSync(modeDir)) continue;
    const files = fs.readdirSync(modeDir).filter((f) => f.endsWith(".json"));
    for (const file of files) {
      const content = fs.readFileSync(path.join(modeDir, file), "utf-8");
      const data = JSON.parse(content);
      if (Array.isArray(data)) {
        questions.push(...data);
      }
    }
  }

  return questions;
}

export function loadQuestionsByMode(mode: AppMode): Question[] {
  return loadAllQuestions().filter((q) => q.mode === mode);
}

export function getQuestionsByCategory(category: Category): Question[] {
  return loadAllQuestions().filter((q) => q.category === category);
}

export function getRandomQuestions(count: number, mode?: AppMode, category?: Category): Question[] {
  let pool = loadAllQuestions();
  if (mode) pool = pool.filter((q) => q.mode === mode);
  if (category) pool = pool.filter((q) => q.category === category);
  return [...pool].sort(() => Math.random() - 0.5).slice(0, count);
}

export interface RelatedQuestion {
  id: string;
  question: string;
  category: Category;
  mode: AppMode;
  sharedTags: string[];
}

export function getRelatedQuestions(
  current: Question,
  all: Question[],
  n = 3
): RelatedQuestion[] {
  return all
    .filter((q) => q.id !== current.id && q.mode === current.mode)
    .map((q) => ({
      q,
      shared: current.tags.filter((t) => q.tags.includes(t)),
    }))
    .filter((x) => x.shared.length > 0)
    .sort((a, b) => b.shared.length - a.shared.length)
    .slice(0, n)
    .map((x) => ({
      id: x.q.id,
      question: x.q.question,
      category: x.q.category,
      mode: x.q.mode,
      sharedTags: x.shared.slice(0, 3),
    }));
}
