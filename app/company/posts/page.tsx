"use client";

import { useState } from "react";
import { Plus, Edit, Trash2, Eye, Heart, MessageCircle, BarChart3 } from "lucide-react";

const posts = [
  {
    id: "1",
    content: "【募集開始】未来テック奨学プログラム2026の募集を開始しました！今年度は特にAI・機械学習分野に取り組む学生を歓迎します。",
    date: "2026-05-29",
    likes: 34,
    comments: 8,
    views: 412,
    status: "published",
    tag: "奨学金募集",
  },
  {
    id: "2",
    content: "【受給者インタビュー】昨年度の受給者、鈴木一郎さんに活動報告をいただきました。「奨学金のおかげで研究に専念できました」とのこと。",
    date: "2026-05-27",
    likes: 52,
    comments: 12,
    views: 867,
    status: "published",
    tag: "活動報告",
  },
  {
    id: "3",
    content: "【予告】来週、新しい奨学金プログラムの発表を予定しています。デザイン・クリエイティブ系の学生の方に特に関心を持っていただける内容です。",
    date: "2026-06-01",
    likes: 0,
    comments: 0,
    views: 0,
    status: "scheduled",
    tag: "お知らせ",
  },
  {
    id: "4",
    content: "インターンシップ参加者募集中！奨学金受給者限定の特別枠があります。",
    date: "",
    likes: 0,
    comments: 0,
    views: 0,
    status: "draft",
    tag: "イベント",
  },
];

const statusConfig = {
  published: { label: "公開中", color: "bg-green-100 text-green-700" },
  scheduled: { label: "予約済み", color: "bg-blue-100 text-blue-700" },
  draft: { label: "下書き", color: "bg-gray-100 text-gray-600" },
};

export default function CompanyPostsPage() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">投稿管理</h1>
          <p className="text-gray-500 text-sm mt-1">学生フィードへの投稿を管理します</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4" />
          新規投稿
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "公開中", value: posts.filter((p) => p.status === "published").length, color: "text-green-700" },
          { label: "総いいね数", value: posts.reduce((a, p) => a + p.likes, 0), color: "text-red-600" },
          { label: "総コメント", value: posts.reduce((a, p) => a + p.comments, 0), color: "text-blue-600" },
          { label: "総表示数", value: posts.reduce((a, p) => a + p.views, 0), color: "text-purple-600" },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl border border-gray-100 p-4 text-center">
            <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
            <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Posts list */}
      <div className="space-y-4">
        {posts.map((post) => {
          const status = statusConfig[post.status as keyof typeof statusConfig];
          return (
            <div key={post.id} className="bg-white rounded-xl border border-gray-100 hover:shadow-md transition-shadow overflow-hidden">
              <div className="px-6 py-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${status.color}`}>{status.label}</span>
                      <span className="text-xs bg-purple-50 text-purple-600 px-2 py-0.5 rounded-full font-medium">{post.tag}</span>
                      {post.date && <span className="text-xs text-gray-400">{post.date}</span>}
                    </div>
                    <p className="text-sm text-gray-700 leading-relaxed">{post.content}</p>
                    {post.status === "published" && (
                      <div className="flex items-center gap-4 mt-3 text-sm text-gray-400">
                        <span className="flex items-center gap-1"><Heart className="w-3.5 h-3.5 text-red-400" />{post.likes}</span>
                        <span className="flex items-center gap-1"><MessageCircle className="w-3.5 h-3.5 text-blue-400" />{post.comments}</span>
                        <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5 text-gray-400" />{post.views}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    {post.status === "published" && (
                      <button className="p-1.5 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors">
                        <BarChart3 className="w-4 h-4" />
                      </button>
                    )}
                    <button className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* New post modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h2 className="font-semibold text-gray-900">新規投稿</h2>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600 text-xl">×</button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">タグ</label>
                <select className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500">
                  <option>奨学金募集</option>
                  <option>活動報告</option>
                  <option>お知らせ</option>
                  <option>イベント</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">投稿内容</label>
                <textarea
                  rows={5}
                  placeholder="投稿内容を入力してください..."
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <div className="flex items-center justify-end gap-3">
                <button onClick={() => setShowModal(false)} className="text-sm text-gray-600 border border-gray-200 px-4 py-2 rounded-lg hover:bg-gray-50">
                  下書き保存
                </button>
                <button onClick={() => setShowModal(false)} className="text-sm bg-purple-600 hover:bg-purple-700 text-white font-medium px-4 py-2 rounded-lg transition-colors">
                  公開する
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
