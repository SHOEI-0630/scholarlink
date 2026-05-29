import { Award, Calendar, ChevronRight, Clock, CheckCircle, XCircle, AlertCircle } from "lucide-react";

const applications = [
  {
    id: "1",
    scholarship: "未来テック奨学プログラム 2026",
    company: "株式会社未来テック",
    amount: "月額5万円",
    status: "reviewing",
    appliedAt: "2026-05-10",
    updatedAt: "2026-05-27",
    deadline: "2026-06-30",
    stages: ["applied", "reviewing", "interview", "final", "selected"],
    currentStage: 1,
    notes: "書類審査中です。結果は6月10日頃にメールでお知らせします。",
  },
  {
    id: "2",
    scholarship: "山田財団 理工学生奨学金",
    company: "山田財団",
    amount: "年額60万円",
    status: "interview",
    appliedAt: "2026-04-20",
    updatedAt: "2026-05-25",
    deadline: "2026-07-15",
    stages: ["applied", "reviewing", "interview", "final", "selected"],
    currentStage: 2,
    notes: "面接は5月31日(土) 14:00を予定しています。担当者よりご連絡します。",
  },
  {
    id: "3",
    scholarship: "グローバル人材育成奨学金",
    company: "国際教育財団",
    amount: "月額8万円",
    status: "applied",
    appliedAt: "2026-05-26",
    updatedAt: "2026-05-26",
    deadline: "2026-06-15",
    stages: ["applied", "reviewing", "interview", "final", "selected"],
    currentStage: 0,
    notes: "",
  },
  {
    id: "4",
    scholarship: "地方創生奨学金 2025",
    company: "地域振興財団",
    amount: "年額48万円",
    status: "rejected",
    appliedAt: "2025-10-15",
    updatedAt: "2025-12-01",
    deadline: "2025-12-31",
    stages: ["applied", "reviewing", "interview", "final", "selected"],
    currentStage: 1,
    notes: "書類選考にて選考外となりました。ご応募いただきありがとうございました。",
  },
];

const statusConfig = {
  applied: { label: "応募済み", color: "bg-gray-100 text-gray-600", icon: <Clock className="w-4 h-4" /> },
  reviewing: { label: "書類選考中", color: "bg-yellow-100 text-yellow-700", icon: <AlertCircle className="w-4 h-4" /> },
  interview: { label: "面接", color: "bg-blue-100 text-blue-700", icon: <AlertCircle className="w-4 h-4" /> },
  final: { label: "最終選考", color: "bg-purple-100 text-purple-700", icon: <AlertCircle className="w-4 h-4" /> },
  selected: { label: "採用", color: "bg-green-100 text-green-700", icon: <CheckCircle className="w-4 h-4" /> },
  rejected: { label: "不採用", color: "bg-red-100 text-red-700", icon: <XCircle className="w-4 h-4" /> },
};

const stageLabels = ["応募", "書類選考", "面接", "最終選考", "採用"];

export default function StudentApplicationsPage() {
  const active = applications.filter((a) => a.status !== "rejected" && a.status !== "selected");
  const past = applications.filter((a) => a.status === "rejected" || a.status === "selected");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">応募状況</h1>
        <p className="text-gray-500 text-sm mt-1">各奨学金の選考進捗を確認できます</p>
      </div>

      {/* Active applications */}
      <div>
        <h2 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
          <span className="w-2 h-2 bg-indigo-500 rounded-full" />
          選考中 ({active.length}件)
        </h2>
        <div className="space-y-4">
          {active.map((app) => {
            const status = statusConfig[app.status as keyof typeof statusConfig];
            return (
              <div key={app.id} className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                {/* Header */}
                <div className="px-6 pt-5 pb-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 bg-indigo-100 rounded-xl flex items-center justify-center">
                        <Award className="w-5 h-5 text-indigo-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{app.scholarship}</h3>
                        <p className="text-sm text-gray-500">{app.company}</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className={`inline-flex items-center gap-1.5 text-sm font-medium px-3 py-1 rounded-full ${status.color}`}>
                        {status.icon}
                        {status.label}
                      </span>
                      <span className="text-xs font-bold text-indigo-700">{app.amount}</span>
                    </div>
                  </div>

                  {/* Progress */}
                  <div className="mt-5">
                    <div className="flex items-center relative">
                      {stageLabels.map((stage, idx) => {
                        const isDone = idx < app.currentStage;
                        const isCurrent = idx === app.currentStage;
                        const isRejected = app.status === "rejected" && idx === app.currentStage;
                        return (
                          <div key={stage} className="flex-1 flex flex-col items-center relative">
                            {idx > 0 && (
                              <div className={`absolute top-3.5 -translate-y-1/2 -left-1/2 right-1/2 h-0.5 ${isDone ? "bg-indigo-500" : "bg-gray-200"}`} />
                            )}
                            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold z-10 border-2 ${
                              isRejected ? "bg-red-100 border-red-300 text-red-600" :
                              isDone ? "bg-indigo-500 border-indigo-500 text-white" :
                              isCurrent ? "bg-white border-indigo-500 text-indigo-600" :
                              "bg-white border-gray-200 text-gray-300"
                            }`}>
                              {isDone ? <CheckCircle className="w-4 h-4" /> : idx + 1}
                            </div>
                            <span className={`text-xs mt-1.5 font-medium ${isCurrent ? "text-indigo-700" : isDone ? "text-gray-600" : "text-gray-300"}`}>
                              {stage}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Notes */}
                {app.notes && (
                  <div className="mx-5 mb-4 bg-blue-50 rounded-lg p-3 border border-blue-100">
                    <p className="text-sm text-blue-800">{app.notes}</p>
                  </div>
                )}

                {/* Footer */}
                <div className="px-5 pb-4 flex items-center justify-between text-xs text-gray-400">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> 応募日: {app.appliedAt}</span>
                    <span>更新: {app.updatedAt}</span>
                  </div>
                  <button className="flex items-center gap-1 text-indigo-600 hover:text-indigo-700 font-medium">
                    詳細 <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Past applications */}
      {past.length > 0 && (
        <div>
          <h2 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
            <span className="w-2 h-2 bg-gray-400 rounded-full" />
            過去の応募 ({past.length}件)
          </h2>
          <div className="space-y-3">
            {past.map((app) => {
              const status = statusConfig[app.status as keyof typeof statusConfig];
              return (
                <div key={app.id} className="bg-white rounded-xl border border-gray-100 px-5 py-4 flex items-center gap-4 opacity-70 hover:opacity-100 transition-opacity">
                  <div className="w-9 h-9 bg-gray-100 rounded-lg flex items-center justify-center">
                    <Award className="w-4 h-4 text-gray-400" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-gray-700">{app.scholarship}</div>
                    <div className="text-xs text-gray-400">{app.company}</div>
                  </div>
                  <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${status.color}`}>
                    {status.icon}
                    {status.label}
                  </span>
                  <span className="text-xs text-gray-400">{app.updatedAt}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
