"use client";

import Link from "next/link";
import { useState } from "react";
import { GraduationCap, MessageSquare } from "lucide-react";
import { sentScouts, statusConfig, type ScoutStatus } from "@/lib/data/scouts";

const filters: { key: "all" | ScoutStatus; label: string }[] = [
  { key: "all", label: "すべて" },
  { key: "sent", label: "送信済み" },
  { key: "opened", label: "開封" },
  { key: "replied", label: "返信あり" },
  { key: "meeting", label: "面談調整中" },
  { key: "accepted", label: "面談承諾" },
  { key: "declined", label: "見送り" },
];

export default function ScoutsSentPage() {
  const [filter, setFilter] = useState<"all" | ScoutStatus>("all");

  const filtered = filter === "all" ? sentScouts : sentScouts.filter((s) => s.status === filter);

  return (
    <div className="space-y-5">
      {/* フィルタ */}
      <div className="flex flex-wrap items-center gap-1.5">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`text-xs font-medium px-3 py-1.5 rounded-lg transition-colors ${
              filter === f.key ? "bg-purple-100 text-purple-700" : "text-gray-500 hover:bg-gray-100"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* テーブル */}
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left text-xs font-semibold text-gray-500 px-6 py-3">候補者</th>
                <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">募集ポジション</th>
                <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">送信日</th>
                <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">ステータス</th>
                <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((s) => {
                const status = statusConfig[s.status];
                return (
                  <tr key={s.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                          {s.name[0]}
                        </div>
                        <div>
                          <Link href={`/company/scouts/${s.candidateId}`} className="text-sm font-medium text-gray-900 hover:text-purple-700">
                            {s.name}
                          </Link>
                          <div className="text-xs text-gray-400 flex items-center gap-1">
                            <GraduationCap className="w-3 h-3" />
                            {s.university}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-700">{s.role}</td>
                    <td className="px-4 py-4 text-sm text-gray-500">{s.sentAt}</td>
                    <td className="px-4 py-4">
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${status.color}`}>
                        {status.label}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <button className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-600 border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors">
                        <MessageSquare className="w-3.5 h-3.5" />
                        やり取り
                      </button>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-sm text-gray-400">
                    該当するスカウトがありません
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
