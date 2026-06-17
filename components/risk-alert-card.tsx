import { LucideIcon } from "lucide-react";

import { Card } from "@/components/ui/card";

type RiskAlertCardProps = {
  title: string;
  description: string;
  severity: "high" | "medium" | "low";
  icon: LucideIcon;
};

const severityStyles = {
  high: "border-red-200 bg-red-50 text-red-800",
  medium: "border-amber-200 bg-amber-50 text-amber-900",
  low: "border-emerald-200 bg-emerald-50 text-emerald-800",
};

const severityLabels = {
  high: "需即時處理",
  medium: "本週跟進",
  low: "持續監察",
};

export function RiskAlertCard({
  title,
  description,
  severity,
  icon: Icon,
}: RiskAlertCardProps) {
  return (
    <Card className="bg-white p-5">
      <div className="flex items-start gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-amber-100">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <div
            className={`mb-2 inline-flex rounded-full border px-2.5 py-1 text-[11px] font-bold tracking-normal ${severityStyles[severity]}`}
          >
            {severityLabels[severity]}
          </div>
          <h3 className="text-base font-extrabold tracking-normal text-foreground">
            {title}
          </h3>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">
            {description}
          </p>
        </div>
      </div>
    </Card>
  );
}
