import { AlertTriangle } from "lucide-react";

import { Badge } from "@/components/ui/badge";

type RiskBadgeProps = {
  level: "低" | "中" | "中高" | "高";
};

export function RiskBadge({ level }: RiskBadgeProps) {
  return (
    <Badge className="gap-2 border-orange-200 bg-orange-50 px-3 py-1.5 text-orange-900">
      <AlertTriangle className="h-4 w-4" />
      風險評級：{level}
    </Badge>
  );
}
