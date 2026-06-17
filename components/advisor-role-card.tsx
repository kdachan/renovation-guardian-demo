import { LucideIcon } from "lucide-react";

import { Card } from "@/components/ui/card";

type AdvisorRoleCardProps = {
  title: string;
  text: string;
  icon: LucideIcon;
};

export function AdvisorRoleCard({ title, text, icon: Icon }: AdvisorRoleCardProps) {
  return (
    <Card className="h-full bg-white p-6 transition hover:border-amber-200 hover:shadow-soft">
      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-800">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="text-lg font-bold tracking-normal">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">{text}</p>
    </Card>
  );
}
