"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles } from "lucide-react";

const tabs = [
  { href: "/company/scouts", label: "候補を探す", exact: true },
  { href: "/company/scouts/sent", label: "送信管理", exact: false },
  { href: "/company/scouts/templates", label: "テンプレート", exact: false },
];

export default function ScoutsLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="space-y-6">
      {/* セクションヘッダー */}
      <div>
        <div className="flex items-center gap-2">
          <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white">
            <Sparkles className="w-5 h-5" />
          </span>
          <h1 className="text-2xl font-bold text-gray-900">採用スカウト</h1>
        </div>
        <p className="text-gray-500 text-sm mt-1">
          奨学金で出会った学生を、卒業後の採用へ。気になる学生に面談を打診できます。
        </p>
      </div>

      {/* サブタブ */}
      <div className="border-b border-gray-200">
        <nav className="flex items-center gap-1 -mb-px">
          {tabs.map((t) => {
            const active = t.exact ? pathname === t.href : pathname.startsWith(t.href);
            return (
              <Link
                key={t.href}
                href={t.href}
                className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
                  active
                    ? "border-purple-600 text-purple-700"
                    : "border-transparent text-gray-500 hover:text-gray-800"
                }`}
              >
                {t.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {children}
    </div>
  );
}
