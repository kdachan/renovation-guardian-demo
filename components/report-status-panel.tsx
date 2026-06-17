import { CheckCircle2, CircleDashed } from "lucide-react";

import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type ReportStatusPanelProps = {
  activeStatus: string;
};

const statuses = [
  "草稿",
  "待顧問審核",
  "可發送客戶",
  "已發送",
  "等待付費顧問跟進",
];

export function ReportStatusPanel({ activeStatus }: ReportStatusPanelProps) {
  return (
    <Card className="bg-white p-6">
      <p className="text-sm font-semibold text-amber-700">Report status</p>
      <h2 className="mt-2 text-2xl font-bold tracking-normal">報告狀態</h2>
      <div className="mt-5 grid gap-3">
        {statuses.map((status) => {
          const active = status === activeStatus;
          const Icon = active ? CheckCircle2 : CircleDashed;
          return (
            <div
              key={status}
              className={cn(
                "flex items-center gap-3 rounded-xl border px-4 py-3 text-sm font-bold",
                active
                  ? "border-amber-200 bg-amber-50 text-amber-950"
                  : "border-border bg-muted/35 text-muted-foreground",
              )}
            >
              <Icon className="h-4 w-4" />
              {status}
            </div>
          );
        })}
      </div>
    </Card>
  );
}
