import { KanbanSquare, Users } from "lucide-react";

const stages = [
  { id: "applied", label: "応募中", color: "bg-gray-100 border-gray-300", headerColor: "bg-gray-200 text-gray-700", count: 47 },
  { id: "reviewing", label: "書類選考", color: "bg-yellow-50 border-yellow-200", headerColor: "bg-yellow-100 text-yellow-800", count: 34 },
  { id: "interview", label: "面接", color: "bg-blue-50 border-blue-200", headerColor: "bg-blue-100 text-blue-800", count: 28 },
  { id: "final", label: "最終選考", color: "bg-purple-50 border-purple-200", headerColor: "bg-purple-100 text-purple-800", count: 21 },
  { id: "selected", label: "採用", color: "bg-green-50 border-green-200", headerColor: "bg-green-100 text-green-800", count: 12 },
];

const kanbanCards: Record<string, Array<{ name: string; university: string; scholarship: string; priority?: string }>> = {
  applied: [
    { name: "佐藤 美咲", university: "大阪大学", scholarship: "グローバル人材育成奨学金" },
    { name: "小林 祐樹", university: "筑波大学", scholarship: "未来テック奨学プログラム" },
    { name: "加藤 亜美", university: "神戸大学", scholarship: "山田財団 理工学生奨学金" },
    { name: "吉田 健司", university: "広島大学", scholarship: "AI人材育成奨学プログラム" },
  ],
  reviewing: [
    { name: "田中 花子", university: "東京大学", scholarship: "未来テック奨学プログラム", priority: "high" },
    { name: "中村 玲奈", university: "東北大学", scholarship: "グローバル人材育成奨学金" },
    { name: "松本 真理", university: "慶應義塾大学", scholarship: "STEM女性リーダー奨学金", priority: "high" },
  ],
  interview: [
    { name: "鈴木 一郎", university: "京都大学", scholarship: "山田財団 理工学生奨学金", priority: "high" },
    { name: "高橋 愛", university: "早稲田大学", scholarship: "グローバル人材育成奨学金" },
  ],
  final: [
    { name: "山本 拓也", university: "北海道大学", scholarship: "AI人材育成奨学プログラム", priority: "high" },
    { name: "伊藤 健太", university: "名古屋大学", scholarship: "STEM女性リーダー奨学金" },
  ],
  selected: [
    { name: "田村 拓海", university: "東京工業大学", scholarship: "未来テック奨学プログラム" },
    { name: "森田 愛子", university: "一橋大学", scholarship: "グローバル人材育成奨学金" },
  ],
};

export default function AdminProgressPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">選考進捗</h1>
          <p className="text-gray-500 text-sm mt-1">カンバンボードで全応募の選考状況を管理</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600 bg-white border border-gray-200 rounded-lg px-4 py-2">
          <Users className="w-4 h-4 text-indigo-500" />
          <span>総応募数:</span>
          <span className="font-bold text-gray-900">{stages.reduce((a, s) => a + s.count, 0)}件</span>
        </div>
      </div>

      {/* Summary bar */}
      <div className="bg-white rounded-xl border border-gray-100 p-4">
        <div className="flex items-center gap-2 mb-3">
          <KanbanSquare className="w-4 h-4 text-indigo-500" />
          <span className="text-sm font-semibold text-gray-700">選考ファネル</span>
        </div>
        <div className="flex items-center gap-1 h-8 rounded-lg overflow-hidden">
          {stages.map((stage) => {
            const total = stages.reduce((a, s) => a + s.count, 0);
            const pct = (stage.count / total) * 100;
            const colors = ["bg-gray-400", "bg-yellow-400", "bg-blue-500", "bg-purple-500", "bg-green-500"];
            const idx = stages.findIndex((s) => s.id === stage.id);
            return (
              <div
                key={stage.id}
                className={`${colors[idx]} flex items-center justify-center text-white text-xs font-medium transition-all hover:opacity-90`}
                style={{ width: `${pct}%` }}
                title={`${stage.label}: ${stage.count}件`}
              >
                {pct > 8 && `${stage.count}`}
              </div>
            );
          })}
        </div>
        <div className="flex items-center gap-4 mt-2">
          {stages.map((stage, idx) => {
            const colors = ["bg-gray-400", "bg-yellow-400", "bg-blue-500", "bg-purple-500", "bg-green-500"];
            return (
              <div key={stage.id} className="flex items-center gap-1.5 text-xs text-gray-500">
                <div className={`w-2 h-2 rounded-full ${colors[idx]}`} />
                {stage.label} ({stage.count})
              </div>
            );
          })}
        </div>
      </div>

      {/* Kanban Board */}
      <div className="flex gap-4 overflow-x-auto pb-4">
        {stages.map((stage) => {
          const cards = kanbanCards[stage.id] || [];
          return (
            <div key={stage.id} className={`flex-shrink-0 w-64 rounded-xl border-2 ${stage.color} overflow-hidden`}>
              {/* Column header */}
              <div className={`px-4 py-3 ${stage.headerColor} flex items-center justify-between`}>
                <span className="text-sm font-semibold">{stage.label}</span>
                <span className="text-xs font-bold bg-white/60 px-2 py-0.5 rounded-full">{stage.count}</span>
              </div>

              {/* Cards */}
              <div className="p-3 space-y-2">
                {cards.map((card) => (
                  <div
                    key={card.name}
                    className="bg-white rounded-lg border border-gray-100 p-3 hover:shadow-md transition-shadow cursor-pointer hover:border-indigo-200"
                  >
                    {card.priority === "high" && (
                      <div className="flex items-center gap-1 text-xs font-medium text-orange-600 mb-1.5">
                        <span className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
                        優先対応
                      </div>
                    )}
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="w-7 h-7 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full flex items-center justify-center text-indigo-600 font-semibold text-xs flex-shrink-0">
                        {card.name[0]}
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-gray-900 truncate">{card.name}</div>
                        <div className="text-xs text-gray-400 truncate">{card.university}</div>
                      </div>
                    </div>
                    <div className="text-xs text-gray-500 truncate bg-gray-50 rounded px-2 py-1 mt-2">
                      {card.scholarship}
                    </div>
                  </div>
                ))}

                {/* Drop hint */}
                <div className="border-2 border-dashed border-gray-200 rounded-lg p-3 text-center text-xs text-gray-300">
                  + ここに移動
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
