import { CheckCircle2 } from "lucide-react";

import { Card } from "@/components/ui/card";

type StrategyCardProps = {
  index: number;
  text: string;
};

export function StrategyCard({ index, text }: StrategyCardProps) {
  return (
    <Card className="flex h-full gap-4 bg-white p-5">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-sm font-extrabold text-primary-foreground">
        {index}
      </div>
      <div className="pt-1">
        <CheckCircle2 className="mb-3 h-5 w-5 text-amber-700" />
        <p className="text-sm font-semibold leading-7 text-foreground">{text}</p>
      </div>
    </Card>
  );
}
