import { LucideIcon } from "lucide-react";

import { Card } from "@/components/ui/card";

type AdminOverviewKpiCardProps = {
  label: string;
  value: string;
  note: string;
  icon: LucideIcon;
};

export function AdminOverviewKpiCard({
  label,
  value,
  note,
  icon: Icon,
}: AdminOverviewKpiCardProps) {
  return (
    <Card className="h-full bg-white p-5">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-amber-100">
          <Icon className="h-5 w-5" />
        </div>
        <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-800">
          Ops
        </span>
      </div>
      <p className="text-sm font-semibold text-muted-foreground">{label}</p>
      <p className="mt-2 text-2xl font-extrabold tracking-normal text-foreground">
        {value}
      </p>
      <p className="mt-2 text-xs font-semibold leading-6 text-muted-foreground">
        {note}
      </p>
    </Card>
  );
}
