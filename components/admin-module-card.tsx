import Link from "next/link";
import { ArrowRight, LucideIcon } from "lucide-react";

import { Card } from "@/components/ui/card";

type AdminModuleCardProps = {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  eyebrow: string;
};

export function AdminModuleCard({
  title,
  description,
  href,
  icon: Icon,
  eyebrow,
}: AdminModuleCardProps) {
  return (
    <Link href={href} className="group block h-full">
      <Card className="flex h-full flex-col bg-white p-6 transition duration-200 group-hover:-translate-y-1 group-hover:border-primary/30 group-hover:shadow-lg">
        <div className="flex items-start justify-between gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-amber-100">
            <Icon className="h-5 w-5" />
          </div>
          <span className="rounded-full bg-muted px-3 py-1 text-xs font-bold text-muted-foreground">
            {eyebrow}
          </span>
        </div>
        <h3 className="mt-5 text-xl font-extrabold tracking-normal text-foreground">
          {title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">
          {description}
        </p>
        <div className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary">
          進入模組
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </div>
      </Card>
    </Link>
  );
}
