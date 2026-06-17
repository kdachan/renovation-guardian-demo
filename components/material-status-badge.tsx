import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type MaterialStatusBadgeProps = {
  status: string;
};

const statusClass: Record<string, string> = {
  待審核: "border-amber-200 bg-amber-50 text-amber-900",
  已認證: "border-emerald-200 bg-emerald-50 text-emerald-900",
  工程實測: "border-blue-200 bg-blue-50 text-blue-900",
  高信任材料: "border-green-200 bg-green-50 text-green-900",
  暫停使用: "border-slate-200 bg-slate-50 text-slate-700",
};

export function MaterialStatusBadge({ status }: MaterialStatusBadgeProps) {
  return (
    <Badge className={cn("shadow-none", statusClass[status] ?? statusClass["待審核"])}>
      {status}
    </Badge>
  );
}
