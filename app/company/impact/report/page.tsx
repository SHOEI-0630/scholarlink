"use client";

import Link from "next/link";
import { ArrowLeft, Printer, GraduationCap, Camera } from "lucide-react";
import { impactData as d, submissionRate } from "@/lib/data/impact";

export default function ImpactReportPage() {
  const rate = submissionRate(d);
  const fieldTotal = d.byField.reduce((a, f) => a + f.count, 0) || 1;

  const summary = [
    { label: "支援中の学生", value: `${d.supportedStudents}名` },
    { label: "活動報告 提出率", value: `${rate}%` },
    { label: "期間内の報告数", value: `${d.reportsThisTerm}件` },
    { label: "支援総額", value: d.totalGranted },
  ];

  return (
    <div>
      {/* 操作バー（印刷時は非表示） */}
      <div className="flex items-center justify-between mb-6 print:hidden">
        <Link
          href="/company/impact"
          className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800"
        >
          <ArrowLeft className="w-4 h-4" />
          インパクトに戻る
        </Link>
        <button
          onClick={() => window.print()}
          className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
        >
          <Printer className="w-4 h-4" />
          印刷 / PDF保存
        </button>
      </div>

      {/* レポート本体（A4想定） */}
      <div className="max-w-3xl mx-auto bg-white border border-gray-200 rounded-xl shadow-sm p-10 print:border-0 print:shadow-none print:rounded-none print:p-0">
        {/* ヘッダー */}
        <div className="flex items-start justify-between border-b border-gray-200 pb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">奨学金 活動報告書</h1>
            <p className="text-gray-500 text-sm mt-1">対象期間：{d.period}</p>
          </div>
          <div className="text-right">
            <div className="text-base font-semibold text-gray-900">{d.companyName}</div>
            <div className="text-xs text-gray-400 mt-1">発行日：2026年5月30日</div>
          </div>
        </div>

        {/* サマリー */}
        <section className="mt-8">
          <h2 className="text-sm font-bold text-gray-900 mb-3">1. 支援サマリー</h2>
          <div className="grid grid-cols-4 gap-4">
            {summary.map((s) => (
              <div key={s.label} className="border border-gray-100 rounded-lg p-4 text-center bg-gray-50/50">
                <div className="text-2xl font-bold text-gray-900">{s.value}</div>
                <div className="text-xs text-gray-500 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-600 leading-relaxed mt-4">
            当期は{d.supportedStudents}名の学生を支援し、うち{d.reportSubmitted}名（{rate}%）から
            活動報告が提出されました。受給者の研究・学外活動を通じて、支援が着実に成果へ
            つながっています。
          </p>
        </section>

        {/* 分野内訳 */}
        <section className="mt-8">
          <h2 className="text-sm font-bold text-gray-900 mb-3">2. 活動分野の内訳</h2>
          <div className="space-y-2">
            {d.byField.map((f) => (
              <div key={f.field} className="flex items-center gap-3">
                <div className="w-28 text-sm text-gray-600">{f.field}</div>
                <div className="flex-1 h-5 bg-gray-100 rounded overflow-hidden">
                  <div
                    className={`h-full ${f.color}`}
                    style={{ width: `${Math.max((f.count / fieldTotal) * 100, 6)}%` }}
                  />
                </div>
                <div className="w-16 text-xs text-gray-500 text-right">
                  {f.count}件 / {Math.round((f.count / fieldTotal) * 100)}%
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ハイライト */}
        <section className="mt-8">
          <h2 className="text-sm font-bold text-gray-900 mb-3">3. 注目の活動報告</h2>
          <div className="space-y-4">
            {d.highlights.map((h, i) => (
              <div key={h.id} className="flex gap-4 border border-gray-100 rounded-lg p-4">
                <div className="w-28 flex-shrink-0 aspect-[4/3] bg-gradient-to-br from-indigo-100 to-purple-100 rounded-lg flex flex-col items-center justify-center gap-1 text-indigo-400">
                  <Camera className="w-5 h-5" />
                  <span className="text-[10px] font-medium">写真 {h.imageCount}枚</span>
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-gray-900">事例 {i + 1}</span>
                    <span className="text-xs bg-purple-50 text-purple-600 px-2 py-0.5 rounded-full font-medium">
                      {h.tag}
                    </span>
                    <span className="text-xs text-gray-400">{h.date}</span>
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed mt-1.5">{h.caption}</p>
                  <div className="text-xs text-gray-400 mt-1.5">
                    {h.author}・{h.university}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* フッター */}
        <div className="mt-10 pt-6 border-t border-gray-200 flex items-center gap-2 text-xs text-gray-400">
          <GraduationCap className="w-4 h-4 text-purple-400" />
          本レポートは ScholarLink で自動生成されました。
        </div>
      </div>
    </div>
  );
}
