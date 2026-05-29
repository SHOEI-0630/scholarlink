"use client";

import Link from "next/link";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { GraduationCap, Building2, Shield, Mail, Lock, User, Eye, EyeOff, ArrowRight, CheckCircle } from "lucide-react";

type Role = "student" | "company" | "admin";

const roles = [
  {
    id: "student" as Role,
    label: "学生",
    desc: "奨学金を探して応募する",
    icon: <GraduationCap className="w-6 h-6" />,
    color: "border-indigo-400 bg-indigo-50 text-indigo-700",
    selectedColor: "border-indigo-500 bg-indigo-100 ring-2 ring-indigo-300",
  },
  {
    id: "company" as Role,
    label: "企業・団体",
    desc: "奨学金を提供する",
    icon: <Building2 className="w-6 h-6" />,
    color: "border-purple-400 bg-purple-50 text-purple-700",
    selectedColor: "border-purple-500 bg-purple-100 ring-2 ring-purple-300",
  },
  {
    id: "admin" as Role,
    label: "管理者",
    desc: "プラットフォームを管理する",
    icon: <Shield className="w-6 h-6" />,
    color: "border-gray-400 bg-gray-50 text-gray-700",
    selectedColor: "border-gray-500 bg-gray-100 ring-2 ring-gray-300",
  },
];

function RegisterForm() {
  const searchParams = useSearchParams();
  const initialRole = (searchParams.get("role") as Role) || "student";
  const [selectedRole, setSelectedRole] = useState<Role>(initialRole);
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // TODO: Connect to Supabase auth
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    alert("登録機能はSupabaseの設定後に有効になります");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900">ScholarLink</span>
          </Link>
          <p className="text-gray-500 mt-3 text-sm">アカウントを作成して始めましょう</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
          {/* Role Selection */}
          <div className="mb-6">
            <p className="text-sm font-medium text-gray-700 mb-3">登録するアカウント種別を選択</p>
            <div className="grid grid-cols-3 gap-3">
              {roles.map((role) => (
                <button
                  key={role.id}
                  onClick={() => setSelectedRole(role.id)}
                  className={`relative flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                    selectedRole === role.id ? role.selectedColor : "border-gray-200 hover:border-gray-300 bg-white"
                  }`}
                >
                  {selectedRole === role.id && (
                    <CheckCircle className="absolute top-2 right-2 w-4 h-4 text-indigo-500" />
                  )}
                  <span className={selectedRole === role.id ? "" : "text-gray-500"}>{role.icon}</span>
                  <span className="text-xs font-semibold">{role.label}</span>
                  <span className="text-xs text-gray-400 text-center leading-tight">{role.desc}</span>
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                {selectedRole === "company" ? "企業・団体名" : "氏名"}
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={selectedRole === "company" ? "株式会社〇〇" : "山田 太郎"}
                  required
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">メールアドレス</label>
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
              <label className="block text-sm font-medium text-gray-700 mb-1.5">パスワード</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="8文字以上"
                  required
                  minLength={8}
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

            <label className="flex items-start gap-2 cursor-pointer">
              <input type="checkbox" required className="w-4 h-4 rounded border-gray-300 text-indigo-600 mt-0.5" />
              <span className="text-sm text-gray-600">
                <a href="#" className="text-indigo-600 hover:underline">利用規約</a>と
                <a href="#" className="text-indigo-600 hover:underline">プライバシーポリシー</a>
                に同意します
              </span>
            </label>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
            >
              アカウントを作成
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-100">
            <p className="text-center text-sm text-gray-500">
              すでにアカウントをお持ちの方は{" "}
              <Link href="/login" className="text-indigo-600 hover:text-indigo-700 font-medium">
                ログイン
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-indigo-50 flex items-center justify-center">読み込み中...</div>}>
      <RegisterForm />
    </Suspense>
  );
}
