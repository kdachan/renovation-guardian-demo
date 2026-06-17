import Link from "next/link";
import { ArrowRight, LucideIcon } from "lucide-react";

import { Card } from "@/components/ui/card";

type OperationsFlowStepProps = {
  index: string;
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
};

export function OperationsFlowStep({
  index,
  title,
  description,
  href,
  icon: Icon,
}: OperationsFlowStepProps) {
  return (
    <Link href={href} className="group block h-full">
      <Card className="relative h-full overflow-hidden bg-white p-5 transition duration-200 group-hover:-translate-y-1 group-hover:border-primary/30 group-hover:shadow-lg">
        <div className="absolute right-4 top-4 text-4xl font-black text-muted/70">
          {index}
        </div>
        <div className="relative">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-amber-100">
            <Icon className="h-5 w-5" />
          </div>
          <h3 className="mt-5 text-lg font-extrabold tracking-normal text-foreground">
            {title}
          </h3>
          <p className="mt-3 min-h-20 text-sm leading-7 text-muted-foreground">
            {description}
          </p>
          <div className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-primary">
            查看
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </div>
        </div>
      </Card>
    </Link>
  );
}
