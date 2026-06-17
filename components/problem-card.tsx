import { LucideIcon } from "lucide-react";

import { Card } from "@/components/ui/card";

type ProblemCardProps = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export function ProblemCard({ title, description, icon: Icon }: ProblemCardProps) {
  return (
    <Card className="h-full bg-white p-6">
      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-900">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="text-lg font-bold tracking-normal">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">{description}</p>
    </Card>
  );
}
