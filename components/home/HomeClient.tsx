"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { AppMode, Category } from "@/types/question";
import { loadMode, saveMode } from "@/lib/storage";
import { getCategoryColor, getCategoryIcon } from "@/lib/categories";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

interface Props {
  specialistCategories: Category[];
  generalCategories: Category[];
  categoryCounts: Record<string, number>;
  modeCounts: Record<AppMode, number>;
}

const MODE_CONFIG = {
  specialist: {
    icon: "👩‍⚕️",
    title: "産婦人科専攻医",
    subtitle: "専門医試験対策問題集",
    description: "JSOG ガイドライン準拠の5択問題。合格に必要な知識を体系的に演習。",
    color: "border-primary/40 bg-primary/10 hover:bg-primary/20",
    badgeColor: "bg-primary/15 text-primary border-primary/30",
  },
  general: {
    icon: "🩺",
    title: "非産婦人科医",
    subtitle: "産婦人科の必須知識",
    description: "救急・内科・精神科医が知っておくべき産婦人科の視点を学ぶ。",
    color: "border-violet-500/40 bg-violet-500/10 hover:bg-violet-500/20",
    badgeColor: "bg-violet-500/15 text-violet-400 border-violet-500/30",
  },
} as const;

export function HomeClient({
  specialistCategories,
  generalCategories,
  categoryCounts,
  modeCounts,
}: Props) {
  const [mode, setMode] = useState<AppMode | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [showModeSelect, setShowModeSelect] = useState(false);

  useEffect(() => {
    const saved = loadMode();
    setMode(saved);
    setLoaded(true);
    if (!saved) setShowModeSelect(true);
  }, []);

  function handleModeSelect(m: AppMode) {
    saveMode(m);
    setMode(m);
    setShowModeSelect(false);
  }

  if (!loaded) return null;

  // ── Mode selection screen ─────────────────────────────────────────────────
  if (!mode || showModeSelect) {
    return (
      <div className="space-y-4">
        <div className="text-center py-2">
          <p className="text-sm font-semibold text-foreground mb-1">学習モードを選択</p>
          <p className="text-xs text-muted-foreground">あなたの立場に合ったモードを選んでください</p>
        </div>
        <div className="grid grid-cols-1 gap-4">
          {(["specialist", "general"] as AppMode[]).map((m) => {
            const cfg = MODE_CONFIG[m];
            return (
              <button
                key={m}
                onClick={() => handleModeSelect(m)}
                className={`text-left rounded-2xl border p-6 transition-all cursor-pointer ${cfg.color}`}
              >
                <div className="flex items-start gap-4">
                  <span className="text-4xl">{cfg.icon}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-base">{cfg.title}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full border ${cfg.badgeColor}`}>
                        {modeCounts[m]}問
                      </span>
                    </div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">{cfg.subtitle}</p>
                    <p className="text-xs text-muted-foreground/80 leading-relaxed">{cfg.description}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // ── Main home with selected mode ──────────────────────────────────────────
  const cfg = MODE_CONFIG[mode];
  const categories = mode === "specialist" ? specialistCategories : generalCategories;

  return (
    <>
      {/* Mode badge */}
      <div className="flex items-center justify-between">
        <div className={`flex items-center gap-2 text-xs rounded-full px-3 py-1 border ${cfg.badgeColor}`}>
          <span>{cfg.icon}</span>
          <span className="font-medium">{cfg.title}</span>
          <span className="opacity-60">— {cfg.subtitle}</span>
        </div>
        <button
          onClick={() => setShowModeSelect(true)}
          className="text-xs text-muted-foreground hover:text-primary transition-colors"
        >
          切替
        </button>
      </div>

      {/* Random quiz button */}
      <Link href={`/quiz?mode=${mode}`}>
        <div className={`relative overflow-hidden rounded-xl border p-5 transition-all cursor-pointer group ${cfg.color}`}>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-5xl opacity-20 group-hover:opacity-30 transition-opacity">
            🎲
          </div>
          <div className="text-sm text-primary font-medium mb-1">ランダム出題</div>
          <div className="text-2xl font-bold">今すぐ解く</div>
          <div className="text-xs text-muted-foreground mt-1">
            {cfg.title}の{modeCounts[mode]}問からランダムに10問出題
          </div>
        </div>
      </Link>

      {/* Category grid */}
      <div>
        <h2 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wider">
          カテゴリ別演習
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {categories.map((category) => (
            <Link
              key={category}
              href={`/quiz?mode=${mode}&category=${encodeURIComponent(category)}`}
            >
              <Card className="hover:bg-accent/50 transition-all cursor-pointer h-full border-border/50">
                <CardContent className="p-4">
                  <div className="text-2xl mb-2">{getCategoryIcon(category)}</div>
                  <div className="text-sm font-semibold leading-tight mb-1">{category}</div>
                  <Badge variant="outline" className={`text-xs ${getCategoryColor(category)}`}>
                    {categoryCounts[category] ?? 0}問
                  </Badge>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Other mode quick link */}
      {mode === "specialist" ? (
        <Card className="border-violet-500/20 bg-violet-500/5">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold">🩺 非産婦人科医モードも試す</p>
              <p className="text-xs text-muted-foreground mt-0.5">産婦人科医視点の必須知識を学ぶ</p>
            </div>
            <button
              onClick={() => handleModeSelect("general")}
              className="text-xs text-violet-400 hover:text-violet-300 transition-colors border border-violet-500/30 rounded-lg px-3 py-1.5"
            >
              切替 →
            </button>
          </CardContent>
        </Card>
      ) : (
        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold">👩‍⚕️ 専攻医モードも試す</p>
              <p className="text-xs text-muted-foreground mt-0.5">専門医試験レベルの問題に挑戦</p>
            </div>
            <button
              onClick={() => handleModeSelect("specialist")}
              className="text-xs text-primary hover:text-primary/80 transition-colors border border-primary/30 rounded-lg px-3 py-1.5"
            >
              切替 →
            </button>
          </CardContent>
        </Card>
      )}
    </>
  );
}
