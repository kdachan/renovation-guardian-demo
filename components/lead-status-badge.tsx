import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type LeadStatusBadgeProps = {
  status: string;
};

const statusClass: Record<string, string> = {
  新查詢: "border-blue-200 bg-blue-50 text-blue-900",
  等待聯絡: "border-amber-200 bg-amber-50 text-amber-900",
  顧問分析中: "border-purple-200 bg-purple-50 text-purple-900",
  已發報告: "border-emerald-200 bg-emerald-50 text-emerald-900",
  已安排度尺: "border-cyan-200 bg-cyan-50 text-cyan-900",
  已轉化工程: "border-green-200 bg-green-50 text-green-900",
  已流失: "border-slate-200 bg-slate-50 text-slate-700",
};

export function LeadStatusBadge({ status }: LeadStatusBadgeProps) {
  return (
    <Badge className={cn("shadow-none", statusClass[status] ?? statusClass["新查詢"])}>
      {status}
    </Badge>
  );
}
