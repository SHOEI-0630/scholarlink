import Link from "next/link";
import { Award, Users, MessageSquare, Send, ChevronRight, TrendingUp, Clock } from "lucide-react";

const stats = [
  { label: "有効な奨学金", value: "3", sub: "2件が募集中", icon: Award, color: "bg-purple-50 text-purple-600" },
  { label: "総応募者数", value: "47", sub: "今月 +12名", icon: Users, color: "bg-indigo-50 text-indigo-600" },
  { label: "送付スカウト", value: "12", sub: "返信率 58%", icon: Send, color: "bg-blue-50 text-blue-600" },
  { label: "未読メッセージ", value: "8", sub: "要対応 3件", icon: MessageSquare, color: "bg-orange-50 text-orange-600" },
];

const recentActivities = [
  { text: "田中 花子さんが書類選考を通過しました", time: "2時間前", type: "success" },
  { text: "鈴木 一郎さんから面接日程の返信があります", time: "4時間前", type: "info" },
  { text: "新しい応募が3件届いています", time: "昨日", type: "info" },
  { text: "グローバル人材育成奨学金の締切まで17日です", time: "昨日", type: "warning" },
  { text: "山本 拓也さんが活動報告を提出しました", time: "2日前", type: "success" },
];

const funnel = [
  { stage: "応募", count: 47, pct: 100, color: "bg-gray-300" },
  { stage: "書類選考", count: 28, pct: 60, color: "bg-blue-400" },
  { stage: "面接", count: 14, pct: 30, color: "bg-indigo-500" },
  { stage: "最終選考", count: 6, pct: 13, color: "bg-purple-600" },
  { stage: "採用", count: 3, pct: 6, color: "bg-green-500" },
];

export default function CompanyDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">ダッシュボード</h1>
          <p className="text-gray-500 text-sm mt-1">株式会社未来テック — 2026年5月29日</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/company/scouts" className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 hover:border-purple-300 text-sm font-medium px-4 py-2 rounded-lg transition-colors">
            <Send className="w-4 h-4" />
            スカウト送信
          </Link>
          <Link href="/company/scholarships" className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
            <Award className="w-4 h-4" />
            奨学金管理
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl border border-gray-100 p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className={`w-10 h-10 ${stat.color} rounded-xl flex items-center justify-center`}>
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
            <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
            <div className="text-xs text-gray-400 mt-0.5">{stat.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Funnel */}
        <div className="col-span-2 bg-white rounded-xl border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-5">
            <TrendingUp className="w-4 h-4 text-purple-500" />
            <h2 className="font-semibold text-gray-900">選考ファネル</h2>
          </div>
          <div className="space-y-3">
            {funnel.map((f) => (
              <div key={f.stage} className="flex items-center gap-4">
                <div className="w-16 text-sm text-gray-600 font-medium">{f.stage}</div>
                <div className="flex-1 h-8 bg-gray-100 rounded-lg overflow-hidden">
                  <div
                    className={`h-full ${f.color} rounded-lg flex items-center px-3 transition-all`}
                    style={{ width: `${Math.max(f.pct, 8)}%` }}
                  >
                    <span className="text-white text-xs font-semibold">{f.count}名</span>
                  </div>
                </div>
                <div className="w-12 text-xs text-gray-500 text-right">{f.pct}%</div>
              </div>
            ))}
          </div>
          <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between text-sm">
            <span className="text-gray-500">書類選考通過率: <span className="font-semibold text-gray-800">60%</span></span>
            <span className="text-gray-500">内定率: <span className="font-semibold text-gray-800">6%</span></span>
            <Link href="/company/applicants" className="text-purple-600 hover:text-purple-700 flex items-center gap-1 font-medium">
              詳細を見る <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Activity */}
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-4 h-4 text-purple-500" />
            <h2 className="font-semibold text-gray-900">最近の活動</h2>
          </div>
          <div className="space-y-3">
            {recentActivities.map((act, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                  act.type === "success" ? "bg-green-500" :
                  act.type === "warning" ? "bg-orange-500" :
                  "bg-blue-500"
                }`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-700 leading-snug">{act.text}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{act.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { title: "応募者を確認", sub: "未読 3件の書類", href: "/company/applicants", icon: Users, color: "from-indigo-500 to-indigo-700" },
          { title: "受給者フォロー", sub: "4名が受給中", href: "/company/recipients", icon: Award, color: "from-purple-500 to-purple-700" },
          { title: "スカウト検索", sub: "学生を探す", href: "/company/scouts", icon: Send, color: "from-blue-500 to-blue-700" },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`bg-gradient-to-br ${item.color} rounded-xl p-5 text-white hover:shadow-lg transition-all group`}
          >
            <div className="flex items-start justify-between">
              <item.icon className="w-6 h-6 text-white/80" />
              <ChevronRight className="w-5 h-5 text-white/60 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
            </div>
            <div className="mt-3">
              <div className="font-semibold">{item.title}</div>
              <div className="text-sm text-white/70 mt-0.5">{item.sub}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
