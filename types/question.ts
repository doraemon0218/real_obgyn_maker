export type AppMode = "specialist" | "general";

export type SpecialistCategory =
  | "正常産科"
  | "異常産科・周産期"
  | "婦人科腫瘍"
  | "生殖内分泌・不妊"
  | "女性骨盤底"
  | "産婦人科救急"
  | "薬理・手術"
  | "倫理・法規";

export type GeneralCategory =
  | "産婦人科救急対応"
  | "妊娠と薬剤"
  | "合併症妊娠"
  | "周産期メンタルヘルス"
  | "婦人科基礎知識";

export type Category = SpecialistCategory | GeneralCategory;

export type Difficulty = "基本" | "標準" | "応用" | "エキスパート";

export interface Option {
  label: "A" | "B" | "C" | "D" | "E";
  text: string;
}

export interface Question {
  id: string;
  mode: AppMode;
  category: Category;
  difficulty: Difficulty;
  clinicalScenario: string;
  question: string;
  options: Option[];
  correctAnswer: "A" | "B" | "C" | "D" | "E";
  explanation: string;
  keyLearning: string;
  references?: (string | { text: string; url?: string; ishoJpUrl?: string })[];
  tags: string[];
}

export interface QuestionResult {
  questionId: string;
  correct: boolean;
  answeredAt: string;
  selectedAnswer: string;
}

export interface CategoryStats {
  category: Category;
  mode: AppMode;
  total: number;
  correct: number;
  rate: number;
}

export interface UserProgress {
  results: QuestionResult[];
  streak: number;
  lastStudiedDate: string;
}
