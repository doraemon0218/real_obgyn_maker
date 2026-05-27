"use client";

import { useEffect, useState } from "react";
import { loadProgress } from "@/lib/storage";
import { Card, CardContent } from "@/components/ui/card";

interface Props {
  specialistTotal: number;
  generalTotal: number;
}

export function ProgressClient({ specialistTotal, generalTotal }: Props) {
  const [answered, setAnswered] = useState(0);
  const [streak, setStreak] = useState(0);
  const [correctRate, setCorrectRate] = useState<number | null>(null);

  useEffect(() => {
    const p = loadProgress();
    setAnswered(p.results.length);
    setStreak(p.streak);
    const total = p.results.length;
    if (total > 0) {
      setCorrectRate(Math.round((p.results.filter((r) => r.correct).length / total) * 100));
    }
  }, []);

  const total = specialistTotal + generalTotal;
  const pct = total > 0 ? Math.round((answered / total) * 100) : 0;

  return (
    <Card className="border-border/50">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs text-muted-foreground font-semibold">総進捗</p>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            {streak > 0 && (
              <span className="text-amber-400">🔥 {streak}日連続</span>
            )}
            {correctRate !== null && (
              <span>正解率 <span className="text-foreground font-bold">{correctRate}%</span></span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
          <span className="text-xs text-muted-foreground shrink-0">
            {answered}/{total}問
          </span>
        </div>
        <div className="flex gap-4 mt-2 text-xs text-muted-foreground">
          <span>専攻医: {specialistTotal}問</span>
          <span>非産婦人科医: {generalTotal}問</span>
        </div>
      </CardContent>
    </Card>
  );
}
