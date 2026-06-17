import { Sparkles } from "lucide-react";

import { Card } from "@/components/ui/card";

type AiReminderCardProps = {
  title: string;
  children: React.ReactNode;
};

export function AiReminderCard({ title, children }: AiReminderCardProps) {
  return (
    <Card className="border-amber-200 bg-amber-50/80 p-6 shadow-crisp sm:p-7">
      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-700 text-white">
          <Sparkles className="h-6 w-6" />
        </div>
        <div>
          <h2 className="text-xl font-bold tracking-normal text-amber-950">{title}</h2>
          <p className="mt-3 text-base leading-8 text-amber-950/82">{children}</p>
        </div>
      </div>
    </Card>
  );
}
