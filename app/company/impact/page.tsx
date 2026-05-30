import Link from "next/link";
import {
  FileOutput,
  Users,
  ClipboardCheck,
  CalendarDays,
  AlertTriangle,
  Camera,
  ChevronRight,
} from "lucide-react";
import { impactData as d, submissionRate } from "@/lib/data/impact";

export default function CompanyImpactPage() {
  const rate = submissionRate(d);
  const maxMonthly = Math.max(...d.monthly.map((m) => m.count), 1);
  const fieldTotal = d.byField.reduce((a, f) => a + f.count, 0) || 1;
  const progressTotal = d.progress.reduce((a, p) => a + p.value, 0) || 1;

  const kpis = [
    { label: "支援中の学生", value: `${d.supportedStudents}`, sub: "名", icon: Users, color: "bg-indigo-50 text-indigo-600" },
    { label: "活動報告 提出率", value: `${rate}`, sub: `% (${d.reportSubmitted}/${d.supportedStudents}名)`, icon: ClipboardCheck, color: "bg-green-50 text-green-600" },
    { label: "今期の報告数", value: `${d.reportsThisTerm}`, sub: "件", icon: CalendarDays, color: "bg-purple-50 text-purple-600" },
    { label: "要フォロー", value: `${d.needFollowUp}`, sub: "名", icon: AlertTriangle, color: "bg-orange-50 text-orange-600" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">インパクト</h1>
          <p className="text-gray-500 text-sm mt-1">
            支援した奨学金が、どんな成果につながっているかを可視化します — {d.period}
          </p>
        </div>
        <Link
          href="/company/impact/report"
          className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
        >
          <FileOutput className="w-4 h-4" />
          レポート出力
        </Link>
      </div>

      {/* KPI */}
      <div className="grid grid-cols-4 gap-4">
        {kpis.map((k) => (
          <div key={k.label} className="bg-white rounded-xl border border-gray-100 p-5">
            <div className={`w-10 h-10 ${k.color} rounded-xl flex items-center justify-center mb-3`}>
              <k.icon className="w-5 h-5" />
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold text-gray-900">{k.value}</span>
              <span className="text-sm text-gray-400">{k.sub}</span>
            </div>
            <div className="text-sm text-gray-500 mt-1">{k.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* 月次推移 */}
        <div className="col-span-2 bg-white rounded-xl border border-gray-100 p-6">
          <h2 className="font-semibold text-gray-900 mb-5">月次の活動報告数</h2>
          <div className="flex items-end justify-between gap-3 h-44">
            {d.monthly.map((m) => (
              <div key={m.month} className="flex-1 flex flex-col items-center gap-2">
                <span className="text-xs font-semibold text-gray-700">{m.count}</span>
                <div className="w-full flex items-end" style={{ height: "120px" }}>
                  <div
                    className="w-full bg-gradient-to-t from-indigo-500 to-purple-500 rounded-t-lg transition-all"
                    style={{ height: `${(m.count / maxMonthly) * 100}%` }}
                  />
                </div>
                <span className="text-xs text-gray-400">{m.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 進捗サマリ */}
        <div className="bg-white rounded-xl border border-gray-100 p-6">
          <h2 className="font-semibold text-gray-900 mb-5">受給者の進捗</h2>
          <div className="flex h-4 rounded-full overflow-hidden mb-4">
            {d.progress.map((p) => (
              <div
                key={p.label}
                className={p.color}
                style={{ width: `${(p.value / progressTotal) * 100}%` }}
              />
            ))}
          </div>
          <div className="space-y-3">
            {d.progress.map((p) => (
              <div key={p.label} className="flex items-center gap-2 text-sm">
                <span className={`w-2.5 h-2.5 rounded-full ${p.color}`} />
                <span className="text-gray-600">{p.label}</span>
                <span className="ml-auto font-semibold text-gray-900">{p.value}名</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-4 pt-4 border-t border-gray-50">
            「要フォロー」は60日以上報告がない受給者です。
          </p>
        </div>
      </div>

      {/* 分野内訳 */}
      <div className="bg-white rounded-xl border border-gray-100 p-6">
        <h2 className="font-semibold text-gray-900 mb-5">活動分野の内訳</h2>
        <div className="space-y-3">
          {d.byField.map((f) => (
            <div key={f.field} className="flex items-center gap-4">
              <div className="w-28 text-sm text-gray-600">{f.field}</div>
              <div className="flex-1 h-7 bg-gray-100 rounded-lg overflow-hidden">
                <div
                  className={`h-full ${f.color} rounded-lg flex items-center justify-end px-2`}
                  style={{ width: `${Math.max((f.count / fieldTotal) * 100, 6)}%` }}
                >
                  <span className="text-white text-xs font-semibold">{f.count}</span>
                </div>
              </div>
              <div className="w-12 text-xs text-gray-500 text-right">
                {Math.round((f.count / fieldTotal) * 100)}%
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ハイライト報告 */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold text-gray-900">注目の活動報告</h2>
          <Link
            href="/company/posts"
            className="text-sm text-purple-600 hover:text-purple-700 flex items-center gap-1 font-medium"
          >
            すべての報告を見る <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {d.highlights.map((h) => (
            <div key={h.id} className="bg-white rounded-xl border border-gray-100 overflow-hidden">
              <div className="aspect-[4/3] bg-gradient-to-br from-indigo-100 to-purple-100 flex flex-col items-center justify-center gap-1 text-indigo-400">
                <Camera className="w-6 h-6" />
                <span className="text-[10px] font-medium">活動写真 {h.imageCount}枚</span>
              </div>
              <div className="p-4">
                <div className="flex items-center gap-2">
                  <span className="text-xs bg-purple-50 text-purple-600 px-2 py-0.5 rounded-full font-medium">
                    {h.tag}
                  </span>
                  <span className="text-xs text-gray-400">{h.date}</span>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed mt-2 line-clamp-3">{h.caption}</p>
                <div className="text-xs text-gray-400 mt-2">
                  {h.author}・{h.university}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
