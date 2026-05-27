import type { SpecialistCategory, GeneralCategory } from "@/types/question";

export const SPECIALIST_CATEGORIES: SpecialistCategory[] = [
  "正常産科",
  "異常産科・周産期",
  "婦人科腫瘍",
  "生殖内分泌・不妊",
  "女性骨盤底",
  "産婦人科救急",
  "薬理・手術",
  "倫理・法規",
];

export const GENERAL_CATEGORIES: GeneralCategory[] = [
  "産婦人科救急対応",
  "妊娠と薬剤",
  "合併症妊娠",
  "周産期メンタルヘルス",
  "婦人科基礎知識",
];

export const SPECIALIST_CATEGORY_COLORS: Record<SpecialistCategory, string> = {
  "正常産科": "bg-rose-500/15 text-rose-400 border-rose-500/30",
  "異常産科・周産期": "bg-red-500/15 text-red-400 border-red-500/30",
  "婦人科腫瘍": "bg-purple-500/15 text-purple-400 border-purple-500/30",
  "生殖内分泌・不妊": "bg-pink-500/15 text-pink-400 border-pink-500/30",
  "女性骨盤底": "bg-amber-500/15 text-amber-400 border-amber-500/30",
  "産婦人科救急": "bg-orange-500/15 text-orange-400 border-orange-500/30",
  "薬理・手術": "bg-teal-500/15 text-teal-400 border-teal-500/30",
  "倫理・法規": "bg-blue-500/15 text-blue-400 border-blue-500/30",
};

export const GENERAL_CATEGORY_COLORS: Record<GeneralCategory, string> = {
  "産婦人科救急対応": "bg-orange-500/15 text-orange-400 border-orange-500/30",
  "妊娠と薬剤": "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  "合併症妊娠": "bg-sky-500/15 text-sky-400 border-sky-500/30",
  "周産期メンタルヘルス": "bg-violet-500/15 text-violet-400 border-violet-500/30",
  "婦人科基礎知識": "bg-pink-500/15 text-pink-400 border-pink-500/30",
};

export const SPECIALIST_CATEGORY_ICONS: Record<SpecialistCategory, string> = {
  "正常産科": "🤰",
  "異常産科・周産期": "⚠️",
  "婦人科腫瘍": "🔬",
  "生殖内分泌・不妊": "🧬",
  "女性骨盤底": "🩻",
  "産婦人科救急": "🚨",
  "薬理・手術": "💊",
  "倫理・法規": "⚖️",
};

export const GENERAL_CATEGORY_ICONS: Record<GeneralCategory, string> = {
  "産婦人科救急対応": "🚑",
  "妊娠と薬剤": "💊",
  "合併症妊娠": "🫀",
  "周産期メンタルヘルス": "🧠",
  "婦人科基礎知識": "🩺",
};

export function getCategoryColor(category: string): string {
  return (
    SPECIALIST_CATEGORY_COLORS[category as SpecialistCategory] ??
    GENERAL_CATEGORY_COLORS[category as GeneralCategory] ??
    "bg-gray-500/15 text-gray-400 border-gray-500/30"
  );
}

export function getCategoryIcon(category: string): string {
  return (
    SPECIALIST_CATEGORY_ICONS[category as SpecialistCategory] ??
    GENERAL_CATEGORY_ICONS[category as GeneralCategory] ??
    "📋"
  );
}
