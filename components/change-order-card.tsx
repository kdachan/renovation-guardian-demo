import { LucideIcon } from "lucide-react";

import { Card } from "@/components/ui/card";

type ChangeOrderCardProps = {
  step: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export function ChangeOrderCard({
  step,
  title,
  description,
  icon: Icon,
}: ChangeOrderCardProps) {
  return (
    <Card className="h-full bg-white p-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-amber-100">
          <Icon className="h-5 w-5" />
        </div>
        <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-900">
          {step}
        </span>
      </div>
      <h3 className="mt-5 text-lg font-bold tracking-normal">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">{description}</p>
    </Card>
  );
}
