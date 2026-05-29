import { getApplications } from "@/lib/data/applications";
import { ApplicationsView } from "./applications-client";

export default async function AdminApplicationsPage() {
  const applications = await getApplications();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">応募管理</h1>
          <p className="text-gray-500 text-sm mt-1">全{applications.length}件の応募</p>
        </div>
      </div>

      <ApplicationsView applications={applications} />
    </div>
  );
}
