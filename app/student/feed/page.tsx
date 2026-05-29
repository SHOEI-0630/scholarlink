import { Heart, MessageCircle, Share2, Building2, Filter } from "lucide-react";

const posts = [
  {
    id: "1",
    company: "株式会社未来テック",
    logo: "未",
    content: "【募集開始】未来テック奨学プログラム2026の募集を開始しました！今年度は特にAI・機械学習分野に取り組む学生を歓迎します。月額5万円の給付のほか、社内インターンシップの機会も提供します。ぜひご応募ください。",
    image: null,
    date: "2026-05-29",
    likes: 34,
    comments: 8,
    tag: "奨学金募集",
    tagColor: "bg-green-100 text-green-700",
  },
  {
    id: "2",
    company: "山田財団",
    logo: "山",
    content: "【受給者インタビュー】昨年度の受給者、鈴木一郎さん（京都大学理学部）に活動報告をいただきました。「奨学金のおかげで研究に専念でき、国際学会での発表もできました。山田財団の支援に心から感謝しています」とのこと。今年度の奨学生も同様に全力で支援してまいります。",
    image: null,
    date: "2026-05-27",
    likes: 52,
    comments: 12,
    tag: "活動報告",
    tagColor: "bg-blue-100 text-blue-700",
  },
  {
    id: "3",
    company: "AI研究所",
    logo: "AI",
    content: "先月から新しい奨学プログラム「AI人材育成奨学金」の運用を開始しました。月額10万円という業界最高水準の給付額で、次世代AI研究者の育成に本気で取り組みます。現在8名の応募をいただいており、まだ枠があります。大学院生の方はぜひご応募を！締切9月30日。",
    image: null,
    date: "2026-05-25",
    likes: 89,
    comments: 23,
    tag: "お知らせ",
    tagColor: "bg-purple-100 text-purple-700",
  },
  {
    id: "4",
    company: "国際教育財団",
    logo: "国",
    content: "グローバル人材育成奨学金では、昨年度の受給者15名全員が卒業後にグローバル企業や国際機関への就職・進学を果たしました。私たちは奨学金という形を超えて、学生のキャリア形成を長期的にサポートしています。海外経験のある学生、ぜひ一緒に世界へ！",
    image: null,
    date: "2026-05-23",
    likes: 67,
    comments: 15,
    tag: "実績",
    tagColor: "bg-orange-100 text-orange-700",
  },
  {
    id: "5",
    company: "株式会社ダイバーシティ推進機構",
    logo: "ダ",
    content: "【イベントのお知らせ】6月15日にSTEM女性リーダーシップフォーラムを開催します。パネリストには当財団の奨学生OGや現役エンジニアが参加予定。理工系を目指す女性学生の方は奮ってご参加ください。参加費無料・オンライン開催です。",
    image: null,
    date: "2026-05-20",
    likes: 43,
    comments: 9,
    tag: "イベント",
    tagColor: "bg-pink-100 text-pink-700",
  },
];

const companies = ["すべて", "株式会社未来テック", "山田財団", "AI研究所", "国際教育財団", "株式会社ダイバーシティ推進機構"];

export default function StudentFeedPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">フィード</h1>
          <p className="text-gray-500 text-sm mt-1">奨学金提供企業からの最新情報</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Posts */}
        <div className="col-span-2 space-y-4">
          {posts.map((post) => (
            <div key={post.id} className="bg-white rounded-xl border border-gray-100 hover:shadow-md transition-shadow overflow-hidden">
              {/* Post header */}
              <div className="px-5 pt-5 pb-3 flex items-start gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-xl flex items-center justify-center text-white font-bold flex-shrink-0">
                  {post.logo}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-gray-900 text-sm">{post.company}</span>
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${post.tagColor}`}>{post.tag}</span>
                    </div>
                    <span className="text-xs text-gray-400 flex-shrink-0">{post.date}</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="px-5 pb-4">
                <p className="text-sm text-gray-700 leading-relaxed">{post.content}</p>
              </div>

              {/* Actions */}
              <div className="px-5 pb-4 pt-3 border-t border-gray-50 flex items-center gap-4">
                <button className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-red-500 transition-colors">
                  <Heart className="w-4 h-4" />
                  <span>{post.likes}</span>
                </button>
                <button className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-indigo-500 transition-colors">
                  <MessageCircle className="w-4 h-4" />
                  <span>{post.comments}</span>
                </button>
                <button className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-green-500 transition-colors">
                  <Share2 className="w-4 h-4" />
                  シェア
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Filter */}
          <div className="bg-white rounded-xl border border-gray-100 p-4">
            <div className="flex items-center gap-2 mb-3">
              <Filter className="w-4 h-4 text-indigo-500" />
              <h3 className="font-semibold text-gray-900 text-sm">企業で絞り込み</h3>
            </div>
            <div className="space-y-1">
              {companies.map((company) => (
                <button
                  key={company}
                  className={`w-full text-left text-sm px-3 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                    company === "すべて" ? "bg-indigo-100 text-indigo-700 font-medium" : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {company !== "すべて" && <Building2 className="w-3.5 h-3.5 text-gray-400" />}
                  {company}
                </button>
              ))}
            </div>
          </div>

          {/* Following companies */}
          <div className="bg-white rounded-xl border border-gray-100 p-4">
            <h3 className="font-semibold text-gray-900 text-sm mb-3">応募中の企業</h3>
            <div className="space-y-2">
              {[
                { name: "株式会社未来テック", status: "書類選考中" },
                { name: "山田財団", status: "面接" },
                { name: "国際教育財団", status: "応募済み" },
              ].map((co) => (
                <div key={co.name} className="flex items-center gap-2">
                  <div className="w-7 h-7 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold text-xs flex-shrink-0">
                    {co.name[0]}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-gray-800 truncate">{co.name}</div>
                    <div className="text-xs text-indigo-600">{co.status}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
