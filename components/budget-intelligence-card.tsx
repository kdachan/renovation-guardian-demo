import { LucideIcon } from "lucide-react";

import { Card } from "@/components/ui/card";

type BudgetIntelligenceCardProps = {
  label: string;
  amount: string;
  note: string;
  icon: LucideIcon;
  highlight?: boolean;
};

export function BudgetIntelligenceCard({
  label,
  amount,
  note,
  icon: Icon,
  highlight = false,
}: BudgetIntelligenceCardProps) {
  return (
    <Card
      className={
        highlight
          ? "h-full border-amber-200 bg-amber-50/85 p-6"
          : "h-full bg-white p-6"
      }
    >
      <div
        className={
          highlight
            ? "mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-amber-700 text-white"
            : "mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-amber-100"
        }
      >
        <Icon className="h-5 w-5" />
      </div>
      <p className="text-sm font-semibold text-muted-foreground">{label}</p>
      <p className="mt-2 text-2xl font-extrabold tracking-normal text-foreground">
        {amount}
      </p>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">{note}</p>
    </Card>
  );
}
