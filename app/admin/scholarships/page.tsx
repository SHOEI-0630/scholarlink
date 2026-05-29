import { Award, Plus, Search, Filter, Building2, Calendar, Users, Edit, Eye, ToggleLeft } from "lucide-react";

const scholarships = [
  { id: "1", name: "未来テック奨学プログラム 2026", company: "株式会社未来テック", amount: "月額5万円", applicants: 23, status: "active", deadline: "2026-06-30", start: "2026-04-01" },
  { id: "2", name: "山田財団 理工学生奨学金", company: "山田財団", amount: "年額60万円", applicants: 18, status: "active", deadline: "2026-07-15", start: "2026-05-01" },
  { id: "3", name: "グローバル人材育成奨学金", company: "国際教育財団", amount: "月額8万円", applicants: 31, status: "active", deadline: "2026-06-15", start: "2026-03-01" },
  { id: "4", name: "STEM女性リーダー奨学金", company: "株式会社ダイバーシティ推進機構", amount: "月額6万円", applicants: 15, status: "active", deadline: "2026-08-01", start: "2026-04-01" },
  { id: "5", name: "AI人材育成奨学プログラム", company: "AI研究所", amount: "月額10万円", applicants: 8, status: "active", deadline: "2026-09-30", start: "2026-05-15" },
  { id: "6", name: "地方創生奨学金 2025", company: "地域振興財団", amount: "年額48万円", applicants: 42, status: "closed", deadline: "2025-12-31", start: "2025-09-01" },
  { id: "7", name: "文系学生特別奨学金", company: "文化振興会", amount: "月額4万円", applicants: 0, status: "draft", deadline: "2026-10-31", start: "2026-06-01" },
];

const statusConfig = {
  active: { label: "募集中", color: "bg-green-100 text-green-700" },
  closed: { label: "締切", color: "bg-gray-100 text-gray-600" },
  draft: { label: "下書き", color: "bg-yellow-100 text-yellow-700" },
};

export default function AdminScholarshipsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">奨学金管理</h1>
          <p className="text-gray-500 text-sm mt-1">全{scholarships.length}件の奨学金プログラム</p>
        </div>
        <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
          <Plus className="w-4 h-4" />
          新規奨学金
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-100 p-4 flex items-center gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="奨学金名・企業名で検索..."
            className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div className="flex items-center gap-2">
          {["すべて", "募集中", "下書き", "締切"].map((filter) => (
            <button
              key={filter}
              className={`text-sm px-3 py-1.5 rounded-lg font-medium transition-colors ${
                filter === "すべて" ? "bg-indigo-100 text-indigo-700" : "text-gray-500 hover:bg-gray-100"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
        <button className="flex items-center gap-2 text-sm text-gray-600 border border-gray-200 px-3 py-2 rounded-lg hover:bg-gray-50">
          <Filter className="w-4 h-4" />
          絞り込み
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left text-xs font-semibold text-gray-500 px-6 py-3">奨学金名</th>
                <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">提供企業</th>
                <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">金額</th>
                <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">応募者数</th>
                <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">締切日</th>
                <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">ステータス</th>
                <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {scholarships.map((s) => {
                const status = statusConfig[s.status as keyof typeof statusConfig];
                return (
                  <tr key={s.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
                          <Award className="w-4 h-4 text-indigo-600" />
                        </div>
                        <div className="text-sm font-medium text-gray-900">{s.name}</div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Building2 className="w-3.5 h-3.5 text-gray-400" />
                        {s.company}
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className="text-sm font-semibold text-gray-800">{s.amount}</span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-1.5 text-sm text-gray-600">
                        <Users className="w-3.5 h-3.5 text-gray-400" />
                        {s.applicants}名
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-1.5 text-sm text-gray-600">
                        <Calendar className="w-3.5 h-3.5 text-gray-400" />
                        {s.deadline}
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${status.color}`}>
                        {status.label}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-1">
                        <button className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-1.5 text-gray-400 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-colors">
                          <ToggleLeft className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
