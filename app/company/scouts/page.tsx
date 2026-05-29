"use client";

import { useState } from "react";
import { Search, Filter, Send, GraduationCap, X } from "lucide-react";

const students = [
  { id: "1", name: "佐藤 美咲", university: "大阪大学", faculty: "工学部 情報科学科", grade: "学部3年", major: "情報工学", gpa: "3.9", skills: ["Python", "機械学習", "Keras"], bio: "AIと社会実装に興味を持つ学生。プログラミングコンテスト入賞経験あり。" },
  { id: "2", name: "山田 拓郎", university: "東京大学", faculty: "大学院 情報理工学系研究科", grade: "修士1年", major: "人工知能", gpa: "4.0", skills: ["C++", "PyTorch", "CUDA"], bio: "コンピュータビジョン研究室所属。国際学会投稿経験あり。" },
  { id: "3", name: "川口 あおい", university: "京都大学", faculty: "理学部 数学科", grade: "学部4年", major: "数学・統計", gpa: "3.8", skills: ["R", "Python", "統計解析"], bio: "統計学と機械学習の融合研究に取り組み中。競技数学にも参加。" },
  { id: "4", name: "中島 健", university: "東北大学", faculty: "工学部 電気情報物理工学科", grade: "博士1年", major: "ロボット工学", gpa: "3.7", skills: ["ROS", "C++", "MATLAB"], bio: "移動ロボットの自律制御を研究。複数のロボットコンテスト入賞。" },
  { id: "5", name: "林 奈々", university: "名古屋大学", faculty: "情報学部", grade: "学部3年", major: "ヒューマンコンピュータインタラクション", gpa: "3.6", skills: ["JavaScript", "React", "UX設計"], bio: "ユーザー体験デザインへの情熱を持つ。デザインハッカソン優勝経験。" },
  { id: "6", name: "伊藤 誠", university: "九州大学", faculty: "システム情報科学府", grade: "修士2年", major: "セキュリティ", gpa: "3.9", skills: ["セキュリティ", "Python", "C"], bio: "サイバーセキュリティ研究室でマルウェア解析を研究。CTF上位入賞経験あり。" },
];

const grades = ["すべて", "学部2年", "学部3年", "学部4年", "修士1年", "修士2年", "博士1年", "博士2年"];
const majors = ["すべて", "情報工学", "人工知能", "数学・統計", "ロボット工学", "セキュリティ"];

export default function CompanyScoutsPage() {
  const [selectedStudent, setSelectedStudent] = useState<typeof students[0] | null>(null);
  const [scoutMessage, setScoutMessage] = useState("");
  const [sentScouts, setSentScouts] = useState<string[]>([]);

  const handleSendScout = () => {
    if (selectedStudent) {
      setSentScouts([...sentScouts, selectedStudent.id]);
      setSelectedStudent(null);
      setScoutMessage("");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">スカウト</h1>
          <p className="text-gray-500 text-sm mt-1">優秀な学生を発見してスカウトを送りましょう</p>
        </div>
        <div className="text-sm text-gray-500 bg-white border border-gray-200 px-4 py-2 rounded-lg">
          送付済み: <span className="font-bold text-purple-700">{sentScouts.length}件</span>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-100 p-4 space-y-3">
        <div className="flex items-center gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="氏名・大学・スキルで検索..."
              className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <button className="flex items-center gap-2 text-sm text-gray-600 border border-gray-200 px-3 py-2.5 rounded-xl hover:bg-gray-50">
            <Filter className="w-4 h-4" />
            詳細絞り込み
          </button>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-gray-500">学年:</span>
            <div className="flex items-center gap-1">
              {grades.slice(0, 5).map((g) => (
                <button key={g} className={`text-xs px-2.5 py-1 rounded-lg transition-colors ${g === "すべて" ? "bg-purple-100 text-purple-700 font-medium" : "text-gray-500 hover:bg-gray-100"}`}>
                  {g}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-gray-500">専攻:</span>
            <div className="flex items-center gap-1">
              {majors.slice(0, 4).map((m) => (
                <button key={m} className={`text-xs px-2.5 py-1 rounded-lg transition-colors ${m === "すべて" ? "bg-purple-100 text-purple-700 font-medium" : "text-gray-500 hover:bg-gray-100"}`}>
                  {m}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Student cards */}
      <div className="grid grid-cols-2 xl:grid-cols-3 gap-4">
        {students.map((student) => {
          const isSent = sentScouts.includes(student.id);
          return (
            <div key={student.id} className={`bg-white rounded-xl border hover:shadow-md transition-all overflow-hidden ${isSent ? "border-green-200 bg-green-50/30" : "border-gray-100"}`}>
              <div className="p-5">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-11 h-11 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                    {student.name[0]}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-gray-900">{student.name}</h3>
                    <div className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                      <GraduationCap className="w-3 h-3" />
                      {student.university} · {student.grade}
                    </div>
                  </div>
                </div>

                <p className="text-xs text-gray-500 leading-relaxed mb-3 line-clamp-2">{student.bio}</p>

                <div className="flex flex-wrap gap-1 mb-3">
                  {student.skills.map((skill) => (
                    <span key={skill} className="text-xs bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full">{skill}</span>
                  ))}
                </div>

                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs text-gray-500">{student.major}</span>
                  <span className={`text-xs font-bold ${parseFloat(student.gpa) >= 3.8 ? "text-green-700" : "text-gray-600"}`}>
                    GPA {student.gpa}
                  </span>
                </div>

                {isSent ? (
                  <div className="w-full text-center text-xs font-medium text-green-700 bg-green-100 py-2 rounded-lg">
                    スカウト送付済み ✓
                  </div>
                ) : (
                  <button
                    onClick={() => setSelectedStudent(student)}
                    className="w-full flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold py-2 rounded-lg transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                    スカウトを送る
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Scout modal */}
      {selectedStudent && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h2 className="font-semibold text-gray-900">スカウトを送る</h2>
              <button onClick={() => setSelectedStudent(null)} className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-3">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold">
                  {selectedStudent.name[0]}
                </div>
                <div>
                  <div className="font-medium text-gray-900">{selectedStudent.name}</div>
                  <div className="text-xs text-gray-500">{selectedStudent.university} · {selectedStudent.grade}</div>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">対象奨学金（任意）</label>
                <select className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500">
                  <option value="">奨学金を選択（任意）</option>
                  <option>未来テック奨学プログラム 2026</option>
                  <option>エンジニア育成奨学金 2026</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">スカウトメッセージ</label>
                <textarea
                  rows={5}
                  value={scoutMessage}
                  onChange={(e) => setScoutMessage(e.target.value)}
                  placeholder={`${selectedStudent.name}様へのスカウトメッセージを入力してください。\n\n例: 貴殿のAI・機械学習分野でのご実績を拝見し、ぜひ当社の奨学金プログラムにご参加いただきたくご連絡いたしました。...`}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <div className="flex items-center justify-end gap-3">
                <button onClick={() => setSelectedStudent(null)} className="text-sm text-gray-600 border border-gray-200 px-4 py-2 rounded-lg hover:bg-gray-50">
                  キャンセル
                </button>
                <button
                  onClick={handleSendScout}
                  disabled={!scoutMessage.trim()}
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
