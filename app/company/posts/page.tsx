"use client";

import { useState } from "react";
import {
  GraduationCap,
  ImageIcon,
  Camera,
  MessageSquare,
  CheckCircle2,
  Plus,
} from "lucide-react";

type Post = {
  id: string;
  author: string;
  university: string;
  scholarship: string;
  tag: string;
  date: string;
  caption: string;
  imageCount: number;
  reviewed: boolean;
  source: "navi" | "self";
};

// デモ用モック（画像はSupabaseのStorage接続後に実画像へ差し替え）
const initialPosts: Post[] = [
  {
    id: "1",
    author: "田中 花子",
    university: "東京大学 工学部 3年",
    scholarship: "未来テック奨学プログラム 2026",
    tag: "学会・イベント",
    date: "2026-05-29",
    caption:
      "情報処理学会の全国大会で研究発表を行いました。学会参加を支援いただきありがとうございました。",
    imageCount: 2,
    reviewed: false,
    source: "navi",
  },
  {
    id: "2",
    author: "佐藤 健二",
    university: "東京工業大学 修士1年",
    scholarship: "未来テック奨学プログラム 2026",
    tag: "研究成果",
    date: "2026-05-27",
    caption: "研究室で進めているロボットアームの動作テストの様子です。引き続き取り組みます。",
    imageCount: 1,
    reviewed: true,
    source: "navi",
  },
  {
    id: "3",
    author: "山田 美穂",
    university: "慶應義塾大学 学部4年",
    scholarship: "未来テック奨学プログラム 2026",
    tag: "活動報告",
    date: "2026-05-25",
    caption: "地域の子ども向けプログラミング教室でボランティア講師を務めました。",
    imageCount: 3,
    reviewed: false,
    source: "navi",
  },
];

const filters = [
  { key: "all", label: "すべて" },
  { key: "navi", label: "学生からの報告" },
  { key: "unreviewed", label: "未確認" },
] as const;

export default function CompanyPostsPage() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [filter, setFilter] = useState<(typeof filters)[number]["key"]>("all");

  const markReviewed = (id: string) =>
    setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, reviewed: true } : p)));

  const filtered = posts.filter((p) => {
    if (filter === "navi") return p.source === "navi";
    if (filter === "unreviewed") return !p.reviewed;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">活動報告</h1>
          <p className="text-gray-500 text-sm mt-1">
            奨学金を支援している学生から届いた活動報告と写真を確認できます
          </p>
        </div>
        <button className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
          <Plus className="w-4 h-4" />
          お知らせを投稿
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "報告数", value: posts.length, color: "text-gray-800" },
          { label: "未確認", value: posts.filter((p) => !p.reviewed).length, color: "text-orange-600" },
          { label: "確認済み", value: posts.filter((p) => p.reviewed).length, color: "text-green-600" },
          { label: "支援中の学生", value: 12, color: "text-purple-600" },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl border border-gray-100 p-4 text-center">
            <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
            <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div className="flex items-center gap-2">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`text-xs font-medium px-3 py-1.5 rounded-lg transition-colors ${
              filter === f.key ? "bg-purple-100 text-purple-700" : "text-gray-500 hover:bg-gray-100"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* 活動報告リスト */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-100 p-12 text-center text-gray-400">
          <ImageIcon className="w-10 h-10 mx-auto mb-3" />
          該当する報告がありません
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden"
            >
              <div className="p-5">
                {/* ヘッダー */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center text-purple-600 font-bold text-sm flex-shrink-0">
                    {post.author[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-gray-900 truncate">
                        {post.author}
                      </span>
                      {post.source === "navi" && (
                        <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-indigo-50 text-indigo-600">
                          ナビ経由
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-gray-400 flex items-center gap-1 truncate">
                      <GraduationCap className="w-3 h-3" />
                      {post.university}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-xs bg-purple-50 text-purple-600 px-2 py-0.5 rounded-full font-medium">
                      {post.tag}
                    </span>
                    {!post.reviewed && (
                      <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-orange-100 text-orange-600">
                        未確認
                      </span>
                    )}
                  </div>
                </div>

                {/* 本文 */}
                <p className="text-sm text-gray-700 leading-relaxed mt-3">{post.caption}</p>

                {/* 添付写真 */}
                <PostImages count={post.imageCount} />

                {/* フッター */}
                <div className="flex items-center gap-2 mt-4 pt-3 border-t border-gray-50">
                  <span className="text-xs text-gray-400">{post.date}</span>
                  <div className="ml-auto flex items-center gap-2">
                    {post.reviewed ? (
                      <span className="inline-flex items-center gap-1 text-xs text-green-600 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        確認済み
                      </span>
                    ) : (
                      <button
                        onClick={() => markReviewed(post.id)}
                        className="text-xs font-medium text-purple-600 border border-purple-200 px-3 py-1.5 rounded-lg hover:bg-purple-50 transition-colors"
                      >
                        確認済みにする
                      </button>
                    )}
                    <button className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-600 border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors">
                      <MessageSquare className="w-3.5 h-3.5" />
                      返信する
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

const tileGradients = [
  "from-indigo-100 to-purple-100 text-indigo-400",
  "from-sky-100 to-cyan-100 text-sky-400",
  "from-amber-100 to-orange-100 text-amber-400",
];

// 添付写真のプレースホルダー（実画像はStorage接続後に差し替え）
function PostImages({ count }: { count: number }) {
  if (count <= 0) return null;
  const cols = count === 1 ? "grid-cols-1" : count === 2 ? "grid-cols-2" : "grid-cols-3";
  return (
    <div className={`grid ${cols} gap-2 mt-3`}>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={`aspect-[4/3] rounded-lg bg-gradient-to-br flex flex-col items-center justify-center gap-1 ${
            tileGradients[i % tileGradients.length]
          }`}
        >
          <Camera className="w-6 h-6" />
          <span className="text-[10px] font-medium">活動写真</span>
        </div>
      ))}
    </div>
  );
}
