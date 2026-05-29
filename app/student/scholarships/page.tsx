import { Search, Filter, Award, Building2, Calendar, ChevronRight, Bookmark, Star, DollarSign } from "lucide-react";

const scholarships = [
  {
    id: "1",
    name: "未来テック奨学プログラム 2026",
    company: "株式会社未来テック",
    amount: "月額5万円",
    description: "理工系・情報系学生を対象とした奨学金。プログラミングスキルと研究意欲を重視します。インターンシップ機会も提供。",
    requirements: "理工系・情報系専攻の学部2〜4年、修士1〜2年",
    deadline: "2026-06-30",
    daysLeft: 32,
    applicants: 23,
    category: "理工系",
    recommended: true,
    saved: false,
  },
  {
    id: "2",
    name: "山田財団 理工学生奨学金",
    company: "山田財団",
    amount: "年額60万円",
    description: "60年の歴史を持つ老舗財団による奨学金。基礎研究を支援し、将来の研究者・技術者を育成することを目的としています。",
    requirements: "国公立大学理工系学部・大学院生",
    deadline: "2026-07-15",
    daysLeft: 47,
    applicants: 18,
    category: "理工系",
    recommended: true,
    saved: true,
  },
  {
    id: "3",
    name: "グローバル人材育成奨学金",
    company: "国際教育財団",
    amount: "月額8万円",
    description: "海外留学・国際交流経験者を対象にした奨学金。グローバルビジネスで活躍できる人材の育成を支援します。",
    requirements: "学部・大学院生。TOEIC 750点以上または海外経験あり",
    deadline: "2026-06-15",
    daysLeft: 17,
    applicants: 31,
    category: "文理不問",
    recommended: false,
    saved: false,
  },
  {
    id: "4",
    name: "STEM女性リーダー奨学金",
    company: "株式会社ダイバーシティ推進機構",
    amount: "月額6万円",
    description: "理工系分野で活躍する女性リーダーを育成するための奨学金。メンタリングプログラムも提供。",
    requirements: "理工系専攻の女性学生（学部・大学院）",
    deadline: "2026-08-01",
    daysLeft: 64,
    applicants: 15,
    category: "理工系",
    recommended: false,
    saved: false,
  },
  {
    id: "5",
    name: "AI人材育成奨学プログラム",
    company: "AI研究所",
    amount: "月額10万円",
    description: "AI・機械学習・データサイエンス分野での研究・学習を支援。業界最高水準の月額給付で研究に集中できる環境を提供。",
    requirements: "大学院生（修士・博士課程）。AI関連研究に取り組んでいること",
    deadline: "2026-09-30",
    daysLeft: 124,
    applicants: 8,
    category: "AI・データ",
    recommended: true,
    saved: false,
  },
];

const categories = ["すべて", "理工系", "文理不問", "AI・データ", "人文系", "医療・生命科学"];

export default function StudentScholarshipsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">奨学金を探す</h1>
        <p className="text-gray-500 text-sm mt-1">あなたに合った奨学金を見つけましょう</p>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl border border-gray-100 p-4 space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="奨学金名・キーワードで検索..."
            className="w-full pl-10 pr-4 py-3 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`text-sm px-3 py-1.5 rounded-lg font-medium transition-colors ${
                cat === "すべて" ? "bg-indigo-100 text-indigo-700" : "text-gray-500 hover:bg-gray-100"
              }`}
            >
              {cat}
            </button>
          ))}
          <button className="ml-auto flex items-center gap-2 text-sm text-gray-600 border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50">
            <Filter className="w-4 h-4" />
            絞り込み
          </button>
        </div>
      </div>

      {/* Recommended section */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Star className="w-4 h-4 text-yellow-500" />
          <h2 className="font-semibold text-gray-900">あなたにおすすめ</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {scholarships.filter((s) => s.recommended).map((s) => (
            <ScholarshipCard key={s.id} scholarship={s} highlighted />
          ))}
        </div>
      </div>

      {/* All */}
      <div>
        <h2 className="font-semibold text-gray-900 mb-3">すべての奨学金</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {scholarships.map((s) => (
            <ScholarshipCard key={s.id} scholarship={s} highlighted={false} />
          ))}
        </div>
      </div>
    </div>
  );
}

function ScholarshipCard({ scholarship: s, highlighted }: { scholarship: typeof scholarships[0]; highlighted: boolean }) {
  return (
    <div className={`bg-white rounded-xl border overflow-hidden hover:shadow-md transition-all group ${highlighted ? "border-indigo-200 ring-1 ring-indigo-100" : "border-gray-100"}`}>
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
              <Award className="w-5 h-5 text-indigo-600" />
            </div>
            <div>
              <div className="text-xs text-gray-400 flex items-center gap-1">
                <Building2 className="w-3 h-3" />
                {s.company}
              </div>
              <h3 className="font-semibold text-gray-900 text-sm leading-tight mt-0.5">{s.name}</h3>
            </div>
          </div>
          <button className={`p-1.5 rounded-lg transition-colors ${s.saved ? "text-indigo-500 bg-indigo-50" : "text-gray-300 hover:text-gray-500 hover:bg-gray-50"}`}>
            <Bookmark className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-gray-500 leading-relaxed mb-3 line-clamp-2">{s.description}</p>

        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5 text-lg font-bold text-indigo-700">
            <DollarSign className="w-4 h-4" />
            {s.amount}
          </div>
          <span className="text-xs bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full font-medium">{s.category}</span>
        </div>

        <div className="flex items-center gap-3 text-xs text-gray-400 mb-4">
          <div className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            締切: {s.deadline}
          </div>
          <div className={`font-medium px-2 py-0.5 rounded-full ${
            s.daysLeft <= 14 ? "bg-red-100 text-red-700" :
            s.daysLeft <= 30 ? "bg-orange-100 text-orange-700" :
            "bg-gray-100 text-gray-600"
          }`}>
            残{s.daysLeft}日
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-400">{s.applicants}名が応募中</span>
          <button className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors">
            詳細・応募
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
