"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, Filter, Send, GraduationCap, X, Award, Send as SendIcon, MailOpen, MessageSquare, CalendarCheck } from "lucide-react";
import { candidates, jobRoles, scoutTemplates, scoutMetrics, type Candidate } from "@/lib/data/scouts";

const grades = ["すべて", "学部3年", "学部4年", "修士1年", "修士2年", "博士1年"];
const roles = ["すべて", "ソフトウェアエンジニア", "機械学習エンジニア", "データサイエンティスト", "セキュリティエンジニア", "プロダクトデザイナー"];

export default function CompanyScoutsPage() {
  const [selected, setSelected] = useState<Candidate | null>(null);
  const [role, setRole] = useState(jobRoles[0]);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState<string[]>([]);

  const openScout = (c: Candidate) => {
    setSelected(c);
    setRole(jobRoles[0]);
    setMessage("");
  };

  const applyTemplate = (tplId: string) => {
    const tpl = scoutTemplates.find((t) => t.id === tplId);
    if (tpl && selected) {
      setMessage(tpl.body.replaceAll("{name}", selected.name));
      setRole(tpl.role);
    }
  };

  const sendScout = () => {
    if (selected) {
      setSent((prev) => [...prev, selected.id]);
      setSelected(null);
    }
  };

  const metrics = [
    { label: "今月の送信", value: scoutMetrics.sent, icon: SendIcon, color: "bg-purple-50 text-purple-600" },
    { label: "開封率", value: `${Math.round((scoutMetrics.opened / scoutMetrics.sent) * 100)}%`, icon: MailOpen, color: "bg-blue-50 text-blue-600" },
    { label: "返信率", value: `${Math.round((scoutMetrics.replied / scoutMetrics.sent) * 100)}%`, icon: MessageSquare, color: "bg-indigo-50 text-indigo-600" },
    { label: "面談化", value: scoutMetrics.meeting, icon: CalendarCheck, color: "bg-green-50 text-green-600" },
  ];

  return (
    <div className="space-y-5">
      {/* KPI */}
      <div className="grid grid-cols-4 gap-4">
        {metrics.map((m) => (
          <div key={m.label} className="bg-white rounded-xl border border-gray-100 p-4 flex items-center gap-3">
            <div className={`w-10 h-10 ${m.color} rounded-xl flex items-center justify-center`}>
              <m.icon className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xl font-bold text-gray-900">{m.value}</div>
              <div className="text-xs text-gray-500">{m.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-100 p-4 space-y-3">
        <div className="flex items-center gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="氏名・大学・スキルで検索..."
              className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <button className="flex items-center gap-2 text-sm text-gray-600 border border-gray-200 px-3 py-2.5 rounded-xl hover:bg-gray-50">
            <Filter className="w-4 h-4" />
            詳細絞り込み
          </button>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-gray-500">学年:</span>
            {grades.map((g) => (
              <button key={g} className={`text-xs px-2.5 py-1 rounded-lg transition-colors ${g === "すべて" ? "bg-purple-100 text-purple-700 font-medium" : "text-gray-500 hover:bg-gray-100"}`}>
                {g}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-gray-500">希望職種:</span>
            {roles.slice(0, 4).map((r) => (
              <button key={r} className={`text-xs px-2.5 py-1 rounded-lg transition-colors ${r === "すべて" ? "bg-purple-100 text-purple-700 font-medium" : "text-gray-500 hover:bg-gray-100"}`}>
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Candidate cards */}
      <div className="grid grid-cols-2 xl:grid-cols-3 gap-4">
        {candidates.map((c) => {
          const isSent = sent.includes(c.id);
          return (
            <div key={c.id} className={`bg-white rounded-xl border hover:shadow-md transition-all overflow-hidden ${isSent ? "border-green-200 bg-green-50/30" : "border-gray-100"}`}>
              <div className="p-5">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-11 h-11 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                    {c.name[0]}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <Link href={`/company/scouts/${c.id}`} className="font-semibold text-gray-900 hover:text-purple-700 truncate">
                        {c.name}
                      </Link>
                      {c.isRecipient && (
                        <span className="inline-flex items-center gap-0.5 text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-amber-50 text-amber-600 flex-shrink-0">
                          <Award className="w-2.5 h-2.5" />
                          受給者
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                      <GraduationCap className="w-3 h-3" />
                      {c.university} · {c.grade}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 mb-2 text-xs">
                  <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{c.gradYear}</span>
                  <span className="text-gray-500">希望: {c.desiredRole}</span>
                </div>

                <p className="text-xs text-gray-500 leading-relaxed mb-3 line-clamp-2">{c.bio}</p>

                <div className="flex flex-wrap gap-1 mb-4">
                  {c.skills.map((s) => (
                    <span key={s} className="text-xs bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full">{s}</span>
                  ))}
                </div>

                {isSent ? (
                  <div className="w-full text-center text-xs font-medium text-green-700 bg-green-100 py-2 rounded-lg">
                    スカウト送付済み ✓
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/company/scouts/${c.id}`}
                      className="flex-1 text-center text-xs font-medium text-gray-600 border border-gray-200 py-2 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      詳細
                    </Link>
                    <button
                      onClick={() => openScout(c)}
                      className="flex-1 flex items-center justify-center gap-1.5 bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold py-2 rounded-lg transition-colors"
                    >
                      <Send className="w-3.5 h-3.5" />
                      スカウト
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Scout modal（採用スカウト） */}
      {selected && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white">
              <h2 className="font-semibold text-gray-900">採用スカウトを送る</h2>
              <button onClick={() => setSelected(null)} className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-3">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold">
                  {selected.name[0]}
                </div>
                <div>
                  <div className="font-medium text-gray-900">{selected.name}</div>
                  <div className="text-xs text-gray-500">{selected.university} · {selected.grade}・{selected.gradYear}</div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">募集ポジション</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  {jobRoles.map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">テンプレートから挿入</label>
                <div className="flex flex-wrap gap-1.5">
                  {scoutTemplates.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => applyTemplate(t.id)}
                      className="text-xs px-2.5 py-1 rounded-full border border-gray-200 text-gray-600 hover:border-purple-300 hover:text-purple-600 transition-colors"
                    >
                      {t.title}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">スカウトメッセージ</label>
                <textarea
                  rows={6}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={`${selected.name}様\n\nプロフィールを拝見し、ぜひ当社の${role}に興味を持っていただきたくご連絡しました。まずはカジュアル面談からいかがでしょうか。`}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div className="flex items-center justify-end gap-3">
                <button onClick={() => setSelected(null)} className="text-sm text-gray-600 border border-gray-200 px-4 py-2 rounded-lg hover:bg-gray-50">
                  キャンセル
                </button>
                <button
                  onClick={sendScout}
                  disabled={!message.trim()}
                  className="flex items-center gap-2 text-sm bg-purple-600 hover:bg-purple-700 disabled:bg-gray-300 text-white font-medium px-4 py-2 rounded-lg transition-colors"
                >
                  <Send className="w-4 h-4" />
                  スカウトを送信
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
