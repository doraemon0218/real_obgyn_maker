export interface IshoLink {
  journal: string;
  label: string;
  url: string;
}

// ── URL builders ──────────────────────────────────────────────────────────────
// 検証済みvol/issue: https://webview.isho.jp/journal/toc/{ISSN}/{vol}/{no}
// 最新号（常に存在）: https://webview.isho.jp/journal/toc/current/{ISSN}
// DynaMed条件ページ: https://www.dynamed.com/condition/{slug}（要ログイン）

const isho = (
  journal: string,
  issn: string,
  vol: number,
  no: number,
  label: string,
): IshoLink => ({
  journal,
  label,
  url: `https://webview.isho.jp/journal/toc/${issn}/${vol}/${no}`,
});

const ishoCurrent = (journal: string, issn: string): IshoLink => ({
  journal,
  label: `${journal}（最新号目次）`,
  url: `https://webview.isho.jp/journal/toc/current/${issn}`,
});

const dm = (topic: string, slug: string): IshoLink => ({
  journal: "DynaMed",
  label: `DynaMed — ${topic}`,
  url: `https://www.dynamed.com/condition/${slug}`,
});

// ── 正しいISSN（印刷版）──────────────────────────────────────────────────────
// 産婦人科の実際:  0558-4728 → 05584728  ※ 0370-8446 は誤り
// 産科と婦人科:    0386-9792 → 03869792
// 臨床婦人科産科:  0386-9865 → 03869865  ※ 0386-9555 は誤り
// 周産期医学:      0386-9881 → 03869881  ※ 0385-1842 は誤り
// INTENSIVIST:    1883-4833 → 18834833
// Hospitalist:    2188-0409 → 21880409
// 総合診療:        2188-8051 → 21888051

// ── 検証済み特集号（実際にアクセスして内容を確認済み）──────────────────────
// ─ 産婦人科の実際 (OA)
//   73/4 (2024-04): "世界の潮流についていこう！婦人科がん診療2024"
//                   → 子宮頸癌・体癌・卵巣癌（手術・薬物療法）
//   74/3 (2025-03): "産婦人科医が知っておくべき疼痛管理のコツ"
//                   → 無痛分娩・帝王切開術後鎮痛・腹腔鏡手術後鎮痛
//   74/5 (2025-05): "発展する子宮鏡Ⅰ―レゼクトスコープ手術の神髄"
//                   → 子宮鏡手術
//   74/10(2025-10): "子宮頸がん予防の最前線"
//                   → HPVワクチン・HPV検査・CIN

// ─ 産科と婦人科 (SF)
//   89/7 (2022-07): "産科診療の進む道―診療ガイドラインの先にあるもの"
//                   → 妊娠高血圧症候群・切迫早産・多胎・産後出血
//   91/1 (2024-01): "産婦人科診療ガイドライン婦人科外来編2023改訂のポイント"
//                   → 骨盤臓器脱・HRT・月経前症候群・避妊・HPV
//   91/2 (2024-02): "産婦人科診療ガイドライン産科編2023改訂のポイント"
//                   → HDP・早産・胎盤異常・帝王切開・TOLAC
//   91/3 (2024-03): "婦人科がん化学療法の進化―最適レジメンと管理を考える"
//                   → 子宮頸癌・体癌・卵巣癌の化学療法
//   92/1 (2025-01): "避妊と人工妊娠中絶 up-to-date"
//                   → 母体保護法・緊急避妊・倫理

// ─ 臨床婦人科産科 (RJ)
//   78/4 (2024-04): "産婦人科医のための緊急対応サバイバルブック"
//                   → 産婦人科救急全般（産科・婦人科・周術期急変）
//   79/2 (2025-03): "分娩管理のABC―入院から産褥まで"
//                   → 前期破水・分娩誘発・CTG・産後出血

// ─ 周産期医学 (PM)
//   54/2 (2024-02): "研修医・新人助産師教育の必修知識 産科編"
//                   → 切迫早産・FGR・多胎・GDM・HDP・産科危機的出血

// ─ INTENSIVIST (IV)
//    8/2 (2016-04): "産科ICU"
//                   → 羊水塞栓症・産科DIC・子癇・心肺蘇生・合併症妊娠

// ─ 総合診療 (G)
//   34/12(2024-12): "妊婦・褥婦が外来に来たらUpdate"
//                   → 妊婦への投薬・高血圧・糖尿病・メンタルヘルス（非専門医向け）

// ── ショートハンド（検証済み号）──────────────────────────────────────────────
// 産婦人科の実際
const OA = {
  gynOnco2024:  isho("産婦人科の実際", "05584728", 73, 4,  "産婦人科の実際 73/4 — 婦人科がん診療2024"),
  painMgmt:     isho("産婦人科の実際", "05584728", 74, 3,  "産婦人科の実際 74/3 — 疼痛管理（無痛分娩・帝王切開）"),
  hysteroscopy: isho("産婦人科の実際", "05584728", 74, 5,  "産婦人科の実際 74/5 — 子宮鏡手術"),
  hpvPrev:      isho("産婦人科の実際", "05584728", 74, 10, "産婦人科の実際 74/10 — 子宮頸がん予防・HPV"),
  current:      ishoCurrent("産婦人科の実際", "05584728"),
};
// 産科と婦人科
const SF = {
  obGl2023:     isho("産科と婦人科", "03869792", 89, 7,  "産科と婦人科 89/7 — HDP・早産・多胎・産後出血"),
  gynGl2023:    isho("産科と婦人科", "03869792", 91, 1,  "産科と婦人科 91/1 — 骨盤臓器脱・HRT・月経（婦人科外来GL）"),
  obGl2023rev:  isho("産科と婦人科", "03869792", 91, 2,  "産科と婦人科 91/2 — HDP・早産・帝王切開（産科GL改訂）"),
  gynOncoChemo: isho("産科と婦人科", "03869792", 91, 3,  "産科と婦人科 91/3 — 婦人科がん化学療法"),
  contraception:isho("産科と婦人科", "03869792", 92, 1,  "産科と婦人科 92/1 — 避妊・人工妊娠中絶・倫理"),
  current:      ishoCurrent("産科と婦人科", "03869792"),
};
// 臨床婦人科産科
const RJ = {
  emergency:    isho("臨床婦人科産科", "03869865", 78, 4, "臨床婦人科産科 78/4 — 産婦人科緊急対応"),
  laborMgmt:    isho("臨床婦人科産科", "03869865", 79, 2, "臨床婦人科産科 79/2 — 分娩管理ABC"),
  current:      ishoCurrent("臨床婦人科産科", "03869865"),
};
// 周産期医学
const PM = {
  training:     isho("周産期医学", "03869881", 54, 2, "周産期医学 54/2 — 研修医必修知識（早産・FGR・多胎・GDM・HDP）"),
  current:      ishoCurrent("周産期医学", "03869881"),
};
// INTENSIVIST
const IV = {
  obsICU:       isho("INTENSIVIST", "18834833", 8, 2, "INTENSIVIST 8/2 — 産科ICU（羊水塞栓症・産科DIC・子癇）"),
  current:      ishoCurrent("INTENSIVIST", "18834833"),
};
// Hospitalist
const H = {
  current:      ishoCurrent("Hospitalist", "21880409"),
};
// 総合診療
const G = {
  pregUpdate:   isho("総合診療", "21888051", 34, 12, "総合診療 34/12 — 妊婦・褥婦が外来に来たら（投薬・高血圧・メンタル）"),
  current:      ishoCurrent("総合診療", "21888051"),
};

// ── Tag → IshoLink mapping ────────────────────────────────────────────────────
const TAG_LINKS: Record<string, IshoLink[]> = {

  // ■ 正常産科
  "正常妊娠":         [SF.obGl2023rev, dm("正常妊娠管理", "prenatal-care")],
  "妊婦健診":         [SF.obGl2023rev, dm("妊婦健診", "prenatal-care")],
  "分娩管理":         [RJ.laborMgmt,   dm("正常分娩", "normal-labor-and-delivery")],
  "産褥管理":         [RJ.laborMgmt,   dm("産褥管理", "postpartum-care")],
  "胎児評価":         [PM.training,    dm("胎児モニタリング", "fetal-monitoring")],
  "NST":              [PM.training,    dm("胎児心拍モニタリング", "fetal-monitoring")],
  "胎位":             [SF.obGl2023rev, dm("骨盤位", "breech-presentation")],
  "骨盤位":           [SF.obGl2023rev, dm("骨盤位", "breech-presentation")],
  "帝王切開":         [SF.obGl2023rev, dm("帝王切開", "cesarean-delivery")],
  "TOLAC":            [SF.obGl2023rev, dm("TOLAC", "vaginal-birth-after-cesarean-vbac")],
  "会陰裂傷":         [RJ.laborMgmt,   dm("分娩外傷", "obstetric-lacerations")],

  // ■ 異常産科・周産期
  "妊娠高血圧症候群": [SF.obGl2023rev, dm("妊娠高血圧症候群", "hypertensive-disorders-of-pregnancy")],
  "HDP":              [SF.obGl2023rev, dm("妊娠高血圧症候群", "hypertensive-disorders-of-pregnancy")],
  "子癇":             [IV.obsICU,      dm("子癇", "eclampsia")],
  "HELLP症候群":      [IV.obsICU,      dm("HELLP症候群", "hellp-syndrome")],
  "前置胎盤":         [SF.obGl2023rev, dm("前置胎盤", "placenta-previa")],
  "癒着胎盤":         [SF.obGl2023rev, dm("癒着胎盤スペクトラム", "placenta-accreta-spectrum")],
  "常位胎盤早期剥離": [SF.obGl2023rev, dm("胎盤早期剥離", "abruptio-placentae")],
  "切迫早産":         [PM.training,    dm("切迫早産", "preterm-labor")],
  "早産":             [SF.obGl2023,    dm("早産", "preterm-birth")],
  "子宮頸管無力症":   [SF.obGl2023rev, dm("子宮頸管無力症", "cervical-insufficiency")],
  "PPROM":            [RJ.laborMgmt,   dm("前期破水", "premature-rupture-of-membranes")],
  "胎児機能不全":     [PM.training,    dm("胎児機能不全", "fetal-distress")],
  "FGR":              [PM.training,    dm("胎児発育不全", "fetal-growth-restriction")],
  "妊娠糖尿病":       [PM.training,    dm("妊娠糖尿病", "gestational-diabetes-mellitus")],
  "GDM":              [PM.training,    dm("妊娠糖尿病", "gestational-diabetes-mellitus")],
  "多胎妊娠":         [PM.training,    dm("多胎妊娠", "multiple-gestation")],
  "TTTS":             [PM.training,    dm("双胎間輸血症候群", "twin-to-twin-transfusion-syndrome")],
  "産科DIC":          [IV.obsICU,      dm("播種性血管内凝固", "disseminated-intravascular-coagulation")],

  // ■ 婦人科腫瘍
  "子宮頸癌":         [OA.gynOnco2024, dm("子宮頸癌", "cervical-cancer")],
  "子宮体癌":         [OA.gynOnco2024, dm("子宮体癌", "endometrial-cancer")],
  "卵巣腫瘍":         [OA.gynOnco2024, dm("卵巣癌", "ovarian-cancer")],
  "卵巣癌":           [OA.gynOnco2024, dm("卵巣癌", "ovarian-cancer")],
  "子宮筋腫":         [SF.gynGl2023,   dm("子宮筋腫", "uterine-fibroids")],
  "絨毛性疾患":       [SF.gynOncoChemo,dm("絨毛性疾患", "gestational-trophoblastic-disease")],
  "絨毛癌":           [SF.gynOncoChemo,dm("絨毛癌", "gestational-trophoblastic-neoplasia")],
  "外陰癌":           [OA.gynOnco2024, dm("外陰癌", "vulvar-cancer")],
  "腟癌":             [OA.gynOnco2024, dm("腟癌", "vaginal-cancer")],
  "BRCA":             [OA.gynOnco2024, dm("遺伝性乳癌卵巣癌症候群", "hereditary-breast-and-ovarian-cancer-syndrome")],
  "Lynch症候群":      [OA.gynOnco2024, dm("Lynch症候群", "lynch-syndrome")],
  "HPV":              [OA.hpvPrev,     dm("HPV感染", "human-papillomavirus-hpv-infection")],
  "子宮頸部CIN":      [OA.hpvPrev,     dm("子宮頸部異形成", "cervical-dysplasia")],

  // ■ 生殖内分泌・不妊
  "PCOS":                 [SF.gynGl2023,  dm("多嚢胞性卵巣症候群", "polycystic-ovary-syndrome-pcos")],
  "多嚢胞性卵巣症候群":  [SF.gynGl2023,  dm("多嚢胞性卵巣症候群", "polycystic-ovary-syndrome-pcos")],
  "子宮内膜症":           [SF.gynGl2023,  dm("子宮内膜症", "endometriosis")],
  "不妊治療":             [SF.current,    dm("不妊症", "female-infertility")],
  "ART":                  [SF.current,    dm("体外受精", "in-vitro-fertilization")],
  "体外受精":             [SF.current,    dm("体外受精", "in-vitro-fertilization")],
  "卵巣過剰刺激症候群":  [SF.current,    dm("OHSS", "ovarian-hyperstimulation-syndrome")],
  "OHSS":                 [SF.current,    dm("OHSS", "ovarian-hyperstimulation-syndrome")],
  "更年期障害":           [SF.gynGl2023,  dm("更年期", "menopause")],
  "HRT":                  [SF.gynGl2023,  dm("ホルモン補充療法", "hormone-therapy-for-menopause")],
  "ホルモン補充療法":     [SF.gynGl2023,  dm("ホルモン補充療法", "hormone-therapy-for-menopause")],
  "無月経":               [SF.gynGl2023,  dm("無月経", "amenorrhea")],
  "月経異常":             [SF.gynGl2023,  dm("月経異常", "abnormal-uterine-bleeding")],
  "習慣流産":             [SF.obGl2023,   dm("不育症", "recurrent-pregnancy-loss")],
  "不育症":               [SF.obGl2023,   dm("不育症", "recurrent-pregnancy-loss")],

  // ■ 女性骨盤底
  "骨盤臓器脱":           [SF.gynGl2023,  dm("骨盤臓器脱", "pelvic-organ-prolapse")],
  "腹圧性尿失禁":         [SF.gynGl2023,  dm("腹圧性尿失禁", "stress-urinary-incontinence")],
  "尿失禁":               [SF.gynGl2023,  dm("尿失禁", "urinary-incontinence-in-women")],
  "過活動膀胱":           [SF.gynGl2023,  dm("過活動膀胱", "overactive-bladder")],
  "骨盤底":               [SF.gynGl2023,  dm("骨盤臓器脱", "pelvic-organ-prolapse")],
  "TVT":                  [SF.gynGl2023,  dm("腹圧性尿失禁", "stress-urinary-incontinence")],
  "ペッサリー":           [SF.gynGl2023,  dm("骨盤臓器脱", "pelvic-organ-prolapse")],

  // ■ 産婦人科救急
  "異所性妊娠":           [RJ.emergency,  dm("子宮外妊娠", "ectopic-pregnancy")],
  "子宮外妊娠":           [RJ.emergency,  dm("子宮外妊娠", "ectopic-pregnancy")],
  "卵巣茎捻転":           [RJ.emergency,  dm("卵巣茎捻転", "ovarian-torsion")],
  "卵巣嚢腫破裂":         [RJ.emergency,  dm("卵巣嚢腫", "ovarian-cyst")],
  "産後出血":             [RJ.laborMgmt,  dm("産後出血", "postpartum-hemorrhage")],
  "弛緩出血":             [RJ.laborMgmt,  dm("産後出血", "postpartum-hemorrhage")],
  "羊水塞栓症":           [IV.obsICU,     dm("羊水塞栓症", "amniotic-fluid-embolism")],
  "子宮破裂":             [RJ.emergency,  dm("子宮破裂", "uterine-rupture")],

  // ■ 薬理・手術
  "子宮収縮薬":           [OA.painMgmt,   PM.training],
  "オキシトシン":         [RJ.laborMgmt,  PM.training],
  "子宮鏡":               [OA.hysteroscopy,RJ.current],
  "腹腔鏡":               [RJ.current,    SF.current],
  "硫酸マグネシウム":     [PM.training,   SF.obGl2023],
  "リトドリン":           [PM.training,   SF.obGl2023],
  "無痛分娩":             [OA.painMgmt,   RJ.laborMgmt],

  // ■ 倫理・法規
  "母体保護法":           [SF.contraception, SF.gynGl2023],
  "出生前診断":           [SF.obGl2023rev,   dm("出生前遺伝子検査", "prenatal-genetic-testing")],
  "NIPT":                 [SF.obGl2023rev,   dm("出生前遺伝子検査", "prenatal-genetic-testing")],
  "生殖補助医療":         [SF.gynGl2023,     SF.current],

  // ■ 非産婦人科医向け（General mode）
  "妊婦投薬":             [G.pregUpdate,  dm("妊娠中の薬物療法", "medications-in-pregnancy")],
  "授乳と薬剤":           [G.pregUpdate,  dm("授乳と薬物療法", "medications-and-breastfeeding")],
  "妊娠と薬":             [G.pregUpdate,  dm("妊娠中の薬物療法", "medications-in-pregnancy")],
  "催奇形性":             [G.pregUpdate,  dm("妊娠中の薬物療法", "medications-in-pregnancy")],
  "妊娠と高血圧":         [G.pregUpdate,  dm("妊娠高血圧症候群", "hypertensive-disorders-of-pregnancy")],
  "合併症妊娠":           [G.pregUpdate,  IV.obsICU],
  "妊娠と甲状腺":         [G.pregUpdate,  dm("甲状腺疾患と妊娠", "thyroid-disease-in-pregnancy")],
  "妊娠と心疾患":         [IV.obsICU,     dm("心疾患合併妊娠", "cardiac-disease-in-pregnancy")],
  "妊娠と自己免疫":       [G.pregUpdate,  dm("自己免疫疾患と妊娠", "autoimmune-diseases-in-pregnancy")],
  "産後うつ":             [G.pregUpdate,  dm("産後うつ", "postpartum-depression")],
  "周産期うつ":           [G.pregUpdate,  dm("産後うつ", "postpartum-depression")],
  "エジンバラ産後うつ質問票": [G.pregUpdate, dm("産後うつ", "postpartum-depression")],
  "EPDS":                 [G.pregUpdate,  dm("産後うつ", "postpartum-depression")],
  "妊娠中の精神疾患":     [G.pregUpdate,  dm("妊娠中の精神疾患", "psychiatric-disorders-in-pregnancy")],
  "卵巣腫瘍マーカー":     [SF.gynGl2023,  dm("卵巣癌スクリーニング", "ovarian-cancer-screening")],
  "CA125":                [SF.gynGl2023,  dm("卵巣癌スクリーニング", "ovarian-cancer-screening")],
  "婦人科検診":           [SF.gynGl2023,  dm("子宮頸癌検診", "cervical-cancer-screening")],
  "子宮頸がん検診":       [SF.gynGl2023,  dm("子宮頸癌検診", "cervical-cancer-screening")],
};

// ── Category → fallback links ─────────────────────────────────────────────────
const CATEGORY_LINKS: Record<string, IshoLink[]> = {
  // Specialist
  "正常産科":           [SF.obGl2023rev, RJ.laborMgmt],
  "異常産科・周産期":   [PM.training,    SF.obGl2023],
  "婦人科腫瘍":         [OA.gynOnco2024, SF.gynOncoChemo],
  "生殖内分泌・不妊":   [SF.gynGl2023,   SF.current],
  "女性骨盤底":         [SF.gynGl2023,   dm("骨盤臓器脱", "pelvic-organ-prolapse")],
  "産婦人科救急":       [RJ.emergency,   IV.obsICU],
  "薬理・手術":         [OA.painMgmt,    RJ.current],
  "倫理・法規":         [SF.contraception, SF.gynGl2023],
  // General
  "産婦人科救急対応":   [G.pregUpdate,   IV.obsICU],
  "妊娠と薬剤":         [G.pregUpdate,   dm("妊娠中の薬物療法", "medications-in-pregnancy")],
  "合併症妊娠":         [G.pregUpdate,   IV.obsICU],
  "周産期メンタルヘルス": [G.pregUpdate, dm("産後うつ", "postpartum-depression")],
  "婦人科基礎知識":     [SF.gynGl2023,   dm("婦人科疾患スクリーニング", "gynecologic-screening")],
};

export function getIshoLinks(tags: string[], category: string): IshoLink[] {
  for (const tag of tags) {
    const links = TAG_LINKS[tag];
    if (links && links.length > 0) return links.slice(0, 2);
  }
  return (CATEGORY_LINKS[category] ?? []).slice(0, 2);
}
