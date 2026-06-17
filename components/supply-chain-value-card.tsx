import { LucideIcon } from "lucide-react";

import { Card } from "@/components/ui/card";

type SupplyChainValueCardProps = {
  title: string;
  text: string;
  icon: LucideIcon;
};

export function SupplyChainValueCard({
  title,
  text,
  icon: Icon,
}: SupplyChainValueCardProps) {
  return (
    <Card className="h-full bg-white p-6">
      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-amber-100">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="text-xl font-bold tracking-normal">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">{text}</p>
    </Card>
  );
}
