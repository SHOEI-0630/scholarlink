"use client";

import Link from "next/link";
import { useState } from "react";
import { notFound, useParams } from "next/navigation";
import {
  ArrowLeft,
  Award,
  GraduationCap,
  MapPin,
  Send,
  Sparkles,
  Star,
  Trophy,
  X,
} from "lucide-react";
import { candidates, jobRoles, scoutTemplates, sentScouts, statusConfig } from "@/lib/data/scouts";

export default function CandidateDetailPage() {
  const params = useParams();
  const id = typeof params.id === "string" ? params.id : Array.isArray(params.id) ? params.id[0] : "";
  const candidate = candidates.find((c) => c.id === id);

  const [open, setOpen] = useState(false);
  const [role, setRole] = useState(jobRoles[0]);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  if (!candidate) {
    notFound();
  }

  const history = sentScouts.filter((s) => s.candidateId === candidate.id);

  const applyTemplate = (tplId: string) => {
    const tpl = scoutTemplates.find((t) => t.id === tplId);
    if (tpl) {
      setMessage(tpl.body.replaceAll("{name}", candidate.name));
      setRole(tpl.role);
    }
  };

  const sendScout = () => {
    setSent(true);
    setOpen(false);
  };

  return (
    <div className="space-y-5">
      <Link
        href="/company/scouts"
        className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        候補者一覧に戻る
      </Link>

      <div className="grid lg:grid-cols-3 gap-5">
        {/* メインプロフィール */}
        <div className="lg:col-span-2 space-y-5">
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-2xl flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
                {candidate.name[0]}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-xl font-bold text-gray-900">{candidate.name}</h1>
                  {candidate.isRecipient && (
                    <span className="inline-flex items-center gap-0.5 text-xs font-medium px-2 py-0.5 rounded-full bg-amber-50 text-amber-600">
                      <Award className="w-3 h-3" />
                      受給者
                    </span>
                  )}
                </div>
                <div className="text-sm text-gray-500 flex items-center gap-1.5 mt-1">
                  <GraduationCap className="w-4 h-4" />
                  {candidate.university} {candidate.faculty}
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500 mt-2">
                  <span>{candidate.grade}・{candidate.gradYear}</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {candidate.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-amber-400" />
                    GPA {candidate.gpa}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-sm text-gray-600 leading-relaxed mt-5">{candidate.bio}</p>

            <div className="grid sm:grid-cols-2 gap-4 mt-5">
              <div>
                <div className="text-xs font-semibold text-gray-400 mb-1.5">専攻</div>
                <div className="text-sm text-gray-800">{candidate.major}</div>
              </div>
              <div>
                <div className="text-xs font-semibold text-gray-400 mb-1.5">希望職種</div>
                <div className="text-sm text-gray-800">{candidate.desiredRole}</div>
              </div>
            </div>

            <div className="mt-5">
              <div className="text-xs font-semibold text-gray-400 mb-2">スキル</div>
              <div className="flex flex-wrap gap-1.5">
                {candidate.skills.map((s) => (
                  <span key={s} className="text-xs bg-indigo-50 text-indigo-600 px-2.5 py-1 rounded-full">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* 実績 */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h2 className="text-sm font-semibold text-gray-900 flex items-center gap-1.5 mb-4">
              <Trophy className="w-4 h-4 text-amber-500" />
              主な実績
            </h2>
            <ul className="space-y-2.5">
              {candidate.achievements.map((a) => (
                <li key={a} className="flex items-start gap-2.5 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-1.5 flex-shrink-0" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* サイド: アクション */}
        <div className="space-y-5">
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h2 className="text-sm font-semibold text-gray-900 mb-1">採用スカウト</h2>
            <p className="text-xs text-gray-500 leading-relaxed mb-4">
              卒業後の採用に向けて、カジュアル面談を打診できます。
            </p>
            {sent ? (
              <div className="text-center text-sm font-medium text-green-700 bg-green-100 py-2.5 rounded-lg">
                スカウト送付済み ✓
              </div>
            ) : (
              <button
                onClick={() => setOpen(true)}
                className="w-full flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold py-2.5 rounded-lg transition-colors"
              >
                <Send className="w-4 h-4" />
                スカウトを送る
              </button>
            )}
          </div>

          {history.length > 0 && (
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="text-sm font-semibold text-gray-900 mb-3">スカウト履歴</h2>
              <ul className="space-y-3">
                {history.map((h) => {
                  const status = statusConfig[h.status];
                  return (
                    <li key={h.id} className="text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-700">{h.role}</span>
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${status.color}`}>
                          {status.label}
                        </span>
                      </div>
                      <div className="text-xs text-gray-400 mt-0.5">{h.sentAt}</div>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* スカウトモーダル */}
      {open && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white">
              <h2 className="font-semibold text-gray-900 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-purple-500" />
                採用スカウトを送る
              </h2>
              <button onClick={() => setOpen(false)} className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-3">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold">
                  {candidate.name[0]}
                </div>
                <div>
                  <div className="font-medium text-gray-900">{candidate.name}</div>
                  <div className="text-xs text-gray-500">{candidate.university} · {candidate.grade}・{candidate.gradYear}</div>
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
                  placeholder={`${candidate.name}様\n\nプロフィールを拝見し、ぜひ当社の${role}に興味を持っていただきたくご連絡しました。まずはカジュアル面談からいかがでしょうか。`}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div className="flex items-center justify-end gap-3">
                <button onClick={() => setOpen(false)} className="text-sm text-gray-600 border border-gray-200 px-4 py-2 rounded-lg hover:bg-gray-50">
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
