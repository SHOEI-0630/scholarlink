"use client";

import { useState } from "react";
import {
  Heart,
  MessageCircle,
  Bookmark,
  Send,
  GraduationCap,
  ImageIcon,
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
  images: string[];
  likes: number;
  comments: number;
  liked: boolean;
  reviewed: boolean;
  source: "navi" | "self";
};

// デモ用モック（写真は picsum のサンプル画像）
const initialPosts: Post[] = [
  {
    id: "1",
    author: "田中 花子",
    university: "東京大学 工学部 3年",
    scholarship: "未来テック奨学プログラム 2026",
    tag: "学会・イベント",
    date: "2026-05-29",
    caption:
      "情報処理学会の全国大会で研究発表を行いました！奨学金のおかげで遠方の学会にも参加でき、多くの研究者と交流できました。応援ありがとうございます。",
    images: ["https://picsum.photos/seed/post1a/600/600", "https://picsum.photos/seed/post1b/600/600"],
    likes: 12,
    comments: 3,
    liked: false,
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
    caption:
      "研究室で開発しているロボットアームの動作テストの様子です。日々試行錯誤していますが、少しずつ前進しています。",
    images: ["https://picsum.photos/seed/post2/600/600"],
    likes: 24,
    comments: 5,
    liked: true,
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
    caption:
      "地域の子ども向けプログラミング教室でボランティア講師を務めました。学んだことを社会に還元できて嬉しいです！",
    images: [
      "https://picsum.photos/seed/post3a/600/600",
      "https://picsum.photos/seed/post3b/600/600",
      "https://picsum.photos/seed/post3c/600/600",
    ],
    likes: 41,
    comments: 8,
    liked: false,
    reviewed: false,
    source: "navi",
  },
];

const filters = [
  { key: "all", label: "すべて" },
  { key: "navi", label: "学生からの投稿" },
  { key: "unreviewed", label: "未確認" },
] as const;

export default function CompanyPostsPage() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [filter, setFilter] = useState<(typeof filters)[number]["key"]>("all");

  const toggleLike = (id: string) =>
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
          : p
      )
    );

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
          <h1 className="text-2xl font-bold text-gray-900">投稿フィード</h1>
          <p className="text-gray-500 text-sm mt-1">
            奨学金を支援している学生から届いた活動写真を確認できます
          </p>
        </div>
        <button className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
          <Plus className="w-4 h-4" />
          企業から投稿
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "総投稿数", value: posts.length, color: "text-gray-800" },
          { label: "未確認", value: posts.filter((p) => !p.reviewed).length, color: "text-orange-600" },
          { label: "総いいね数", value: posts.reduce((a, p) => a + p.likes, 0), color: "text-red-600" },
          { label: "総コメント", value: posts.reduce((a, p) => a + p.comments, 0), color: "text-blue-600" },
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

      {/* Feed (Instagram風グリッド) */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-100 p-12 text-center text-gray-400">
          <ImageIcon className="w-10 h-10 mx-auto mb-3" />
          該当する投稿がありません
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-5">
          {filtered.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col"
            >
              {/* ヘッダー */}
              <div className="flex items-center gap-3 px-4 py-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center text-purple-600 font-bold text-sm">
                  {post.author[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-gray-900 truncate">{post.author}</span>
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
                {!post.reviewed && (
                  <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-orange-100 text-orange-600 flex-shrink-0">
                    未確認
                  </span>
                )}
              </div>

              {/* 画像 */}
              <PostImages images={post.images} />

              {/* アクション */}
              <div className="px-4 pt-3 flex items-center gap-4 text-gray-700">
                <button
                  onClick={() => toggleLike(post.id)}
                  className="hover:opacity-70 transition-opacity"
                  aria-label="いいね"
                >
                  <Heart
                    className={`w-5 h-5 ${post.liked ? "fill-red-500 text-red-500" : ""}`}
                  />
                </button>
                <button className="hover:opacity-70 transition-opacity" aria-label="コメント">
                  <MessageCircle className="w-5 h-5" />
                </button>
                <button className="hover:opacity-70 transition-opacity" aria-label="送る">
                  <Send className="w-5 h-5" />
                </button>
                <button className="ml-auto hover:opacity-70 transition-opacity" aria-label="保存">
                  <Bookmark className="w-5 h-5" />
                </button>
              </div>

              {/* 本文 */}
              <div className="px-4 py-3 flex-1">
                <div className="text-sm font-semibold text-gray-900">{post.likes} いいね</div>
                <div className="mt-1 flex items-center gap-2">
                  <span className="text-xs bg-purple-50 text-purple-600 px-2 py-0.5 rounded-full font-medium">
                    #{post.tag}
                  </span>
                  <span className="text-xs text-gray-400">{post.date}</span>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed mt-2">{post.caption}</p>
                <button className="text-xs text-gray-400 mt-2 hover:text-gray-600">
                  コメント {post.comments}件をすべて見る
                </button>
              </div>

              {/* フッター操作 */}
              <div className="px-4 py-3 border-t border-gray-50 flex items-center gap-2">
                {post.reviewed ? (
                  <span className="text-xs text-green-600 font-medium">確認済み</span>
                ) : (
                  <button
                    onClick={() => markReviewed(post.id)}
                    className="text-xs font-medium text-purple-600 border border-purple-200 px-3 py-1.5 rounded-lg hover:bg-purple-50 transition-colors"
                  >
                    確認済みにする
                  </button>
                )}
                <button className="text-xs font-medium text-gray-600 border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors ml-auto">
                  メッセージを送る
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

function PostImages({ images }: { images: string[] }) {
  const [index, setIndex] = useState(0);
  if (images.length === 0) {
    return (
      <div className="aspect-square bg-gray-50 flex items-center justify-center text-gray-300">
        <ImageIcon className="w-10 h-10" />
      </div>
    );
  }
  return (
    <div className="relative aspect-square bg-gray-100">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={images[index]}
        alt={`投稿画像 ${index + 1}`}
        className="w-full h-full object-cover"
      />
      {images.length > 1 && (
        <>
          <div className="absolute top-2 right-2 text-[10px] font-medium bg-black/60 text-white px-2 py-0.5 rounded-full">
            {index + 1}/{images.length}
          </div>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`w-1.5 h-1.5 rounded-full transition-colors ${
                  i === index ? "bg-white" : "bg-white/50"
                }`}
                aria-label={`画像 ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
