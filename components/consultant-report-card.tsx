import { LucideIcon } from "lucide-react";

import { Card } from "@/components/ui/card";

type ConsultantReportCardProps = {
  title: string;
  value?: string;
  description: string;
  icon: LucideIcon;
};

export function ConsultantReportCard({
  title,
  value,
  description,
  icon: Icon,
}: ConsultantReportCardProps) {
  return (
    <Card className="h-full bg-white p-6">
      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-amber-100">
        <Icon className="h-5 w-5" />
      </div>
      <p className="text-sm font-semibold text-amber-700">{title}</p>
      {value ? (
        <p className="mt-2 text-2xl font-extrabold tracking-normal text-foreground">
          {value}
        </p>
      ) : null}
      <p className="mt-3 text-sm leading-7 text-muted-foreground">{description}</p>
    </Card>
  );
}
