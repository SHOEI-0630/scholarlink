"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { GraduationCap, Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";

// Supabaseが設定されているか(クライアント側で判定)
const hasSupabase = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
    (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY)
);

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // TODO: Connect to Supabase auth
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!hasSupabase) {
      // デモモード: Supabase未接続時はそのまま管理者ダッシュボードへ
      router.push("/admin");
      return;
    }
    // const supabase = createClient()
    // const { error } = await supabase.auth.signInWithPassword({ email, password })
    // if (!error) router.push('/admin')
    alert("ログイン機能はSupabaseの設定後に有効になります");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900">ScholarLink</span>
          </Link>
          <p className="text-gray-500 mt-3 text-sm">アカウントにログイン</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                メールアドレス
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="example@mail.com"
                  required
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                パスワード
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="パスワードを入力"
                  required
                  className="w-full pl-10 pr-12 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-indigo-600" />
                <span className="text-sm text-gray-600">ログイン状態を保持</span>
              </label>
              <a href="#" className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">
                パスワードを忘れた方
              </a>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
            >
              ログイン
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-100">
            <p className="text-center text-sm text-gray-500">
              アカウントをお持ちでない方は{" "}
              <Link href="/register" className="text-indigo-600 hover:text-indigo-700 font-medium">
                新規登録
              </Link>
            </p>
          </div>
        </div>

        {/* Demo links */}
        <div className="mt-6 bg-white/70 rounded-xl border border-indigo-100 p-4">
          <p className="text-xs font-medium text-gray-500 mb-3 text-center">デモアカウントで確認</p>
          <div className="grid grid-cols-2 gap-2">
            {[
              { role: "管理者", href: "/admin", color: "bg-indigo-100 text-indigo-700 hover:bg-indigo-200" },
              { role: "企業", href: "/company", color: "bg-purple-100 text-purple-700 hover:bg-purple-200" },
            ].map((demo) => (
              <Link
                key={demo.role}
                href={demo.href}
                className={`text-center text-xs font-medium py-2 px-3 rounded-lg transition-colors ${demo.color}`}
              >
                {demo.role}
              </Link>
            ))}
          </div>
          <a
            href={process.env.NEXT_PUBLIC_STUDENT_SITE_URL || "http://localhost:3000"}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 block text-center text-xs font-medium py-2 px-3 rounded-lg bg-green-100 text-green-700 hover:bg-green-200 transition-colors"
          >
            学生の方は「スカラシップナビ」へ →
          </a>
        </div>
      </div>
    </div>
  );
}
