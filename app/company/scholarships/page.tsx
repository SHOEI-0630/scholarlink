import { Award, Plus, Edit, Eye, Users, Calendar, ToggleLeft, BarChart3 } from "lucide-react";

const scholarships = [
  {
    id: "1",
    name: "未来テック奨学プログラム 2026",
    amount: "月額5万円",
    applicants: 23,
    selected: 0,
    status: "active",
    deadline: "2026-06-30",
    start: "2026-04-01",
    description: "理工系・情報系学生を対象とした奨学金プログラム",
  },
  {
    id: "2",
    name: "エンジニア育成奨学金 2026",
    amount: "月額7万円",
    applicants: 11,
    selected: 2,
    status: "active",
    deadline: "2026-08-31",
    start: "2026-06-01",
    description: "ソフトウェアエンジニアを目指す学生への奨学金",
  },
  {
    id: "3",
    name: "デザイン人材奨学プログラム",
    amount: "月額4万円",
    applicants: 0,
    selected: 0,
    status: "draft",
    deadline: "2026-10-31",
    start: "2026-07-01",
    description: "UI/UXデザインを学ぶ学生の支援",
  },
  {
    id: "4",
    name: "未来テック奨学プログラム 2025",
    amount: "月額5万円",
    applicants: 34,
    selected: 3,
    status: "closed",
    deadline: "2025-06-30",
    start: "2025-04-01",
    description: "理工系・情報系学生を対象とした奨学金プログラム（2025年度）",
  },
];

const statusConfig = {
  active: { label: "募集中", color: "bg-green-100 text-green-700" },
  draft: { label: "下書き", color: "bg-yellow-100 text-yellow-700" },
  closed: { label: "終了", color: "bg-gray-100 text-gray-600" },
};

export default function CompanyScholarshipsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">奨学金管理</h1>
          <p className="text-gray-500 text-sm mt-1">あなたの会社の奨学金プログラム</p>
        </div>
        <button className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
          <Plus className="w-4 h-4" />
          新規奨学金を作成
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "全プログラム数", value: scholarships.length },
          { label: "募集中", value: scholarships.filter((s) => s.status === "active").length },
          { label: "総応募者数", value: scholarships.reduce((a, s) => a + s.applicants, 0) },
          { label: "受給者総数", value: scholarships.reduce((a, s) => a + s.selected, 0) },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl border border-gray-100 p-4 text-center">
            <div className="text-2xl font-bold text-purple-700">{stat.value}</div>
            <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Cards */}
      <div className="space-y-4">
        {scholarships.map((s) => {
          const status = statusConfig[s.status as keyof typeof statusConfig];
          return (
            <div key={s.id} className="bg-white rounded-xl border border-gray-100 hover:shadow-md transition-shadow overflow-hidden">
              <div className="px-6 py-5 flex items-start gap-4">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Award className="w-6 h-6 text-purple-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-gray-900">{s.name}</h3>
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${status.color}`}>{status.label}</span>
                      </div>
                      <p className="text-sm text-gray-500 mt-1">{s.description}</p>
                    </div>
                    <span className="text-lg font-bold text-purple-700 flex-shrink-0">{s.amount}</span>
                  </div>

                  <div className="mt-3 flex items-center gap-6 text-sm text-gray-500">
                    <div className="flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-gray-400" />
                      応募者 <span className="font-semibold text-gray-700">{s.applicants}名</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Award className="w-4 h-4 text-gray-400" />
                      採用済み <span className="font-semibold text-gray-700">{s.selected}名</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      締切 {s.deadline}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button className="flex items-center gap-1.5 text-xs text-gray-600 border border-gray-200 hover:border-indigo-300 hover:text-indigo-600 px-3 py-1.5 rounded-lg transition-colors">
                    <BarChart3 className="w-3.5 h-3.5" />
                    分析
                  </button>
                  <button className="flex items-center gap-1.5 text-xs text-gray-600 border border-gray-200 hover:border-purple-300 hover:text-purple-600 px-3 py-1.5 rounded-lg transition-colors">
                    <Eye className="w-3.5 h-3.5" />
                    応募者
                  </button>
                  <button className="flex items-center gap-1.5 text-xs text-gray-600 border border-gray-200 hover:border-gray-400 px-3 py-1.5 rounded-lg transition-colors">
                    <Edit className="w-3.5 h-3.5" />
                    編集
                  </button>
                  {s.status === "active" && (
                    <button className="flex items-center gap-1.5 text-xs text-orange-600 border border-orange-200 hover:bg-orange-50 px-3 py-1.5 rounded-lg transition-colors">
                      <ToggleLeft className="w-3.5 h-3.5" />
                      締切
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
