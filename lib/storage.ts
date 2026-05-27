"use client";

import type { AppMode, QuestionResult, UserProgress } from "@/types/question";

const MODE_KEY = "obgyn_app_mode";
const STORAGE_KEY = "obgyn_progress";

// ── Mode ──────────────────────────────────────────────────────────────────────
export function loadMode(): AppMode | null {
  if (typeof window === "undefined") return null;
  try {
    return (localStorage.getItem(MODE_KEY) as AppMode) || null;
  } catch {
    return null;
  }
}

export function saveMode(mode: AppMode): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(MODE_KEY, mode);
}

export function clearMode(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(MODE_KEY);
}

// ── Progress ──────────────────────────────────────────────────────────────────
const DEFAULT_PROGRESS: UserProgress = {
  results: [],
  streak: 0,
  lastStudiedDate: "",
};

export function loadProgress(): UserProgress {
  if (typeof window === "undefined") return DEFAULT_PROGRESS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    return JSON.parse(raw) as UserProgress;
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveResult(result: QuestionResult): void {
  const progress = loadProgress();

  const existing = progress.results.findIndex((r) => r.questionId === result.questionId);
  if (existing >= 0) {
    progress.results[existing] = result;
  } else {
    progress.results.push(result);
  }

  const today = new Date().toISOString().split("T")[0];
  if (progress.lastStudiedDate !== today) {
    const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];
    progress.streak = progress.lastStudiedDate === yesterday ? progress.streak + 1 : 1;
    progress.lastStudiedDate = today;
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function getAnsweredIds(): Set<string> {
  return new Set(loadProgress().results.map((r) => r.questionId));
}

export function clearProgress(): void {
  localStorage.removeItem(STORAGE_KEY);
}
