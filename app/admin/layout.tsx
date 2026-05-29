import Link from "next/link";
import { GraduationCap, LayoutDashboard, Award, FileText, Users, KanbanSquare, LogOut, Bell, Settings } from "lucide-react";

const navItems = [
  { href: "/admin", icon: LayoutDashboard, label: "ダッシュボード" },
  { href: "/admin/scholarships", icon: Award, label: "奨学金管理" },
  { href: "/admin/applications", icon: FileText, label: "応募管理" },
  { href: "/admin/recipients", icon: Users, label: "受給者管理" },
  { href: "/admin/progress", icon: KanbanSquare, label: "選考進捗" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 flex flex-col flex-shrink-0">
        {/* Logo */}
        <div className="px-6 py-5 border-b border-gray-700/50">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-lg flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-white font-bold text-base">ScholarLink</span>
              <span className="block text-gray-400 text-xs">管理パネル</span>
            </div>
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-300 hover:text-white hover:bg-gray-700/60 transition-all group text-sm font-medium"
            >
              <item.icon className="w-4.5 h-4.5 group-hover:text-indigo-400 transition-colors" />
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Bottom */}
        <div className="px-3 pb-4 border-t border-gray-700/50 pt-4 space-y-1">
          <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-300 hover:text-white hover:bg-gray-700/60 transition-all text-sm font-medium">
            <Settings className="w-4 h-4" />
            設定
          </Link>
          <Link href="/login" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-300 hover:text-red-400 hover:bg-red-900/20 transition-all text-sm font-medium">
            <LogOut className="w-4 h-4" />
            ログアウト
          </Link>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between flex-shrink-0">
          <div />
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">管</span>
              </div>
              <div>
                <div className="text-sm font-medium text-gray-800">管理者</div>
                <div className="text-xs text-gray-400">admin@scholarlink.jp</div>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
