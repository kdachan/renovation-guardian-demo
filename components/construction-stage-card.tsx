import { CheckCircle2, Clock3, CircleDashed } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type StageStatus = "completed" | "in progress" | "pending";

type ConstructionStageCardProps = {
  stage: string;
  status: StageStatus;
  plannedDate: string;
  responsibleParty: string;
  evidenceCount: number;
  paymentGateStatus: string;
};

const statusMeta: Record<
  StageStatus,
  { label: string; className: string; icon: typeof CheckCircle2 }
> = {
  completed: {
    label: "已完成",
    className: "border-emerald-200 bg-emerald-50 text-emerald-900",
    icon: CheckCircle2,
  },
  "in progress": {
    label: "進行中",
    className: "border-amber-200 bg-amber-50 text-amber-900",
    icon: Clock3,
  },
  pending: {
    label: "待開始",
    className: "border-slate-200 bg-slate-50 text-slate-700",
    icon: CircleDashed,
  },
};

export function ConstructionStageCard({
  stage,
  status,
  plannedDate,
  responsibleParty,
  evidenceCount,
  paymentGateStatus,
}: ConstructionStageCardProps) {
  const meta = statusMeta[status];
  const Icon = meta.icon;

  return (
    <Card className="h-full bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-amber-100">
          <Icon className="h-5 w-5" />
        </div>
        <Badge className={cn("shadow-none", meta.className)}>{meta.label}</Badge>
      </div>
      <h3 className="mt-5 text-lg font-bold tracking-normal">{stage}</h3>
      <div className="mt-4 grid gap-3 text-sm">
        <div className="flex justify-between gap-4 rounded-lg bg-muted/45 px-3 py-2">
          <span className="font-semibold text-muted-foreground">計劃日期</span>
          <span className="text-right font-bold">{plannedDate}</span>
        </div>
        <div className="flex justify-between gap-4 rounded-lg bg-muted/45 px-3 py-2">
          <span className="font-semibold text-muted-foreground">責任人</span>
          <span className="text-right font-bold">{responsibleParty}</span>
        </div>
        <div className="flex justify-between gap-4 rounded-lg bg-muted/45 px-3 py-2">
          <span className="font-semibold text-muted-foreground">相片紀錄</span>
          <span className="text-right font-bold">{evidenceCount} 項</span>
        </div>
      </div>
      <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/75 p-3">
        <p className="text-xs font-semibold text-amber-900/65">付款節點</p>
        <p className="mt-1 text-sm font-bold leading-6 text-amber-950">
          {paymentGateStatus}
        </p>
      </div>
    </Card>
  );
}
