import Link from "next/link";
import {
  GraduationCap,
  Building2,
  Award,
  Users,
  MessageSquare,
  TrendingUp,
  CheckCircle,
  ArrowRight,
  Star,
  BookOpen,
  Briefcase,
  Shield,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">ScholarLink</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-gray-600 hover:text-indigo-600 transition-colors text-sm font-medium">機能</a>
              <a href="#for-students" className="text-gray-600 hover:text-indigo-600 transition-colors text-sm font-medium">学生の方へ</a>
              <a href="#for-companies" className="text-gray-600 hover:text-indigo-600 transition-colors text-sm font-medium">企業の方へ</a>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/login" className="text-gray-700 hover:text-indigo-600 text-sm font-medium transition-colors">
                ログイン
              </Link>
              <Link href="/register" className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
                無料登録
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50" />
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-30" />
        <div className="absolute top-40 right-1/4 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
              <Star className="w-4 h-4" />
              <span>日本最大級の奨学金マッチングプラットフォーム</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              奨学金で、<br />
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                夢への扉を開く
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              ScholarLinkは、優秀な学生と志ある企業・団体を繋ぐ奨学金管理プラットフォームです。
              選考管理からコミュニケーションまで、すべてを一元管理。
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/register?role=student"
                className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold px-8 py-4 rounded-xl transition-all shadow-lg shadow-indigo-200"
              >
                <GraduationCap className="w-5 h-5" />
                学生として登録する
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/register?role=company"
                className="flex items-center gap-2 bg-white hover:bg-gray-50 text-gray-800 font-semibold px-8 py-4 rounded-xl transition-all border border-gray-200 shadow-sm"
              >
                <Building2 className="w-5 h-5 text-indigo-600" />
                企業として登録する
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <p className="text-sm text-gray-400 mt-4">登録無料・クレジットカード不要</p>
          </div>
          <div className="mt-20 grid grid-cols-3 gap-8 max-w-3xl mx-auto">
            {[
              { value: "1,200+", label: "登録学生数" },
              { value: "85社", label: "参加企業・団体" },
              { value: "¥2.4億", label: "累計奨学金支給額" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-indigo-600">{stat.value}</div>
                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">すべてが、ひとつの場所に</h2>
            <p className="text-gray-600 max-w-xl mx-auto">奨学金の募集から選考、受給管理まで—複雑なプロセスをシンプルに</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: <Award className="w-6 h-6 text-indigo-600" />, title: "奨学金の一元管理", desc: "複数の奨学金を一箇所で管理。募集要項の作成から受給者フォローアップまでカバー。", bg: "bg-indigo-50" },
              { icon: <Users className="w-6 h-6 text-purple-600" />, title: "スマートなマッチング", desc: "学生のプロフィール・専攻・成績から最適な奨学金を提案。企業からのスカウト機能も。", bg: "bg-purple-50" },
              { icon: <MessageSquare className="w-6 h-6 text-blue-600" />, title: "統合メッセージング", desc: "学生と企業担当者が安全にコミュニケーション。書類提出から面接調整までスムーズに。", bg: "bg-blue-50" },
              { icon: <TrendingUp className="w-6 h-6 text-green-600" />, title: "選考進捗の可視化", desc: "カンバンボードで選考ステージを一目で把握。応募から採用まで進捗を追跡。", bg: "bg-green-50" },
              { icon: <BookOpen className="w-6 h-6 text-orange-600" />, title: "活動報告システム", desc: "受給者の近況・活動をプラットフォーム上で共有。企業担当者が直接確認できます。", bg: "bg-orange-50" },
              { icon: <Shield className="w-6 h-6 text-red-600" />, title: "安全な情報管理", desc: "個人情報はSupabaseの厳格なRLSポリシーで保護。必要な人だけが必要な情報にアクセス。", bg: "bg-red-50" },
            ].map((feature) => (
              <div key={feature.title} className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg hover:border-indigo-100 transition-all group">
                <div className={`w-12 h-12 ${feature.bg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For Students */}
      <section id="for-students" className="py-24 bg-gradient-to-br from-indigo-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 text-sm font-medium px-3 py-1 rounded-full mb-4">
                <GraduationCap className="w-4 h-4" />
                学生の方へ
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                あなたの可能性に、<br />ふさわしい支援を
              </h2>
              <div className="space-y-4">
                {["多様な奨学金を一覧で比較・検索", "応募状況をリアルタイムで確認", "企業担当者と直接メッセージ", "活動報告を簡単に投稿", "スカウトを受け取る機会"].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-indigo-500 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
              <Link href="/register?role=student" className="mt-8 inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors">
                無料で始める <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
              <div className="text-sm font-medium text-gray-500 mb-4">応募中の奨学金</div>
              {[
                { name: "山田財団 理工学生奨学金", company: "山田財団", status: "書類選考", color: "bg-yellow-100 text-yellow-700" },
                { name: "未来テック奨学プログラム", company: "株式会社未来テック", status: "面接", color: "bg-blue-100 text-blue-700" },
                { name: "グローバル人材育成奨学金", company: "国際教育財団", status: "応募済み", color: "bg-gray-100 text-gray-700" },
              ].map((app) => (
                <div key={app.name} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                  <div>
                    <div className="text-sm font-medium text-gray-800">{app.name}</div>
                    <div className="text-xs text-gray-400 mt-0.5">{app.company}</div>
                  </div>
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${app.color}`}>{app.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* For Companies */}
      <section id="for-companies" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="bg-gray-900 rounded-2xl shadow-xl p-6 text-white order-2 md:order-1">
              <div className="text-sm font-medium text-gray-400 mb-4">ダッシュボード</div>
              <div className="grid grid-cols-2 gap-3 mb-4">
                {[
                  { label: "有効な奨学金", value: "3", icon: "🏆" },
                  { label: "総応募者数", value: "47", icon: "👥" },
                  { label: "送付スカウト", value: "12", icon: "📩" },
                  { label: "メッセージ", value: "8", icon: "💬" },
                ].map((stat) => (
                  <div key={stat.label} className="bg-gray-800 rounded-xl p-3">
                    <div className="text-lg mb-1">{stat.icon}</div>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <div className="text-xs text-gray-400">{stat.label}</div>
                  </div>
                ))}
              </div>
              <div className="bg-gray-800 rounded-xl p-3">
                <div className="text-xs text-gray-400 mb-2">選考ファネル</div>
                {[
                  { stage: "応募", count: 47, pct: "100%" },
                  { stage: "書類選考", count: 23, pct: "49%" },
                  { stage: "面接", count: 10, pct: "21%" },
                  { stage: "採用", count: 4, pct: "8%" },
                ].map((f) => (
                  <div key={f.stage} className="flex items-center gap-2 mb-1.5">
                    <div className="text-xs text-gray-400 w-14">{f.stage}</div>
                    <div className="flex-1 h-2 bg-gray-700 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full" style={{ width: f.pct }} />
                    </div>
                    <div className="text-xs text-gray-300 w-6 text-right">{f.count}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 md:order-2">
              <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 text-sm font-medium px-3 py-1 rounded-full mb-4">
                <Briefcase className="w-4 h-4" />
                企業・団体の方へ
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                次世代の人材を、<br />戦略的に育成する
              </h2>
              <div className="space-y-4">
                {["奨学金プログラムをオンラインで簡単設定", "応募者情報を一元管理・比較", "選考進捗をカンバンボードで可視化", "受給者の活動・成長をフォローアップ", "スカウト機能で優秀な学生にアプローチ"].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-purple-500 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
              <Link href="/register?role=company" className="mt-8 inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors">
                企業登録はこちら <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-indigo-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">今すぐ始めましょう</h2>
          <p className="text-indigo-100 mb-8 text-lg">学生も企業も無料登録。奨学金の未来を、一緒に変えていきましょう。</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/register?role=student" className="flex items-center gap-2 bg-white hover:bg-gray-50 text-indigo-700 font-semibold px-8 py-4 rounded-xl transition-colors w-full sm:w-auto justify-center">
              <GraduationCap className="w-5 h-5" /> 学生登録
            </Link>
            <Link href="/register?role=company" className="flex items-center gap-2 bg-indigo-500 hover:bg-indigo-400 text-white font-semibold px-8 py-4 rounded-xl transition-colors border border-indigo-400 w-full sm:w-auto justify-center">
              <Building2 className="w-5 h-5" /> 企業登録
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-4 h-4 text-white" />
              </div>
              <span className="text-white font-semibold">ScholarLink</span>
            </div>
            <div className="text-sm">© 2026 ScholarLink. All rights reserved.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
