import { Users, MessageSquare, FileText, Calendar, Activity } from "lucide-react";

const recipients = [
  {
    id: "1",
    name: "田中 花子",
    university: "東京大学 工学部 3年",
    scholarship: "未来テック奨学プログラム",
    company: "株式会社未来テック",
    amount: "月額5万円",
    startDate: "2025-10-01",
    endDate: "2026-09-30",
    currentActivity: "DeNA社のインターンシップに参加中。AIプロジェクトでバックエンド開発を担当。",
    activityUpdated: "2026-05-25",
    status: "active",
    conversations: 3,
    reports: 5,
  },
  {
    id: "2",
    name: "鈴木 一郎",
    university: "京都大学 理学部 4年",
    scholarship: "山田財団 理工学生奨学金",
    company: "山田財団",
    amount: "年額60万円",
    startDate: "2025-04-01",
    endDate: "2026-03-31",
    currentActivity: "量子コンピューティングの研究室で卒業論文執筆中。国際学会への論文投稿を準備。",
    activityUpdated: "2026-05-20",
    status: "active",
    conversations: 5,
    reports: 8,
  },
  {
    id: "3",
    name: "山本 拓也",
    university: "北海道大学 工学部 博士1年",
    scholarship: "AI人材育成奨学プログラム",
    company: "AI研究所",
    amount: "月額10万円",
    startDate: "2026-04-01",
    endDate: "2028-03-31",
    currentActivity: "自然言語処理の研究を開始。指導教員のもとで論文の基礎調査を実施中。",
    activityUpdated: "2026-05-28",
    status: "active",
    conversations: 2,
    reports: 1,
  },
  {
    id: "4",
    name: "中村 玲奈",
    university: "東北大学 経済学部 3年",
    scholarship: "グローバル人材育成奨学金",
    company: "国際教育財団",
    amount: "月額8万円",
    startDate: "2025-09-01",
    endDate: "2026-08-31",
    currentActivity: "シンガポール国立大学への短期交換留学から帰国。英語論文の翻訳プロジェクトに参加。",
    activityUpdated: "2026-05-15",
    status: "active",
    conversations: 7,
    reports: 6,
  },
];

const activityStatusDot = (updated: string) => {
  const days = Math.floor((Date.now() - new Date(updated).getTime()) / 86400000);
  if (days <= 7) return "bg-green-400";
  if (days <= 30) return "bg-yellow-400";
  return "bg-red-400";
};

export default function AdminRecipientsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">受給者管理</h1>
          <p className="text-gray-500 text-sm mt-1">現在 {recipients.length} 名が奨学金を受給中</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span className="flex items-center gap-1.5"><span className="w-2 h-2 bg-green-400 rounded-full inline-block" />7日以内に更新</span>
          <span className="flex items-center gap-1.5"><span className="w-2 h-2 bg-yellow-400 rounded-full inline-block" />30日以内</span>
          <span className="flex items-center gap-1.5"><span className="w-2 h-2 bg-red-400 rounded-full inline-block" />要フォロー</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5">
        {recipients.map((r) => (
          <div key={r.id} className="bg-white rounded-xl border border-gray-100 hover:shadow-md transition-shadow overflow-hidden">
            {/* Header */}
            <div className="px-6 pt-5 pb-4 flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                {r.name[0]}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-semibold text-gray-900">{r.name}</h3>
                    <p className="text-xs text-gray-500 mt-0.5">{r.university}</p>
                  </div>
                  <span className="text-xs font-medium bg-green-100 text-green-700 px-2 py-0.5 rounded-full flex-shrink-0">受給中</span>
                </div>
                <div className="mt-2 flex items-center gap-3 text-xs text-gray-500">
                  <span className="font-medium text-indigo-700">{r.amount}</span>
                  <span>·</span>
                  <span>{r.scholarship}</span>
                </div>
              </div>
            </div>

            {/* Activity */}
            <div className="mx-5 mb-4 bg-gray-50 rounded-lg p-3">
              <div className="flex items-center gap-1.5 mb-1.5">
                <div className={`w-2 h-2 rounded-full ${activityStatusDot(r.activityUpdated)}`} />
                <span className="text-xs font-semibold text-gray-600 flex items-center gap-1">
                  <Activity className="w-3 h-3" />
                  現在の活動
                </span>
                <span className="text-xs text-gray-400 ml-auto">{r.activityUpdated} 更新</span>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">{r.currentActivity}</p>
            </div>

            {/* Footer */}
            <div className="px-5 pb-4 flex items-center justify-between">
              <div className="flex items-center gap-4 text-xs text-gray-500">
                <div className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {r.startDate} ~ {r.endDate}
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 px-2.5 py-1.5 rounded-lg transition-colors border border-gray-200">
                  <MessageSquare className="w-3.5 h-3.5" />
                  {r.conversations}件
                </button>
                <button className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 px-2.5 py-1.5 rounded-lg transition-colors border border-gray-200">
                  <FileText className="w-3.5 h-3.5" />
                  {r.reports}件
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "受給者総数", value: recipients.length, icon: Users, color: "text-indigo-600 bg-indigo-50" },
          { label: "活動報告（今月）", value: recipients.reduce((a, r) => a + r.reports, 0), icon: FileText, color: "text-green-600 bg-green-50" },
          { label: "メッセージ総数", value: recipients.reduce((a, r) => a + r.conversations, 0), icon: MessageSquare, color: "text-blue-600 bg-blue-50" },
          { label: "要フォロー", value: 0, icon: Activity, color: "text-orange-600 bg-orange-50" },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl border border-gray-100 p-4 flex items-center gap-3">
            <div className={`w-10 h-10 ${stat.color} rounded-xl flex items-center justify-center`}>
              <stat.icon className="w-5 h-5" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-xs text-gray-500">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
