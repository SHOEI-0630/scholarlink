"use client";

import Link from "next/link";
import { useState } from "react";
import { Send, ArrowLeft, GraduationCap, Building2, MoreVertical } from "lucide-react";

// Shared conversation view - can be used by both student and company
const mockConversation = {
  id: "1",
  student: { name: "田中 花子", university: "東京大学 工学部 3年" },
  company: { name: "株式会社未来テック", scholarship: "未来テック奨学プログラム 2026" },
  messages: [
    { id: "1", sender: "company", content: "田中様、この度はご応募いただきありがとうございます。書類審査の結果、書類選考を通過されましたことをお知らせいたします。", time: "2026-05-27 09:00", read: true },
    { id: "2", sender: "student", content: "ご連絡いただきありがとうございます。書類選考通過のお知らせ、大変うれしく思います。どうぞよろしくお願いいたします。", time: "2026-05-27 10:30", read: true },
    { id: "3", sender: "company", content: "面接日程についてご調整をお願いしたいと思います。以下の日程でいかがでしょうか。\n・5月31日（土） 14:00〜15:00\n・6月1日（日） 10:00〜11:00", time: "2026-05-27 11:00", read: true },
    { id: "4", sender: "student", content: "ありがとうございます。5月31日（土）14:00でお願いいたします。", time: "2026-05-27 15:00", read: true },
    { id: "5", sender: "company", content: "承知いたしました。5月31日（土）14:00に確定いたします。ZoomのURLは当日までにお送りします。", time: "2026-05-27 16:00", read: false },
  ],
};

export default function ConversationPage({ params }: { params: { id: string } }) {
  const [newMessage, setNewMessage] = useState("");
  const conv = mockConversation;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-4">
        <Link href="/student/messages" className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div className="flex items-center gap-3 flex-1">
          <div className="w-9 h-9 bg-gradient-to-br from-purple-100 to-indigo-100 rounded-full flex items-center justify-center text-purple-700 font-bold">
            {conv.company.name[0]}
          </div>
          <div>
            <div className="font-semibold text-gray-900 text-sm">{conv.company.name}</div>
            <div className="text-xs text-gray-400 flex items-center gap-1">
              <Building2 className="w-3 h-3" />
              {conv.company.scholarship}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 text-xs text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full">
            <GraduationCap className="w-3 h-3" />
            {conv.student.name} · {conv.student.university}
          </div>
          <button className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 max-w-3xl mx-auto w-full">
        {conv.messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === "student" ? "justify-end" : "justify-start"}`}>
            {msg.sender === "company" && (
              <div className="w-8 h-8 bg-gradient-to-br from-purple-100 to-indigo-100 rounded-full flex items-center justify-center text-purple-700 font-bold text-sm mr-2 mt-1 flex-shrink-0">
                {conv.company.name[0]}
              </div>
            )}
            <div className="max-w-sm lg:max-w-lg">
              <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
                msg.sender === "student"
                  ? "bg-indigo-600 text-white rounded-br-sm"
                  : "bg-white text-gray-800 shadow-sm rounded-bl-sm border border-gray-100"
              }`}>
                {msg.content}
              </div>
              <div className={`text-xs text-gray-400 mt-1 flex items-center gap-1 ${msg.sender === "student" ? "justify-end" : "justify-start"}`}>
                {msg.time}
                {msg.sender === "student" && (
                  <span className={`${msg.read ? "text-indigo-400" : "text-gray-300"}`}>
                    {msg.read ? "既読" : "未読"}
                  </span>
                )}
              </div>
            </div>
            {msg.sender === "student" && (
              <div className="w-8 h-8 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm ml-2 mt-1 flex-shrink-0">
                {conv.student.name[0]}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="bg-white border-t border-gray-200 px-4 py-3">
        <div className="max-w-3xl mx-auto flex items-end gap-3">
          <div className="flex-1">
            <textarea
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="メッセージを入力..."
              rows={2}
              className="w-full px-4 py-3 text-sm border border-gray-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <button
            className="w-10 h-10 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl flex items-center justify-center transition-colors flex-shrink-0 mb-0.5"
            onClick={() => setNewMessage("")}
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
