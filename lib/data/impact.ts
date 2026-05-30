// インパクト（効果可視化）のデモ用データ。
// Supabase接続後は activity reports / recipients の集計に置き換える。

export type ImpactHighlight = {
  id: string;
  author: string;
  university: string;
  tag: string;
  date: string;
  caption: string;
  imageCount: number;
};

export type ImpactData = {
  companyName: string;
  period: string;
  supportedStudents: number;
  reportSubmitted: number; // 活動報告を提出した受給者数
  reportsThisTerm: number; // 期間内の報告数
  needFollowUp: number;
  totalGranted: string; // 支援額（任意・表示用）
  monthly: { month: string; count: number }[];
  byField: { field: string; count: number; color: string }[];
  progress: { label: string; value: number; color: string }[];
  highlights: ImpactHighlight[];
};

export const impactData: ImpactData = {
  companyName: "株式会社未来テック",
  period: "2026年1月〜5月",
  supportedStudents: 12,
  reportSubmitted: 9,
  reportsThisTerm: 28,
  needFollowUp: 3,
  totalGranted: "¥3,600,000",
  monthly: [
    { month: "1月", count: 3 },
    { month: "2月", count: 5 },
    { month: "3月", count: 6 },
    { month: "4月", count: 7 },
    { month: "5月", count: 7 },
  ],
  byField: [
    { field: "研究成果", count: 9, color: "bg-indigo-500" },
    { field: "学会・イベント", count: 7, color: "bg-purple-500" },
    { field: "活動報告", count: 6, color: "bg-sky-500" },
    { field: "ボランティア", count: 4, color: "bg-emerald-500" },
    { field: "日常", count: 2, color: "bg-amber-500" },
  ],
  progress: [
    { label: "順調", value: 9, color: "bg-green-500" },
    { label: "要フォロー", value: 3, color: "bg-orange-500" },
  ],
  highlights: [
    {
      id: "1",
      author: "田中 花子",
      university: "東京大学 工学部 3年",
      tag: "学会・イベント",
      date: "2026-05-29",
      caption:
        "情報処理学会の全国大会で研究発表を行いました。学会参加を支援いただきありがとうございました。",
      imageCount: 2,
    },
    {
      id: "2",
      author: "山田 美穂",
      university: "慶應義塾大学 学部4年",
      tag: "ボランティア",
      date: "2026-05-25",
      caption: "地域の子ども向けプログラミング教室でボランティア講師を務めました。",
      imageCount: 3,
    },
    {
      id: "3",
      author: "佐藤 健二",
      university: "東京工業大学 修士1年",
      tag: "研究成果",
      date: "2026-05-27",
      caption: "研究室で進めているロボットアームの動作テストの様子です。引き続き取り組みます。",
      imageCount: 1,
    },
  ],
};

export function submissionRate(d: ImpactData): number {
  if (d.supportedStudents === 0) return 0;
  return Math.round((d.reportSubmitted / d.supportedStudents) * 100);
}
