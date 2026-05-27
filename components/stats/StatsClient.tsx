"use client";

import { useEffect, useState } from "react";
import type { AppMode, Category } from "@/types/question";
import type { CategoryStats } from "@/types/question";
import { loadProgress, clearProgress } from "@/lib/storage";
import { computeCategoryStats } from "@/lib/stats";
import { getCategoryColor, getCategoryIcon } from "@/lib/categories";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Props {
  questions: { id: string; category: Category; mode: AppMode }[];
}

const MODE_LABEL: Record<AppMode, string> = {
  specialist: "👩‍⚕️ 産婦人科専攻医",
  general: "🩺 非産婦人科医",
};

export function StatsClient({ questions }: Props) {
  const [stats, setStats] = useState<CategoryStats[]>([]);
  const [streak, setStreak] = useState(0);
  const [totalAnswered, setTotalAnswered] = useState(0);
  const [totalCorrect, setTotalCorrect] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const progress = loadProgress();
    setStats(computeCategoryStats(progress, questions));
    setStreak(progress.streak);
    setTotalAnswered(progress.results.length);
    setTotalCorrect(progress.results.filter((r) => r.correct).length);
    setLoaded(true);
  }, [questions]);

  if (!loaded) return null;

  const overallRate =
    totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : null;

  const statsByMode = {
    specialist: stats.filter((s) => s.mode === "specialist"),
    general: stats.filter((s) => s.mode === "general"),
  };

  return (
    <div className="space-y-6">
      {/* Summary */}
      <Card className="border-border/50">
        <CardContent className="p-4">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-primary">{totalAnswered}</div>
              <div className="text-xs text-muted-foreground mt-0.5">解答済み</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">
                {overallRate !== null ? `${overallRate}%` : "—"}
              </div>
              <div className="text-xs text-muted-foreground mt-0.5">正解率</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-400">{streak}</div>
              <div className="text-xs text-muted-foreground mt-0.5">連続学習日</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats by mode */}
      {(["specialist", "general"] as AppMode[]).map((m) => {
        const modeStats = statsByMode[m];
        if (modeStats.length === 0) return null;
        return (
          <div key={m}>
            <h2 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wider">
              {MODE_LABEL[m]}
            </h2>
            <div className="space-y-2">
              {modeStats.map((s) => {
                const answeredInCat = s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0;
                const progressPct =
                  questions.filter((q) => q.category === s.category && q.mode === s.mode).length > 0
                    ? Math.round(
                        (s.correct /
                          questions.filter(
                            (q) => q.category === s.category && q.mode === s.mode
                          ).length) *
                          100
                      )
                    : 0;
                return (
                  <Card key={s.category} className="border-border/50">
                    <CardContent className="p-3">
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-2">
                          <Badge
                            variant="outline"
                            className={`text-xs ${getCategoryColor(s.category)}`}
                          >
                            {getCategoryIcon(s.category)} {s.category}
                          </Badge>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {s.correct}/{s.total}問正解
                        </span>
                      </div>
                      <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full transition-all"
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>
                      <div className="flex justify-between mt-1">
                        <span className="text-[10px] text-muted-foreground">
                          {s.total}問中{s.correct}問正解
                        </span>
                        <span
                          className={`text-[10px] font-bold ${
                            s.rate >= 80
                              ? "text-green-400"
                              : s.rate >= 60
                              ? "text-yellow-400"
                              : "text-red-400"
                          }`}
                        >
                          {s.rate}%
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        );
      })}

      {/* No data */}
      {stats.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          <p className="text-4xl mb-3">📊</p>
          <p className="text-sm">まだ問題を解いていません</p>
          <p className="text-xs mt-1">ホームから問題を解いてみましょう</p>
        </div>
      )}

      {/* Reset */}
      {totalAnswered > 0 && (
        <div className="text-center pt-2">
          <button
            onClick={() => {
              if (confirm("学習履歴をリセットしますか？")) {
                clearProgress();
                setStats([]);
                setStreak(0);
                setTotalAnswered(0);
                setTotalCorrect(0);
              }
            }}
            className="text-xs text-muted-foreground/50 hover:text-destructive transition-colors"
          >
            学習履歴をリセット
          </button>
        </div>
      )}
    </div>
  );
}
