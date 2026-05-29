"use client";

import { useState } from "react";
import { ChevronDown, MessageSquare, User } from "lucide-react";
import type { Application } from "@/lib/data/applications";

const statusConfig: Record<string, { label: string; color: string }> = {
  applied: { label: "応募済み", color: "bg-gray-100 text-gray-600" },
  reviewing: { label: "書類選考中", color: "bg-yellow-100 text-yellow-700" },
  interview: { label: "面接", color: "bg-blue-100 text-blue-700" },
  final: { label: "最終選考", color: "bg-purple-100 text-purple-700" },
  selected: { label: "採用", color: "bg-green-100 text-green-700" },
  rejected: { label: "不採用", color: "bg-red-100 text-red-700" },
};

function sourceLabel(source: string) {
  return source === "navi" ? "スカラシップナビ" : "ScholarLink";
}

export function ApplicantsTable({ applicants }: { applicants: Application[] }) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <tbody className="divide-y divide-gray-50">
      {applicants.map((a) => {
        const status = statusConfig[a.status] ?? statusConfig.applied;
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
                    {a.applicantName[0]}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-900">{a.applicantName}</div>
                    <div className="text-xs text-gray-400">
                      <span className={`inline-flex items-center text-[10px] font-medium px-1.5 py-0.5 rounded-full ${a.source === "navi" ? "bg-indigo-50 text-indigo-600" : "bg-purple-50 text-purple-600"}`}>
                        {sourceLabel(a.source)} 経由
                      </span>
                    </div>
                  </div>
                </div>
              </td>
              <td className="px-4 py-4 text-sm text-gray-600 max-w-40">
                <div className="truncate">{a.scholarshipName}</div>
              </td>
              <td className="px-4 py-4">
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${status.color}`}>
                  {status.label}
                </span>
              </td>
              <td className="px-4 py-4 text-sm text-gray-500">{a.appliedAt ?? "-"}</td>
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
                <td colSpan={5} className="bg-purple-50/30 px-5 py-4">
                  <div className="grid grid-cols-3 gap-6">
                    <div>
                      <div className="text-xs font-semibold text-gray-500 mb-1">奨学金</div>
                      <div className="text-sm text-gray-700">{a.scholarshipName}</div>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-gray-500 mb-1">応募経由</div>
                      <div className="text-sm text-gray-700">{sourceLabel(a.source)}</div>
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
  );
}
