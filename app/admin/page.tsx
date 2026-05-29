import Link from "next/link";
import { Award, FileText, Users, TrendingUp, Clock, ChevronRight, CheckCircle, XCircle, AlertCircle } from "lucide-react";

const stats = [
  { label: "総奨学金数", value: "24", sub: "うち募集中 18", icon: Award, color: "bg-indigo-50 text-indigo-600", trend: "+3 今月" },
  { label: "今月の応募数", value: "147", sub: "先月比 +23%", icon: FileText, color: "bg-green-50 text-green-600", trend: "+27 件" },
  { label: "現在の受給者", value: "89", sub: "2026年度", icon: Users, color: "bg-purple-50 text-purple-600", trend: "" },
  { label: "審査待ち", value: "34", sub: "要対応", icon: AlertCircle, color: "bg-orange-50 text-orange-600", trend: "緊急 5件" },
];

const recentApplications = [
  { id: "1", student: "田中 花子", university: "東京大学", scholarship: "未来テック奨学プログラム", status: "reviewing", appliedAt: "2026-05-27" },
  { id: "2", student: "鈴木 一郎", university: "京都大学", scholarship: "山田財団 理工学生奨学金", status: "interview", appliedAt: "2026-05-26" },
  { id: "3", student: "佐藤 美咲", university: "大阪大学", scholarship: "グローバル人材育成奨学金", status: "applied", appliedAt: "2026-05-26" },
  { id: "4", student: "伊藤 健太", university: "名古屋大学", scholarship: "STEM女性リーダー奨学金", status: "selected", appliedAt: "2026-05-24" },
  { id: "5", student: "渡辺 さくら", university: "九州大学", scholarship: "未来テック奨学プログラム", status: "rejected", appliedAt: "2026-05-23" },
];

const statusConfig = {
  applied: { label: "応募済み", color: "bg-gray-100 text-gray-600", icon: <Clock className="w-3 h-3" /> },
  reviewing: { label: "書類選考中", color: "bg-yellow-100 text-yellow-700", icon: <AlertCircle className="w-3 h-3" /> },
  interview: { label: "面接", color: "bg-blue-100 text-blue-700", icon: <AlertCircle className="w-3 h-3" /> },
  final: { label: "最終選考", color: "bg-purple-100 text-purple-700", icon: <AlertCircle className="w-3 h-3" /> },
  selected: { label: "採用", color: "bg-green-100 text-green-700", icon: <CheckCircle className="w-3 h-3" /> },
  rejected: { label: "不採用", color: "bg-red-100 text-red-700", icon: <XCircle className="w-3 h-3" /> },
};

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">ダッシュボード</h1>
          <p className="text-gray-500 text-sm mt-1">2026年5月29日 — ScholarLink 管理パネル</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/admin/applications" className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 hover:border-indigo-300 text-sm font-medium px-4 py-2 rounded-lg transition-colors">
            <FileText className="w-4 h-4" />
            応募一覧
          </Link>
          <Link href="/admin/scholarships" className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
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
              {stat.trend && (
                <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                  {stat.trend}
                </span>
              )}
            </div>
            <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
            <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
            <div className="text-xs text-gray-400 mt-0.5">{stat.sub}</div>
          </div>
        ))}
      </div>

      {/* Main content */}
      <div className="grid grid-cols-3 gap-6">
        {/* Recent applications */}
        <div className="col-span-2 bg-white rounded-xl border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-semibold text-gray-900">最近の応募</h2>
            <Link href="/admin/applications" className="text-sm text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
              すべて見る <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="divide-y divide-gray-50">
            {recentApplications.map((app) => {
              const status = statusConfig[app.status as keyof typeof statusConfig];
              return (
                <div key={app.id} className="px-6 py-3.5 flex items-center gap-4 hover:bg-gray-50/50 transition-colors">
                  <div className="w-9 h-9 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full flex items-center justify-center text-indigo-600 font-semibold text-sm flex-shrink-0">
                    {app.student[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-900">{app.student}</span>
                      <span className="text-xs text-gray-400">{app.university}</span>
                    </div>
                    <div className="text-xs text-gray-500 mt-0.5 truncate">{app.scholarship}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full ${status.color}`}>
                      {status.icon}
                      {status.label}
                    </span>
                    <span className="text-xs text-gray-400">{app.appliedAt}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick stats sidebar */}
        <div className="space-y-4">
          {/* Status distribution */}
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="font-semibold text-gray-900 mb-4">ステータス分布</h3>
            <div className="space-y-3">
              {[
                { label: "応募済み", count: 47, pct: 32, color: "bg-gray-400" },
                { label: "書類選考", count: 34, pct: 23, color: "bg-yellow-400" },
                { label: "面接", count: 28, pct: 19, color: "bg-blue-500" },
                { label: "最終選考", count: 21, pct: 14, color: "bg-purple-500" },
                { label: "採用", count: 12, pct: 8, color: "bg-green-500" },
                { label: "不採用", count: 5, pct: 3, color: "bg-red-400" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <div className="w-16 text-xs text-gray-500 text-right">{item.label}</div>
                  <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full ${item.color} rounded-full transition-all`} style={{ width: `${item.pct}%` }} />
                  </div>
                  <div className="w-8 text-xs text-gray-600 font-medium">{item.count}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick actions */}
          <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-xl p-5 text-white">
            <h3 className="font-semibold mb-3">クイックアクション</h3>
            <div className="space-y-2">
              {[
                { label: "選考進捗を確認", href: "/admin/progress" },
                { label: "受給者一覧", href: "/admin/recipients" },
                { label: "奨学金を追加", href: "/admin/scholarships" },
              ].map((action) => (
                <Link
                  key={action.label}
                  href={action.href}
                  className="flex items-center justify-between text-sm text-indigo-100 hover:text-white hover:bg-white/10 rounded-lg px-3 py-2 transition-colors"
                >
                  {action.label}
                  <ChevronRight className="w-4 h-4" />
                </Link>
              ))}
            </div>
          </div>

          {/* Activity */}
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-4 h-4 text-indigo-500" />
              <h3 className="font-semibold text-gray-900">今月のハイライト</h3>
            </div>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-green-400 rounded-full" />
                田中花子さんが最終選考へ
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                新奨学金「AI人材育成」公開
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-purple-400 rounded-full" />
                受給者3名の活動報告提出
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
