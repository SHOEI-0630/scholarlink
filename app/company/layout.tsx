import Link from "next/link";
import { GraduationCap, LayoutDashboard, BarChart3, Award, Users, UserCheck, MessageSquare, Rss, Search, LogOut, Bell, Settings } from "lucide-react";

const navItems = [
  { href: "/company", icon: LayoutDashboard, label: "ダッシュボード" },
  { href: "/company/impact", icon: BarChart3, label: "インパクト" },
  { href: "/company/scholarships", icon: Award, label: "奨学金管理" },
  { href: "/company/applicants", icon: Users, label: "応募者管理" },
  { href: "/company/recipients", icon: UserCheck, label: "受給者管理" },
  { href: "/company/posts", icon: Rss, label: "活動報告" },
  { href: "/company/messages", icon: MessageSquare, label: "メッセージ" },
  { href: "/company/scouts", icon: Search, label: "スカウト" },
];

export default function CompanyLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 flex flex-col flex-shrink-0 print:hidden">
        {/* Logo */}
        <div className="px-6 py-5 border-b border-slate-700/50">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-lg flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-white font-bold text-base">ScholarLink</span>
              <span className="block text-slate-400 text-xs">企業ポータル</span>
            </div>
          </Link>
        </div>

        {/* Company info */}
        <div className="px-4 py-3 border-b border-slate-700/30">
          <div className="flex items-center gap-2.5 bg-slate-800/50 rounded-xl p-2.5">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-lg flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
              未
            </div>
            <div className="min-w-0">
              <div className="text-white text-sm font-semibold truncate">株式会社未来テック</div>
              <div className="text-slate-400 text-xs">企業アカウント</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700/60 transition-all group text-sm font-medium"
            >
              <item.icon className="w-4 h-4 group-hover:text-purple-400 transition-colors" />
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Bottom */}
        <div className="px-3 pb-4 border-t border-slate-700/50 pt-4 space-y-1">
          <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700/60 transition-all text-sm font-medium">
            <Settings className="w-4 h-4" />
            設定
          </Link>
          <Link href="/login" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-300 hover:text-red-400 hover:bg-red-900/20 transition-all text-sm font-medium">
            <LogOut className="w-4 h-4" />
            ログアウト
          </Link>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden print:overflow-visible">
        {/* Top bar */}
        <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between flex-shrink-0 print:hidden">
          <div />
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-purple-500 rounded-full" />
            </button>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">担</span>
              </div>
              <div>
                <div className="text-sm font-medium text-gray-800">山田 太郎</div>
                <div className="text-xs text-gray-400">奨学金担当</div>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto p-6 print:overflow-visible print:p-0">
          {children}
        </main>
      </div>
    </div>
  );
}