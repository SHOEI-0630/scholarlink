"use client";

import { useState } from "react";
import { Search, Filter, ChevronDown, ChevronUp, Clock, CheckCircle, XCircle, AlertCircle } from "lucide-react";
import type { Application } from "@/lib/data/applications";

const statusConfig = {
  applied: { label: "応募済み", color: "bg-gray-100 text-gray-600", icon: <Clock className="w-3 h-3" /> },
  reviewing: { label: "書類選考中", color: "bg-yellow-100 text-yellow-700", icon: <AlertCircle className="w-3 h-3" /> },
  interview: { label: "面接", color: "bg-blue-100 text-blue-700", icon: <AlertCircle className="w-3 h-3" /> },
  final: { label: "最終選考", color: "bg-purple-100 text-purple-700", icon: <AlertCircle className="w-3 h-3" /> },
  selected: { label: "採用", color: "bg-green-100 text-green-700", icon: <CheckCircle className="w-3 h-3" /> },
  rejected: { label: "不採用", color: "bg-red-100 text-red-700", icon: <XCircle className="w-3 h-3" /> },
};

const statusOptions = ["すべて", "applied", "reviewing", "interview", "final", "selected", "rejected"] as const;
const statusLabels: Record<string, string> = {
  すべて: "すべて",
  applied: "応募済み",
  reviewing: "書類選考中",
  interview: "面接",
  final: "最終選考",
  selected: "採用",
  rejected: "不採用",
};

function sourceLabel(source: string) {
  return source === "navi" ? "スカラシップナビ" : "ScholarLink";
}

export function ApplicationsView({ applications }: { applications: Application[] }) {
  const [filter, setFilter] = useState("すべて");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [editingStatus, setEditingStatus] = useState<string | null>(null);

  const filtered = filter === "すべて" ? applications : applications.filter((a) => a.status === filter);

  return (
    <>
      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-100 p-4 flex items-center gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="学生名・大学・奨学金で検索..."
            className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          {statusOptions.map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-colors ${
                filter === s ? "bg-indigo-100 text-indigo-700" : "text-gray-500 hover:bg-gray-100"
              }`}
            >
              {statusLabels[s]}
            </button>
          ))}
        </div>
        <button className="flex items-center gap-2 text-sm text-gray-600 border border-gray-200 px-3 py-2 rounded-lg hover:bg-gray-50">
          <Filter className="w-4 h-4" />
          詳細絞込
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left text-xs font-semibold text-gray-500 px-6 py-3">応募者</th>
                <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">奨学金</th>
                <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">ステータス</th>
                <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">応募日</th>
                <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((app) => {
                const status = statusConfig[app.status as keyof typeof statusConfig] ?? statusConfig.applied;
                const isExpanded = expandedId === app.id;
                return (
                  <>
                    <tr
                      key={app.id}
                      className="hover:bg-gray-50/50 transition-colors cursor-pointer"
                      onClick={() => setExpandedId(isExpanded ? null : app.id)}
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full flex items-center justify-center text-indigo-600 font-semibold text-sm">
                            {app.applicantName[0]}
                          </div>
                          <div>
                            <div className="text-sm font-medium text-gray-900">{app.applicantName}</div>
                            <div className="text-xs text-gray-400">
                              <span className={`inline-flex items-center text-[10px] font-medium px-1.5 py-0.5 rounded-full ${app.source === "navi" ? "bg-indigo-50 text-indigo-600" : "bg-purple-50 text-purple-600"}`}>
                                {sourceLabel(app.source)} 経由
                              </span>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="text-sm text-gray-800">{app.scholarshipName}</div>
                      </td>
                      <td className="px-4 py-4">
                        {editingStatus === app.id ? (
                          <select
                            className="text-xs border border-gray-300 rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            defaultValue={app.status}
                            onClick={(e) => e.stopPropagation()}
                            onBlur={() => setEditingStatus(null)}
                          >
                            {Object.entries(statusLabels).filter(([k]) => k !== "すべて").map(([value, label]) => (
                              <option key={value} value={value}>{label}</option>
                            ))}
                          </select>
                        ) : (
                          <span
                            className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full cursor-pointer hover:opacity-80 ${status.color}`}
                            onClick={(e) => { e.stopPropagation(); setEditingStatus(app.id); }}
                          >
                            {status.icon}
                            {status.label}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-500">{app.appliedAt ?? "-"}</td>
                      <td className="px-4 py-4">
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4 text-gray-400" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-gray-400" />
                        )}
                      </td>
                    </tr>
                    {isExpanded && (
                      <tr key={`${app.id}-detail`}>
                        <td colSpan={5} className="bg-indigo-50/30 px-6 py-4">
                          <div className="grid grid-cols-3 gap-6">
                            <div>
                              <div className="text-xs font-semibold text-gray-500 mb-1">奨学金詳細</div>
                              <div className="text-sm text-gray-700">{app.scholarshipName}</div>
                            </div>
                            <div>
                              <div className="text-xs font-semibold text-gray-500 mb-1">応募経由</div>
                              <div className="text-sm text-gray-700">{sourceLabel(app.source)}</div>
                            </div>
                            <div>
                              <div className="text-xs font-semibold text-gray-500 mb-1">応募日</div>
                              <div className="text-sm text-gray-600">{app.appliedAt ?? "-"}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 mt-4">
                            <button className="text-xs bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-lg font-medium transition-colors">
                              プロフィールを見る
                            </button>
                            <button className="text-xs bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 px-3 py-1.5 rounded-lg font-medium transition-colors">
                              メッセージを送る
                            </button>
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
    </>
  );
}
