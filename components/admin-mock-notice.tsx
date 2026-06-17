import { Database } from "lucide-react";

export function AdminMockNotice() {
  return (
    <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-900">
      <Database className="h-3.5 w-3.5" />
      目前為 mock demo，未接入後端資料庫。
    </div>
  );
}
