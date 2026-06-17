import { LucideIcon } from "lucide-react";

import { Card } from "@/components/ui/card";

type MaterialAdminKpiCardProps = {
  label: string;
  value: string;
  note: string;
  icon: LucideIcon;
};

export function MaterialAdminKpiCard({
  label,
  value,
  note,
  icon: Icon,
}: MaterialAdminKpiCardProps) {
  return (
    <Card className="h-full bg-white p-5">
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-amber-100">
        <Icon className="h-5 w-5" />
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
