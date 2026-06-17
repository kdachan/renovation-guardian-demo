import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type ContractorStatusBadgeProps = {
  status: string;
};

const statusClass: Record<string, string> = {
  待審核: "border-amber-200 bg-amber-50 text-amber-900",
  已認證: "border-emerald-200 bg-emerald-50 text-emerald-900",
  高信任工班: "border-green-200 bg-green-50 text-green-900",
  觀察中: "border-orange-200 bg-orange-50 text-orange-900",
  暫停派單: "border-slate-200 bg-slate-50 text-slate-700",
};

export function ContractorStatusBadge({ status }: ContractorStatusBadgeProps) {
  return (
    <Badge className={cn("shadow-none", statusClass[status] ?? statusClass["待審核"])}>
      {status}
    </Badge>
  );
}
