import { LucideIcon } from "lucide-react";

import { Card } from "@/components/ui/card";

type AccountabilityCardProps = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export function AccountabilityCard({
  title,
  description,
  icon: Icon,
}: AccountabilityCardProps) {
  return (
    <Card className="h-full bg-white p-6">
      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-800">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="text-lg font-bold tracking-normal">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">{description}</p>
    </Card>
  );
}
