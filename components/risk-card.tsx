import { LucideIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

type RiskCardProps = {
  title: string;
  level: string;
  description: string;
  mitigation: string;
  icon: LucideIcon;
};

export function RiskCard({
  title,
  level,
  description,
  mitigation,
  icon: Icon,
}: RiskCardProps) {
  return (
    <Card className="h-full bg-white p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-900">
          <Icon className="h-5 w-5" />
        </div>
        <Badge className="border-orange-200 bg-orange-50 text-orange-900">
          {level}
        </Badge>
      </div>
      <h3 className="mt-5 text-xl font-bold tracking-normal">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">{description}</p>
      <div className="mt-5 rounded-xl border border-emerald-950/10 bg-emerald-50/65 p-4">
        <p className="text-xs font-semibold text-emerald-950/65">顧問處理方式</p>
        <p className="mt-2 text-sm font-semibold leading-7 text-emerald-950">
          {mitigation}
        </p>
      </div>
    </Card>
  );
}
