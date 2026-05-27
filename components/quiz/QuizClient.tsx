"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import type { Question, AppMode } from "@/types/question";
import type { RelatedQuestion } from "@/lib/questions";
import { saveResult } from "@/lib/storage";
import { getCategoryColor, getCategoryIcon } from "@/lib/categories";
import { getIshoLinks } from "@/lib/isho-links";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";

function openTab(url: string) {
  window.open(url, "_blank", "noopener,noreferrer");
}

type RefItem = string | { text: string; url?: string; ishoJpUrl?: string };

function ReferencesSection({ references }: { references: RefItem[] }) {
  const [open, setOpen] = useState(false);
  const FOLD = 2;
  const visible = open ? references : references.slice(0, FOLD);
  const hasMore = references.length > FOLD;

  return (
    <div>
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors mb-2 w-full text-left"
      >
        <span>📄 参考文献</span>
        <span className="text-[10px] opacity-60">({references.length}件)</span>
        {hasMore && (
          <span className="ml-auto text-[10px] opacity-50">{open ? "▲ 閉じる" : "▼ すべて表示"}</span>
        )}
      </button>
      <div className="space-y-1.5">
        {visible.map((ref, i) => {
          const isObj = typeof ref === "object";
          const text = isObj ? ref.text : ref;
          const linkUrl =
            isObj && ref.ishoJpUrl
              ? ref.ishoJpUrl
              : isObj && ref.url
              ? ref.url
              : `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(text)}`;
          return (
            <div key={i}>
              <a
                href={linkUrl}
                onClick={(e) => {
                  e.preventDefault();
                  openTab(linkUrl);
                }}
                className="text-xs text-primary/70 hover:text-primary underline underline-offset-2 leading-relaxed transition-colors cursor-pointer"
              >
                {text} ↗
              </a>
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface Props {
  questions: Question[];
  title: string;
  mode: AppMode;
  relatedMap?: Record<string, RelatedQuestion[]>;
}

type Phase = "question" | "result" | "done";

const DIFFICULTY_COLOR: Record<string, string> = {
  基本: "text-green-400",
  標準: "text-sky-400",
  応用: "text-yellow-400",
  エキスパート: "text-red-400",
};

const MODE_LABEL: Record<AppMode, string> = {
  specialist: "👩‍⚕️ 専攻医",
  general: "🩺 非産婦人科医",
};

export function QuizClient({ questions, title, mode, relatedMap }: Props) {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("question");
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState({ correct: 0, total: 0 });

  const current = questions[index];
  const isCorrect = selected === current.correctAnswer;

  const handleSelect = useCallback(
    (label: string) => {
      if (phase !== "question") return;
      setSelected(label);
      setPhase("result");

      const correct = label === current.correctAnswer;
      setScore((s) => ({ correct: s.correct + (correct ? 1 : 0), total: s.total + 1 }));

      saveResult({
        questionId: current.id,
        correct,
        answeredAt: new Date().toISOString(),
        selectedAnswer: label,
      });
    },
    [phase, current]
  );

  const handleNext = useCallback(() => {
    if (index + 1 >= questions.length) {
      setPhase("done");
    } else {
      setIndex((i) => i + 1);
      setPhase("question");
      setSelected(null);
    }
  }, [index, questions.length]);

  // ── Done screen ──────────────────────────────────────────────────────────
  if (phase === "done") {
    const rate = Math.round((score.correct / score.total) * 100);
    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
        <div className="text-6xl mb-4">{rate >= 80 ? "🎉" : rate >= 60 ? "📚" : "💪"}</div>
        <h2 className="text-2xl font-bold mb-2">セッション完了</h2>
        <p className="text-muted-foreground text-sm mb-6">
          {score.total}問中{" "}
          <span className="text-foreground font-bold text-lg">{score.correct}問</span> 正解
          （正解率 {rate}%）
        </p>
        <div className="flex gap-3">
          <Link
            href="/"
            className="px-5 py-2 rounded-lg border border-border text-sm hover:bg-accent transition-colors"
          >
            ホームへ
          </Link>
          <Link
            href="/stats"
            className="px-5 py-2 rounded-lg bg-primary text-primary-foreground text-sm hover:bg-primary/90 transition-colors"
          >
            統計を見る
          </Link>
        </div>
      </main>
    );
  }

  const ishoLinks = getIshoLinks(current.tags, current.category);

  return (
    <main className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between mb-2">
            <Link
              href="/"
              className="text-xs text-muted-foreground hover:text-primary transition-colors"
            >
              ← ホーム
            </Link>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">{MODE_LABEL[mode]}</span>
              <span className="text-xs text-muted-foreground">
                {index + 1} / {questions.length}
              </span>
            </div>
          </div>
          <Progress value={((index + 1) / questions.length) * 100} className="h-1" />
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-5 w-full flex-1 space-y-4">
        {/* Meta badges */}
        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant="outline" className={`text-xs ${getCategoryColor(current.category)}`}>
            {getCategoryIcon(current.category)} {current.category}
          </Badge>
          <Badge
            variant="outline"
            className={`text-xs border-border/50 ${DIFFICULTY_COLOR[current.difficulty]}`}
          >
            {current.difficulty}
          </Badge>
          <Badge variant="outline" className="text-xs border-border/50 text-muted-foreground">
            オリジナル問題
          </Badge>
        </div>

        {/* Clinical scenario */}
        <Card className="border-border/50">
          <CardContent className="p-4">
            <p className="text-xs font-semibold text-primary mb-2 uppercase tracking-wider">症例提示</p>
            <p className="text-sm leading-relaxed whitespace-pre-wrap">{current.clinicalScenario}</p>
          </CardContent>
        </Card>

        {/* Question */}
        <div className="text-sm font-semibold leading-relaxed">{current.question}</div>

        {/* Options */}
        <div className="space-y-2">
          {current.options.map((opt) => {
            let bg = "bg-card hover:bg-accent/50 border-border/50";
            if (phase === "result") {
              if (opt.label === current.correctAnswer) {
                bg = "bg-green-500/15 border-green-500/40 text-green-300";
              } else if (opt.label === selected && !isCorrect) {
                bg = "bg-red-500/15 border-red-500/40 text-red-300";
              }
            }
            return (
              <button
                key={opt.label}
                onClick={() => handleSelect(opt.label)}
                disabled={phase === "result"}
                className={`w-full text-left rounded-lg border p-3 text-sm transition-all ${bg} ${
                  phase === "question" ? "cursor-pointer" : "cursor-default"
                }`}
              >
                <span className="font-bold mr-2">{opt.label}.</span>
                {opt.text}
              </button>
            );
          })}
        </div>

        {/* After answer */}
        {phase === "result" && (
          <div className="space-y-3 animate-in fade-in-0 duration-300">
            <div
              className={`text-sm font-bold ${isCorrect ? "text-green-400" : "text-red-400"}`}
            >
              {isCorrect ? "✓ 正解！" : `✗ 不正解（正解: ${current.correctAnswer}）`}
            </div>

            {/* Explanation */}
            <Card className="border-border/50 bg-card/80">
              <CardContent className="p-4 space-y-3">
                <div>
                  <p className="text-xs font-semibold text-primary mb-1 uppercase tracking-wider">解説</p>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap text-muted-foreground">
                    {current.explanation}
                  </p>
                </div>

                <Separator className="bg-border/50" />

                <div className="bg-primary/10 rounded-lg p-3">
                  <p className="text-xs font-semibold text-primary mb-1">📌 テイクホームメッセージ</p>
                  <p className="text-sm font-medium">{current.keyLearning}</p>
                </div>

                {/* 医書.jp All Access links */}
                {ishoLinks.length > 0 && (
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
                      <span>📚</span>
                      <span>さらに深く学ぶ</span>
                      <span className="font-normal text-[10px] opacity-60">— 医書.jp オールアクセス対象誌</span>
                    </p>
                    <div className="flex gap-2">
                      {ishoLinks.slice(0, 2).map((link, i) => (
                        <a
                          key={i}
                          href={link.url}
                          onClick={(e) => {
                            e.preventDefault();
                            openTab(link.url);
                          }}
                          className={`flex-1 flex items-center gap-2 rounded-lg border px-3 py-2 text-xs transition-colors cursor-pointer ${
                            i === 0
                              ? "border-rose-500/30 bg-rose-500/10 text-rose-400 hover:bg-rose-500/20"
                              : "border-emerald-500/30 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20"
                          }`}
                        >
                          <span className="text-base">🏥</span>
                          <div className="min-w-0">
                            <div className="font-semibold truncate">{link.journal}</div>
                            <div className="opacity-70 truncate text-[10px]">{link.label}</div>
                          </div>
                          <span className="ml-auto opacity-60 shrink-0">↗</span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {/* References */}
                {current.references && current.references.length > 0 && (
                  <ReferencesSection references={current.references} />
                )}

                <p className="text-[10px] text-muted-foreground/40 pt-1 leading-relaxed">
                  ※ 問題文・解説はすべてオリジナル作成です。isho.jp リンクはオールアクセス対象誌への学習補助リンクです。
                </p>
              </CardContent>
            </Card>

            {/* Related questions */}
            {(() => {
              const related = relatedMap?.[current.id];
              if (!related || related.length === 0) return null;
              const ids = related.map((r) => r.id).join(",");
              const relatedUrl = `/quiz?mode=${mode}&ids=${ids}`;
              return (
                <div className="space-y-2 rounded-xl border border-border/40 bg-card/50 p-4">
                  <p className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
                    <span>🔗</span>
                    <span>類縁する問題</span>
                    <span className="font-normal opacity-60">— 一緒に学ぶと効率的</span>
                  </p>
                  <div className="space-y-1.5">
                    {related.map((r) => (
                      <div
                        key={r.id}
                        className="rounded-lg border border-border/30 bg-background/50 px-3 py-2"
                      >
                        <div className="flex items-start gap-2 mb-1.5">
                          <Badge
                            variant="outline"
                            className={`text-[10px] shrink-0 ${getCategoryColor(r.category)}`}
                          >
                            {getCategoryIcon(r.category)} {r.category}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground leading-snug line-clamp-2 mb-1.5">
                          {r.question}
                        </p>
                        <div className="flex gap-1 flex-wrap">
                          {r.sharedTags.map((t) => (
                            <span
                              key={t}
                              className="text-[10px] bg-primary/10 text-primary/70 rounded px-1.5 py-0.5"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <Link
                    href={relatedUrl}
                    className="w-full flex items-center justify-center gap-2 py-2 rounded-lg border border-primary/30 bg-primary/5 text-sm text-primary hover:bg-primary/10 transition-colors"
                  >
                    <span>🔗</span>
                    <span>この {related.length} 問をまとめて解く</span>
                  </Link>
                </div>
              );
            })()}

            {/* Next */}
            <button
              onClick={handleNext}
              className="w-full py-3 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              {index + 1 >= questions.length ? "結果を見る →" : "次の問題 →"}
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
