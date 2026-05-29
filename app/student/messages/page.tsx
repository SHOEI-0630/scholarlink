"use client";

import { useState } from "react";
import { Send, Search, MoreVertical } from "lucide-react";

const conversations = [
  {
    id: "1",
    company: "株式会社未来テック",
    scholarship: "未来テック奨学プログラム 2026",
    lastMessage: "書類選考を通過しました。面接の日程についてご連絡します。",
    time: "2時間前",
    unread: 2,
    messages: [
      { id: "1", sender: "company", content: "田中様、この度はご応募いただきありがとうございます。書類をお送りいただきましたが、成績証明書の原本も必要となります。追加でご用意いただけますでしょうか。", time: "2026-05-20 10:30" },
      { id: "2", sender: "student", content: "ご連絡ありがとうございます。成績証明書の原本については、大学事務局で取得次第お送りいたします。通常1週間程度かかりますが、よろしいでしょうか。", time: "2026-05-20 14:15" },
      { id: "3", sender: "company", content: "問題ございません。お時間をいただけますとのこと、承知いたしました。引き続きよろしくお願いいたします。", time: "2026-05-21 09:00" },
      { id: "4", sender: "company", content: "田中様、書類審査の結果をご報告いたします。この度は書類選考を通過されましたことをお知らせいたします。おめでとうございます。引き続き面接選考を実施させていただきます。日程の調整についてはまた改めてご連絡いたします。", time: "2026-05-27 15:00" },
      { id: "5", sender: "company", content: "書類選考を通過しました。面接の日程についてご連絡します。", time: "2026-05-27 15:05" },
    ],
  },
  {
    id: "2",
    company: "山田財団",
    scholarship: "山田財団 理工学生奨学金",
    lastMessage: "次回面接は5月31日(土) 14:00を予定しています。",
    time: "昨日",
    unread: 0,
    messages: [
      { id: "1", sender: "company", content: "鈴木様（田中様）、山田財団の選考担当でございます。書類審査の結果、次の選考ステップに進んでいただくことになりました。面接の実施について、日程の調整をさせていただきたく存じます。", time: "2026-05-24 11:00" },
      { id: "2", sender: "student", content: "ご連絡いただきありがとうございます。ぜひよろしくお願いいたします。候補日として、5月31日(土)か6月7日(土)が対応可能です。", time: "2026-05-24 13:30" },
      { id: "3", sender: "company", content: "次回面接は5月31日(土) 14:00を予定しています。", time: "2026-05-25 09:00" },
    ],
  },
  {
    id: "3",
    company: "国際教育財団",
    scholarship: "グローバル人材育成奨学金",
    lastMessage: "ご応募いただきありがとうございます。書類を確認中です。",
    time: "2日前",
    unread: 0,
    messages: [
      { id: "1", sender: "company", content: "ご応募いただきありがとうございます。書類を確認中です。", time: "2026-05-27 10:00" },
    ],
  },
];

export default function StudentMessagesPage() {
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
              placeholder="メッセージを検索..."
              className="w-full pl-9 pr-4 py-2 text-sm bg-gray-50 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {conversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => setSelectedId(conv.id)}
              className={`w-full text-left px-4 py-3.5 border-b border-gray-50 hover:bg-gray-50 transition-colors ${selectedId === conv.id ? "bg-indigo-50 border-l-4 border-l-indigo-500" : ""}`}
            >
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 bg-gradient-to-br from-purple-100 to-indigo-100 rounded-full flex items-center justify-center text-purple-600 font-bold text-sm flex-shrink-0">
                  {conv.company[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-sm font-semibold text-gray-900 truncate">{conv.company}</span>
                    <span className="text-xs text-gray-400 flex-shrink-0">{conv.time}</span>
                  </div>
                  <div className="text-xs text-gray-400 truncate mt-0.5">{conv.scholarship}</div>
                  <p className="text-xs text-gray-500 mt-0.5 truncate">{conv.lastMessage}</p>
                </div>
                {conv.unread > 0 && (
                  <span className="w-5 h-5 bg-indigo-500 text-white text-xs font-bold rounded-full flex items-center justify-center flex-shrink-0">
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
              {selected.company[0]}
            </div>
            <div>
              <div className="text-sm font-semibold text-gray-900">{selected.company}</div>
              <div className="text-xs text-gray-400">{selected.scholarship}</div>
            </div>
          </div>
          <button className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-gray-50">
          {selected.messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.sender === "student" ? "justify-end" : "justify-start"}`}>
              {msg.sender === "company" && (
                <div className="w-7 h-7 bg-gradient-to-br from-purple-100 to-indigo-100 rounded-full flex items-center justify-center text-purple-600 font-bold text-xs mr-2 mt-1 flex-shrink-0">
                  {selected.company[0]}
                </div>
              )}
              <div className={`max-w-xs lg:max-w-md ${msg.sender === "student" ? "order-first" : ""}`}>
                <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                  msg.sender === "student"
                    ? "bg-indigo-600 text-white rounded-br-sm"
                    : "bg-white text-gray-800 shadow-sm rounded-bl-sm border border-gray-100"
                }`}>
                  {msg.content}
                </div>
                <div className={`text-xs text-gray-400 mt-1 ${msg.sender === "student" ? "text-right" : "text-left"}`}>
                  {msg.time}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="px-5 py-4 bg-white border-t border-gray-100">
          <div className="flex items-end gap-3">
            <div className="flex-1 relative">
              <textarea
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="メッセージを入力..."
                rows={2}
                className="w-full px-4 py-3 text-sm border border-gray-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <button
              className="w-10 h-10 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl flex items-center justify-center transition-colors flex-shrink-0"
              onClick={() => setNewMessage("")}
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-gray-400 mt-2">丁寧な言葉遣いを心がけましょう</p>
        </div>
      </div>
    </div>
  );
}
