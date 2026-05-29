import Link from "next/link";
import { Award, FileText, MessageSquare, Clock, ChevronRight, CheckCircle, AlertCircle, Calendar, ArrowRight } from "lucide-react";

const applications = [
  { id: "1", scholarship: "未来テック奨学プログラム", company: "株式会社未来テック", status: "reviewing", amount: "月額5万円", deadline: "2026-06-30" },
  { id: "2", scholarship: "山田財団 理工学生奨学金", company: "山田財団", status: "interview", amount: "年額60万円", deadline: "2026-07-15" },
  { id: "3", scholarship: "グローバル人材育成奨学金", company: "国際教育財団", status: "applied", amount: "月額8万円", deadline: "2026-06-15" },
];

const messages = [
  { id: "1", from: "株式会社未来テック", content: "書類選考を通過しました。面接の日程についてご連絡します。", time: "2時間前", unread: true },
  { id: "2", from: "山田財団", content: "次回面接は5月31日(土) 14:00を予定しています。", time: "昨日", unread: false },
];

const deadlines = [
  { name: "未来テック奨学プログラム", date: "2026-06-30", daysLeft: 32 },
  { name: "グローバル人材育成奨学金", date: "2026-06-15", daysLeft: 17 },
  { name: "AI人材育成奨学プログラム", date: "2026-09-30", daysLeft: 124 },
];

const statusConfig = {
  applied: { label: "応募済み", color: "bg-gray-100 text-gray-600" },
  reviewing: { label: "書類選考中", color: "bg-yellow-100 text-yellow-700" },
  interview: { label: "面接", color: "bg-blue-100 text-blue-700" },
  final: { label: "最終選考", color: "bg-purple-100 text-purple-700" },
  selected: { label: "採用", color: "bg-green-100 text-green-700" },
  rejected: { label: "不採用", color: "bg-red-100 text-red-700" },
};

export default function StudentDashboard() {
  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-700 rounded-2xl p-6 text-white">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-indigo-200 text-sm mb-1">おかえりなさい</p>
            <h1 className="text-2xl font-bold">田中 花子 さん</h1>
            <p className="text-indigo-200 mt-1 text-sm">東京大学 工学部 3年</p>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-center">
            {[
              { value: applications.length, label: "応募中" },
              { value: messages.filter((m) => m.unread).length, label: "未読" },
              { value: deadlines.filter((d) => d.daysLeft <= 30).length, label: "期限近し" },
            ].map((stat) => (
              <div key={stat.label} className="bg-white/10 rounded-xl px-4 py-3">
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-indigo-200 text-xs mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Applications */}
        <div className="col-span-2 space-y-4">
          <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-indigo-500" />
                <h2 className="font-semibold text-gray-900">応募状況</h2>
              </div>
              <Link href="/student/applications" className="text-sm text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
                詳細 <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="divide-y divide-gray-50">
              {applications.map((app) => {
                const status = statusConfig[app.status as keyof typeof statusConfig];
                return (
                  <div key={app.id} className="px-5 py-4 flex items-center justify-between hover:bg-gray-50/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-indigo-100 rounded-lg flex items-center justify-center">
                        <Award className="w-4.5 h-4.5 text-indigo-600" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">{app.scholarship}</div>
                        <div className="text-xs text-gray-400">{app.company} · {app.amount}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${status.color}`}>
                        {status.label}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="px-5 py-3 bg-gray-50">
              <Link href="/student/scholarships" className="flex items-center justify-center gap-2 text-sm text-indigo-600 hover:text-indigo-700 font-medium">
                新しい奨学金を探す <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Messages preview */}
          <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-indigo-500" />
                <h2 className="font-semibold text-gray-900">最近のメッセージ</h2>
                {messages.filter((m) => m.unread).length > 0 && (
                  <span className="text-xs font-bold bg-indigo-500 text-white px-1.5 py-0.5 rounded-full">
                    {messages.filter((m) => m.unread).length}
                  </span>
                )}
              </div>
              <Link href="/student/messages" className="text-sm text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
                すべて <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="divide-y divide-gray-50">
              {messages.map((msg) => (
                <div key={msg.id} className={`px-5 py-4 flex items-start gap-3 hover:bg-gray-50/50 transition-colors ${msg.unread ? "bg-indigo-50/30" : ""}`}>
                  <div className="w-9 h-9 bg-gradient-to-br from-purple-100 to-indigo-100 rounded-full flex items-center justify-center text-purple-600 font-bold text-sm flex-shrink-0">
                    {msg.from[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-gray-900 truncate">{msg.from}</span>
                      <span className="text-xs text-gray-400 flex-shrink-0">{msg.time}</span>
                    </div>
                    <p className="text-sm text-gray-500 mt-0.5 truncate">{msg.content}</p>
                  </div>
                  {msg.unread && <div className="w-2 h-2 bg-indigo-500 rounded-full flex-shrink-0 mt-1.5" />}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Deadlines */}
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-4 h-4 text-orange-500" />
              <h3 className="font-semibold text-gray-900">応募期限</h3>
            </div>
            <div className="space-y-3">
              {deadlines.map((d) => (
                <div key={d.name} className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                    d.daysLeft <= 14 ? "bg-red-100 text-red-700" :
                    d.daysLeft <= 30 ? "bg-orange-100 text-orange-700" :
                    "bg-gray-100 text-gray-600"
                  }`}>
                    {d.daysLeft}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-gray-800 truncate">{d.name}</div>
                    <div className="text-xs text-gray-400 mt-0.5 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {d.date}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Progress tips */}
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl border border-indigo-100 p-5">
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-indigo-500" />
              プロフィール完成度
            </h3>
            <div className="mb-3">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-gray-600">完成度</span>
                <span className="font-semibold text-indigo-700">72%</span>
              </div>
              <div className="h-2 bg-indigo-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full" style={{ width: "72%" }} />
              </div>
            </div>
            <div className="space-y-2">
              {[
                { text: "基本情報", done: true },
                { text: "学歴情報", done: true },
                { text: "自己PR", done: false },
                { text: "写真", done: false },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-2 text-xs">
                  {item.done ? (
                    <CheckCircle className="w-3.5 h-3.5 text-green-500" />
                  ) : (
                    <AlertCircle className="w-3.5 h-3.5 text-gray-300" />
                  )}
                  <span className={item.done ? "text-gray-600 line-through" : "text-gray-700"}>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
