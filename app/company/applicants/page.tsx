"use client";

import { useState } from "react";
import { Search, Filter, ChevronDown, MessageSquare, User } from "lucide-react";

const applicants = [
  { id: "1", name: "田中 花子", university: "東京大学", faculty: "工学部 情報科学科", grade: "学部3年", gpa: "3.8", scholarship: "未来テック奨学プログラム 2026", status: "reviewing", appliedAt: "2026-05-10", major: "情報工学", skills: ["Python", "機械学習", "React"] },
  { id: "2", name: "佐藤 健二", university: "東京工業大学", faculty: "情報理工学院", grade: "修士1年", gpa: "3.9", scholarship: "未来テック奨学プログラム 2026", status: "interview", appliedAt: "2026-05-08", major: "人工知能", skills: ["C++", "TensorFlow", "Linux"] },
  { id: "3", name: "山田 美穂", university: "慶應義塾大学", faculty: "理工学部 情報工学科", grade: "学部4年", gpa: "3.6", scholarship: "未来テック奨学プログラム 2026", status: "applied", appliedAt: "2026-05-20", major: "情報システム", skills: ["Java", "AWS", "Docker"] },
  { id: "4", name: "鈴木 大輔", university: "早稲田大学", faculty: "基幹理工学部", grade: "学部3年", gpa: "3.7", scholarship: "エンジニア育成奨学金 2026", status: "reviewing", appliedAt: "2026-05-15", major: "電子情報通信", skills: ["JavaScript", "Vue.js", "Node.js"] },
  { id: "5", name: "伊藤 結衣", university: "大阪大学", faculty: "工学部 電子情報工学科", grade: "博士1年", gpa: "4.0", scholarship: "エンジニア育成奨学金 2026", status: "final", appliedAt: "2026-05-12", major: "ロボット工学", skills: ["ROS", "C++", "MATLAB"] },
];

const statusConfig: Record<string, { label: string; color: string }> = {
  applied: { label: "応募済み", color: "bg-gray-100 text-gray-600" },
  reviewing: { label: "書類選考中", color: "bg-yellow-100 text-yellow-700" },
  interview: { label: "面接", color: "bg-blue-100 text-blue-700" },
  final: { label: "最終選考", color: "bg-purple-100 text-purple-700" },
  selected: { label: "採用", color: "bg-green-100 text-green-700" },
  rejected: { label: "不採用", color: "bg-red-100 text-red-700" },
};

export default function CompanyApplicantsPage() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">応募者管理</h1>
          <p className="text-gray-500 text-sm mt-1">全{applicants.length}名の応募者</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-100 p-4 flex items-center gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="氏名・大学名で検索..."
            className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
        <select className="text-sm border border-gray-200 rounded-lg px-3 py-2 text-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500">
          <option>奨学金: すべて</option>
          <option>未来テック奨学プログラム 2026</option>
          <option>エンジニア育成奨学金 2026</option>
        </select>
        <select className="text-sm border border-gray-200 rounded-lg px-3 py-2 text-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500">
          <option>ステータス: すべて</option>
          <option>応募済み</option>
          <option>書類選考中</option>
          <option>面接</option>
          <option>最終選考</option>
        </select>
        <button className="flex items-center gap-2 text-sm text-gray-600 border border-gray-200 px-3 py-2 rounded-lg hover:bg-gray-50">
          <Filter className="w-4 h-4" />
          絞り込み
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="text-left text-xs font-semibold text-gray-500 px-5 py-3">応募者</th>
              <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">奨学金</th>
              <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">GPA</th>
              <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">ステータス</th>
              <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">応募日</th>
              <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {applicants.map((a) => {
              const status = statusConfig[a.status];
              const isExpanded = expandedId === a.id;
              return (
                <>
                  <tr
                    key={a.id}
                    className="hover:bg-gray-50/50 transition-colors cursor-pointer"
                    onClick={() => setExpandedId(isExpanded ? null : a.id)}
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-gradient-to-br from-purple-100 to-indigo-100 rounded-full flex items-center justify-center text-purple-600 font-bold text-sm">
                          {a.name[0]}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">{a.name}</div>
                          <div className="text-xs text-gray-400">{a.university} · {a.grade}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-600 max-w-40">
                      <div className="truncate">{a.scholarship}</div>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`text-sm font-semibold ${parseFloat(a.gpa) >= 3.8 ? "text-green-700" : "text-gray-700"}`}>
                        {a.gpa}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${status.color}`}>
                        {status.label}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-500">{a.appliedAt}</td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={(e) => e.stopPropagation()}
                          className="p-1.5 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                        >
                          <User className="w-4 h-4" />
                        </button>
                        <button
                          onClick={(e) => e.stopPropagation()}
                          className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                        >
                          <MessageSquare className="w-4 h-4" />
                        </button>
                        <button onClick={(e) => e.stopPropagation()} className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg">
                          <ChevronDown className={`w-4 h-4 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
                        </button>
                      </div>
                    </td>
                  </tr>
                  {isExpanded && (
                    <tr key={`${a.id}-expand`}>
                      <td colSpan={6} className="bg-purple-50/30 px-5 py-4">
                        <div className="grid grid-cols-4 gap-6">
                          <div>
                            <div className="text-xs font-semibold text-gray-500 mb-1">学籍情報</div>
                            <div className="text-sm text-gray-700">{a.university}</div>
                            <div className="text-sm text-gray-700">{a.faculty}</div>
                            <div className="text-sm text-gray-700">{a.grade}</div>
                          </div>
                          <div>
                            <div className="text-xs font-semibold text-gray-500 mb-1">専攻</div>
                            <div className="text-sm text-gray-700">{a.major}</div>
                          </div>
                          <div>
                            <div className="text-xs font-semibold text-gray-500 mb-2">スキル</div>
                            <div className="flex flex-wrap gap-1">
                              {a.skills.map((skill) => (
                                <span key={skill} className="text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full">{skill}</span>
                              ))}
                            </div>
                          </div>
                          <div className="flex flex-col gap-2">
                            <select
                              className="text-xs border border-gray-300 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-purple-500"
                              defaultValue={a.status}
                            >
                              {Object.entries(statusConfig).map(([value, { label }]) => (
                                <option key={value} value={value}>{label}</option>
                              ))}
                            </select>
                            <button className="text-xs bg-purple-600 hover:bg-purple-700 text-white px-3 py-1.5 rounded-lg font-medium transition-colors">
                              ステータスを更新
                            </button>
                            <button className="text-xs bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 px-3 py-1.5 rounded-lg font-medium transition-colors">
                              メッセージを送る
                            </button>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
