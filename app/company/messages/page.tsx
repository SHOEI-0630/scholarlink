"use client";

import { useState } from "react";
import { Send, Search, MoreVertical, GraduationCap } from "lucide-react";

const conversations = [
  {
    id: "1",
    student: "田中 花子",
    university: "東京大学 工学部 3年",
    scholarship: "未来テック奨学プログラム 2026",
    status: "reviewing",
    lastMessage: "ありがとうございます。面接の日程について確認いたします。",
    time: "2時間前",
    unread: 1,
    messages: [
      { id: "1", sender: "company", content: "田中様、この度はご応募いただきありがとうございます。書類審査の結果、次の選考ステップへのご招待をお知らせいたします。詳細については以下をご確認ください。", time: "2026-05-27 09:00" },
      { id: "2", sender: "student", content: "ご連絡いただきありがとうございます。書類選考通過のお知らせ、大変うれしく思います。どうぞよろしくお願いいたします。", time: "2026-05-27 10:30" },
      { id: "3", sender: "company", content: "面接日程についてご調整をお願いしたいと思います。以下の日程でいかがでしょうか。\n・5月31日（土） 14:00〜15:00\n・6月1日（日） 10:00〜11:00\n・6月7日（土） 14:00〜15:00", time: "2026-05-27 11:00" },
      { id: "4", sender: "student", content: "ありがとうございます。面接の日程について確認いたします。", time: "2026-05-27 15:00" },
    ],
  },
  {
    id: "2",
    student: "佐藤 健二",
    university: "東京工業大学 修士1年",
    scholarship: "未来テック奨学プログラム 2026",
    status: "interview",
    lastMessage: "面接のお時間をいただき、ありがとうございました。",
    time: "昨日",
    unread: 0,
    messages: [
      { id: "1", sender: "company", content: "佐藤様、面接のお時間を設けていただきありがとうございます。5月30日10:00よりオンラインにてお話しできることを楽しみにしております。", time: "2026-05-26 14:00" },
      { id: "2", sender: "student", content: "面接のお時間をいただき、ありがとうございました。", time: "2026-05-26 18:00" },
    ],
  },
  {
    id: "3",
    student: "山田 美穂",
    university: "慶應義塾大学 学部4年",
    scholarship: "未来テック奨学プログラム 2026",
    status: "applied",
    lastMessage: "ご応募いただきありがとうございます。書類を確認中です。",
    time: "2日前",
    unread: 0,
    messages: [
      { id: "1", sender: "company", content: "ご応募いただきありがとうございます。書類を確認中です。", time: "2026-05-27 10:00" },
    ],
  },
];

const statusColors: Record<string, string> = {
  applied: "bg-gray-100 text-gray-600",
  reviewing: "bg-yellow-100 text-yellow-700",
  interview: "bg-blue-100 text-blue-700",
  final: "bg-purple-100 text-purple-700",
  selected: "bg-green-100 text-green-700",
};
const statusLabels: Record<string, string> = {
  applied: "応募済み",
  reviewing: "書類選考中",
  interview: "面接",
  final: "最終選考",
  selected: "採用",
};

export default function CompanyMessagesPage() {
  const [selectedId, setSelectedId] = useState(conversations[0].id);
  const [newMessage, setNewMessage] = useState("");

  const selected = conversations.find((c) => c.id === selectedId)!;

  return (
    <div className="h-[calc(100vh-8rem)] flex gap-0 bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm">
      {/* Sidebar */}
      <div className="w-72 flex-shrink-0 border-r border-gray-100 flex flex-col">
        <div className="p-4 border-b border-gray-100">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="学生名・奨学金で検索..."
              className="w-full pl-9 pr-4 py-2 text-sm bg-gray-50 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {conversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => setSelectedId(conv.id)}
              className={`w-full text-left px-4 py-3.5 border-b border-gray-50 hover:bg-gray-50 transition-colors ${selectedId === conv.id ? "bg-purple-50 border-l-4 border-l-purple-500" : ""}`}
            >
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 bg-gradient-to-br from-purple-100 to-indigo-100 rounded-full flex items-center justify-center text-purple-600 font-bold text-sm flex-shrink-0">
                  {conv.student[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-sm font-semibold text-gray-900 truncate">{conv.student}</span>
                    <span className="text-xs text-gray-400 flex-shrink-0">{conv.time}</span>
                  </div>
                  <div className="flex items-center gap-1 mt-0.5">
                    <span className={`text-xs font-medium px-1.5 py-0.5 rounded-full ${statusColors[conv.status]}`}>{statusLabels[conv.status]}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5 truncate">{conv.lastMessage}</p>
                </div>
                {conv.unread > 0 && (
                  <span className="w-5 h-5 bg-purple-500 text-white text-xs font-bold rounded-full flex items-center justify-center flex-shrink-0">
                    {conv.unread}
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chat area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between bg-white">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-purple-100 to-indigo-100 rounded-full flex items-center justify-center text-purple-600 font-bold text-sm">
              {selected.student[0]}
            </div>
            <div>
              <div className="text-sm font-semibold text-gray-900">{selected.student}</div>
              <div className="text-xs text-gray-400 flex items-center gap-1">
                <GraduationCap className="w-3 h-3" />
                {selected.university} · {selected.scholarship}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusColors[selected.status]}`}>
              {statusLabels[selected.status]}
            </span>
            <button className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
              <MoreVertical className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-gray-50">
          {selected.messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.sender === "company" ? "justify-end" : "justify-start"}`}>
              {msg.sender === "student" && (
                <div className="w-7 h-7 bg-gradient-to-br from-purple-100 to-indigo-100 rounded-full flex items-center justify-center text-purple-600 font-bold text-xs mr-2 mt-1 flex-shrink-0">
                  {selected.student[0]}
                </div>
              )}
              <div className="max-w-sm lg:max-w-md">
                <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
                  msg.sender === "company"
                    ? "bg-purple-600 text-white rounded-br-sm"
                    : "bg-white text-gray-800 shadow-sm rounded-bl-sm border border-gray-100"
                }`}>
                  {msg.content}
                </div>
                <div className={`text-xs text-gray-400 mt-1 ${msg.sender === "company" ? "text-right" : "text-left"}`}>
                  {msg.time}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="px-5 py-4 bg-white border-t border-gray-100">
          <div className="flex items-end gap-3">
            <div className="flex-1">
              <textarea
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="メッセージを入力（企業担当者として丁寧な文章を心がけましょう）..."
                rows={2}
                className="w-full px-4 py-3 text-sm border border-gray-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <button
              className="w-10 h-10 bg-purple-600 hover:bg-purple-700 text-white rounded-xl flex items-center justify-center transition-colors flex-shrink-0"
              onClick={() => setNewMessage("")}
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
