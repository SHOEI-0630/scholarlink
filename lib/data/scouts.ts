// 採用スカウトのデモ用データ。
// Supabase接続後は students / scout_messages テーブルに置き換える。

export type Candidate = {
  id: string;
  name: string;
  university: string;
  faculty: string;
  grade: string;
  gradYear: string; // 卒業予定
  major: string;
  desiredRole: string; // 希望職種
  location: string;
  gpa: string;
  skills: string[];
  bio: string;
  achievements: string[];
  isRecipient: boolean; // 自社の奨学金受給者か
};

export type ScoutStatus = "sent" | "opened" | "replied" | "meeting" | "accepted" | "declined";

export type SentScout = {
  id: string;
  candidateId: string;
  name: string;
  university: string;
  role: string;
  sentAt: string;
  status: ScoutStatus;
};

export type ScoutTemplate = {
  id: string;
  title: string;
  role: string;
  body: string;
  useCount: number;
};

export const jobRoles = [
  "ソフトウェアエンジニア（新卒）",
  "機械学習エンジニア（新卒）",
  "データサイエンティスト（新卒）",
  "セキュリティエンジニア（新卒）",
  "プロダクトデザイナー（新卒）",
];

export const statusConfig: Record<ScoutStatus, { label: string; color: string }> = {
  sent: { label: "送信済み", color: "bg-gray-100 text-gray-600" },
  opened: { label: "開封", color: "bg-blue-100 text-blue-700" },
  replied: { label: "返信あり", color: "bg-indigo-100 text-indigo-700" },
  meeting: { label: "面談調整中", color: "bg-purple-100 text-purple-700" },
  accepted: { label: "面談承諾", color: "bg-green-100 text-green-700" },
  declined: { label: "見送り", color: "bg-red-50 text-red-500" },
};

export const candidates: Candidate[] = [
  {
    id: "1",
    name: "佐藤 美咲",
    university: "大阪大学",
    faculty: "工学部 情報科学科",
    grade: "学部3年",
    gradYear: "2027年卒",
    major: "情報工学",
    desiredRole: "ソフトウェアエンジニア",
    location: "大阪",
    gpa: "3.9",
    skills: ["Python", "機械学習", "Keras"],
    bio: "AIと社会実装に興味を持つ学生。プログラミングコンテスト入賞経験あり。",
    achievements: ["国内ICPC 地区予選 銀賞", "個人開発アプリ 5,000DL"],
    isRecipient: true,
  },
  {
    id: "2",
    name: "山田 拓郎",
    university: "東京大学",
    faculty: "大学院 情報理工学系研究科",
    grade: "修士1年",
    gradYear: "2027年卒",
    major: "人工知能",
    desiredRole: "機械学習エンジニア",
    location: "東京",
    gpa: "4.0",
    skills: ["C++", "PyTorch", "CUDA"],
    bio: "コンピュータビジョン研究室所属。国際学会投稿経験あり。",
    achievements: ["国際学会 CVPR Workshop 採択", "Kaggle Expert"],
    isRecipient: false,
  },
  {
    id: "3",
    name: "川口 あおい",
    university: "京都大学",
    faculty: "理学部 数学科",
    grade: "学部4年",
    gradYear: "2026年卒",
    major: "数学・統計",
    desiredRole: "データサイエンティスト",
    location: "京都",
    gpa: "3.8",
    skills: ["R", "Python", "統計解析"],
    bio: "統計学と機械学習の融合研究に取り組み中。競技数学にも参加。",
    achievements: ["数学オリンピック 本選出場", "学内成績優秀者表彰"],
    isRecipient: true,
  },
  {
    id: "4",
    name: "中島 健",
    university: "東北大学",
    faculty: "工学部 電気情報物理工学科",
    grade: "博士1年",
    gradYear: "2029年卒",
    major: "ロボット工学",
    desiredRole: "ソフトウェアエンジニア",
    location: "宮城",
    gpa: "3.7",
    skills: ["ROS", "C++", "MATLAB"],
    bio: "移動ロボットの自律制御を研究。複数のロボットコンテスト入賞。",
    achievements: ["NHKロボコン 全国出場", "学会発表 3件"],
    isRecipient: false,
  },
  {
    id: "5",
    name: "林 奈々",
    university: "名古屋大学",
    faculty: "情報学部",
    grade: "学部3年",
    gradYear: "2027年卒",
    major: "HCI",
    desiredRole: "プロダクトデザイナー",
    location: "愛知",
    gpa: "3.6",
    skills: ["JavaScript", "React", "UX設計"],
    bio: "ユーザー体験デザインへの情熱を持つ。デザインハッカソン優勝経験。",
    achievements: ["デザインハッカソン 最優秀賞", "個人サイト制作多数"],
    isRecipient: false,
  },
  {
    id: "6",
    name: "伊藤 誠",
    university: "九州大学",
    faculty: "システム情報科学府",
    grade: "修士2年",
    gradYear: "2026年卒",
    major: "セキュリティ",
    desiredRole: "セキュリティエンジニア",
    location: "福岡",
    gpa: "3.9",
    skills: ["セキュリティ", "Python", "C"],
    bio: "サイバーセキュリティ研究室でマルウェア解析を研究。CTF上位入賞経験あり。",
    achievements: ["SECCON 決勝進出", "脆弱性報告 採用実績あり"],
    isRecipient: true,
  },
];

export const sentScouts: SentScout[] = [
  { id: "s1", candidateId: "3", name: "川口 あおい", university: "京都大学", role: "データサイエンティスト（新卒）", sentAt: "2026-05-28", status: "meeting" },
  { id: "s2", candidateId: "6", name: "伊藤 誠", university: "九州大学", role: "セキュリティエンジニア（新卒）", sentAt: "2026-05-27", status: "replied" },
  { id: "s3", candidateId: "2", name: "山田 拓郎", university: "東京大学", role: "機械学習エンジニア（新卒）", sentAt: "2026-05-26", status: "opened" },
  { id: "s4", candidateId: "4", name: "中島 健", university: "東北大学", role: "ソフトウェアエンジニア（新卒）", sentAt: "2026-05-25", status: "accepted" },
  { id: "s5", candidateId: "5", name: "林 奈々", university: "名古屋大学", role: "プロダクトデザイナー（新卒）", sentAt: "2026-05-22", status: "declined" },
];

export const scoutTemplates: ScoutTemplate[] = [
  {
    id: "t1",
    title: "エンジニア職 カジュアル面談",
    role: "ソフトウェアエンジニア（新卒）",
    body:
      "{name}様\n\nプロフィールと活動を拝見し、ぜひ当社のエンジニア職に興味を持っていただきたくご連絡しました。まずはカジュアル面談で、当社の開発や事業についてお話しできればと思います。ご興味あればお気軽にお返事ください。",
    useCount: 24,
  },
  {
    id: "t2",
    title: "受給者向け 就業誘い",
    role: "ソフトウェアエンジニア（新卒）",
    body:
      "{name}様\n\nいつも活動報告をありがとうございます。これまでのご活躍を拝見し、ぜひ卒業後は当社で一緒に働けたらと考えています。一度、社員との面談の場を設けさせてください。",
    useCount: 11,
  },
  {
    id: "t3",
    title: "インターン案内",
    role: "機械学習エンジニア（新卒）",
    body:
      "{name}様\n\n研究内容を拝見し、当社の機械学習チームでのインターンにお誘いしたくご連絡しました。実務を通じて当社の雰囲気を知っていただける機会です。詳細をご案内しますのでお返事お待ちしています。",
    useCount: 7,
  },
];

export const scoutMetrics = {
  sent: sentScouts.length + 19,
  opened: 18,
  replied: 9,
  meeting: 4,
};
