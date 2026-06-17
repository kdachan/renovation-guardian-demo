import Link from "next/link";
import { ArrowRight, LucideIcon } from "lucide-react";

import { Card } from "@/components/ui/card";

type SolutionSystemCardProps = {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
};

export function SolutionSystemCard({
  title,
  description,
  href,
  icon: Icon,
}: SolutionSystemCardProps) {
  return (
    <Link href={href} className="group block h-full">
      <Card className="flex h-full flex-col bg-white p-6 transition group-hover:border-amber-200 group-hover:shadow-soft">
        <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-amber-100">
          <Icon className="h-5 w-5" />
        </div>
        <h3 className="text-xl font-bold tracking-normal">{title}</h3>
        <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">
          {description}
        </p>
        <div className="mt-5 flex items-center gap-2 text-sm font-bold text-amber-800">
          進入章節
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </div>
      </Card>
    </Link>
  );
}
