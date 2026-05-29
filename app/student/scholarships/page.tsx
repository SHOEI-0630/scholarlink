import { Search, Filter, Award, Building2, Calendar, ChevronRight, Bookmark, Star, DollarSign } from "lucide-react";
import { getScholarships, type Scholarship } from "@/lib/data/scholarships";

const categories = ["すべて", "理工系", "文理不問", "AI・データ", "人文系", "医療・生命科学"];

function daysUntil(deadline: string | null): number | null {
  if (!deadline) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(deadline);
  if (Number.isNaN(due.getTime())) return null;
  return Math.ceil((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

export default async function StudentScholarshipsPage() {
  const all = await getScholarships();
  // 学生のブラウズ画面: 募集中のものを表示。先頭をおすすめ扱い。
  const scholarships = all.filter((s) => s.status === "active");
  const recommended = scholarships.slice(0, 2);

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
          {recommended.map((s) => (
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

function ScholarshipCard({ scholarship: s, highlighted }: { scholarship: Scholarship; highlighted: boolean }) {
  const daysLeft = daysUntil(s.deadline);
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
                {s.organization}
              </div>
              <h3 className="font-semibold text-gray-900 text-sm leading-tight mt-0.5">{s.name}</h3>
            </div>
          </div>
          <button className="p-1.5 rounded-lg transition-colors text-gray-300 hover:text-gray-500 hover:bg-gray-50">
            <Bookmark className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-gray-500 leading-relaxed mb-3 line-clamp-2">{s.description}</p>

        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5 text-lg font-bold text-indigo-700">
            <DollarSign className="w-4 h-4" />
            {s.amount}
          </div>
          {s.organizationType && (
            <span className="text-xs bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full font-medium">{s.organizationType}</span>
          )}
        </div>

        <div className="flex items-center gap-3 text-xs text-gray-400 mb-4">
          <div className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            締切: {s.deadline ?? "未定"}
          </div>
          {daysLeft !== null && daysLeft >= 0 && (
            <div className={`font-medium px-2 py-0.5 rounded-full ${
              daysLeft <= 14 ? "bg-red-100 text-red-700" :
              daysLeft <= 30 ? "bg-orange-100 text-orange-700" :
              "bg-gray-100 text-gray-600"
            }`}>
              残{daysLeft}日
            </div>
          )}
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
