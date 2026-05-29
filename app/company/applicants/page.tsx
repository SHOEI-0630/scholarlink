import { Search, Filter } from "lucide-react";
import { getApplications } from "@/lib/data/applications";
import { ApplicantsTable } from "./applicants-client";

export default async function CompanyApplicantsPage() {
  const applicants = await getApplications();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">応募者管理</h1>
          <p className="text-gray-500 text-sm mt-1">全{applicants.length}名の応募者</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-100 p-4 flex items-center gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="氏名・大学名で検索..."
            className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
        <select className="text-sm border border-gray-200 rounded-lg px-3 py-2 text-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500">
          <option>奨学金: すべて</option>
          <option>未来テック奨学プログラム 2026</option>
          <option>エンジニア育成奨学金 2026</option>
        </select>
        <select className="text-sm border border-gray-200 rounded-lg px-3 py-2 text-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500">
          <option>ステータス: すべて</option>
          <option>応募済み</option>
          <option>書類選考中</option>
          <option>面接</option>
          <option>最終選考</option>
        </select>
        <button className="flex items-center gap-2 text-sm text-gray-600 border border-gray-200 px-3 py-2 rounded-lg hover:bg-gray-50">
          <Filter className="w-4 h-4" />
          絞り込み
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="text-left text-xs font-semibold text-gray-500 px-5 py-3">応募者</th>
              <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">奨学金</th>
              <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">ステータス</th>
              <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">応募日</th>
              <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">操作</th>
            </tr>
          </thead>
          <ApplicantsTable applicants={applicants} />
        </table>
      </div>
    </div>
  );
}
