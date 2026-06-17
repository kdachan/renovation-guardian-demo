import { LucideIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

type PaymentCheckpointCardProps = {
  title: string;
  amount: string;
  trigger: string;
  status: string;
  icon: LucideIcon;
};

export function PaymentCheckpointCard({
  title,
  amount,
  trigger,
  status,
  icon: Icon,
}: PaymentCheckpointCardProps) {
  return (
    <Card className="h-full bg-white p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-amber-100">
          <Icon className="h-5 w-5" />
        </div>
        <Badge variant="gold">{status}</Badge>
      </div>
      <h3 className="mt-5 text-xl font-bold tracking-normal">{title}</h3>
      <p className="mt-2 text-2xl font-extrabold tracking-normal text-foreground">
        {amount}
      </p>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">{trigger}</p>
    </Card>
  );
}
