import { UserCheck, MessageSquare, FileText, Activity, Calendar } from "lucide-react";

const recipients = [
  {
    id: "1",
    name: "田中 花子",
    university: "東京大学 工学部 3年",
    scholarship: "未来テック奨学プログラム 2025",
    amount: "月額5万円",
    startDate: "2025-10-01",
    endDate: "2026-09-30",
    currentActivity: "DeNA社のインターンシップに参加中。AIプロジェクトでバックエンド開発を担当。週次で進捗報告を受領しています。",
    activityUpdated: "2026-05-25",
    messages: 8,
    reports: 5,
  },
  {
    id: "2",
    name: "山本 拓也",
    university: "北海道大学 工学部 博士1年",
    scholarship: "未来テック奨学プログラム 2025",
    amount: "月額5万円",
    startDate: "2025-04-01",
    endDate: "2026-03-31",
    currentActivity: "自然言語処理の研究を本格的に開始。指導教員との共同論文を国際学会に投稿予定。インターン受け入れにも興味を示している。",
    activityUpdated: "2026-05-20",
    messages: 4,
    reports: 7,
  },
  {
    id: "3",
    name: "高橋 真一",
    university: "大阪大学 情報科学研究科 修士2年",
    scholarship: "エンジニア育成奨学金 2024",
    amount: "月額7万円",
    startDate: "2024-10-01",
    endDate: "2026-09-30",
    currentActivity: "就職活動を終え、当社への内定を承諾。4月から正式入社予定。残り期間は卒業論文の仕上げに専念。",
    activityUpdated: "2026-05-10",
    messages: 12,
    reports: 9,
  },
];

export default function CompanyRecipientsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">受給者管理</h1>
          <p className="text-gray-500 text-sm mt-1">現在 {recipients.length} 名が受給中</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "現在の受給者", value: recipients.length, color: "text-purple-700" },
          { label: "総報告件数", value: recipients.reduce((a, r) => a + r.reports, 0), color: "text-indigo-700" },
          { label: "メッセージ数", value: recipients.reduce((a, r) => a + r.messages, 0), color: "text-blue-700" },
          { label: "就職内定者", value: 1, color: "text-green-700" },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl border border-gray-100 p-4 text-center">
            <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
            <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Recipient cards */}
      <div className="space-y-5">
        {recipients.map((r) => (
          <div key={r.id} className="bg-white rounded-xl border border-gray-100 hover:shadow-md transition-shadow overflow-hidden">
            <div className="px-6 pt-6 pb-5">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                  {r.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-semibold text-gray-900 text-lg">{r.name}</h3>
                      <p className="text-sm text-gray-500 mt-0.5">{r.university}</p>
                      <div className="flex items-center gap-3 mt-2 text-sm">
                        <span className="text-purple-700 font-semibold">{r.amount}</span>
                        <span className="text-gray-300">|</span>
                        <span className="text-gray-500">{r.scholarship}</span>
                      </div>
                    </div>
                    <span className="text-xs font-medium bg-green-100 text-green-700 px-2.5 py-1 rounded-full flex-shrink-0">受給中</span>
                  </div>

                  {/* Activity */}
                  <div className="mt-4 bg-gray-50 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Activity className="w-4 h-4 text-purple-500" />
                      <span className="text-xs font-semibold text-gray-600">最新の活動報告</span>
                      <span className="text-xs text-gray-400 ml-auto">{r.activityUpdated} 更新</span>
                    </div>
                    <p className="text-sm text-gray-700 leading-relaxed">{r.currentActivity}</p>
                  </div>

                  {/* Footer */}
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-3 text-xs text-gray-400">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {r.startDate} 〜 {r.endDate}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="flex items-center gap-1.5 text-xs text-gray-600 border border-gray-200 hover:border-purple-300 hover:text-purple-600 px-3 py-1.5 rounded-lg transition-colors">
                        <MessageSquare className="w-3.5 h-3.5" />
                        メッセージ ({r.messages})
                      </button>
                      <button className="flex items-center gap-1.5 text-xs text-gray-600 border border-gray-200 hover:border-indigo-300 hover:text-indigo-600 px-3 py-1.5 rounded-lg transition-colors">
                        <FileText className="w-3.5 h-3.5" />
                        報告書 ({r.reports})
                      </button>
                      <button className="flex items-center gap-1.5 text-xs bg-purple-600 hover:bg-purple-700 text-white px-3 py-1.5 rounded-lg transition-colors">
                        <UserCheck className="w-3.5 h-3.5" />
                        プロフィール
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
