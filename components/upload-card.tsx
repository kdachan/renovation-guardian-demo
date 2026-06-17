import { FileCheck2, UploadCloud } from "lucide-react";

import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type UploadCardProps = {
  title: string;
  status: string;
  description: string;
  optional?: boolean;
};

export function UploadCard({
  title,
  status,
  description,
  optional = false,
}: UploadCardProps) {
  return (
    <Card
      className={cn(
        "flex h-full flex-col gap-4 border-dashed bg-white p-5 transition hover:border-amber-300 hover:shadow-soft",
        optional ? "border-muted-foreground/25" : "border-emerald-900/20",
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-base font-bold">{title}</h3>
          <p
            className={cn(
              "mt-2 text-sm font-semibold",
              optional ? "text-muted-foreground" : "text-emerald-900",
            )}
          >
            {status}
          </p>
        </div>
        <div
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
            optional ? "bg-muted text-muted-foreground" : "bg-emerald-950 text-amber-100",
          )}
        >
          {optional ? (
            <UploadCloud className="h-5 w-5" />
          ) : (
            <FileCheck2 className="h-5 w-5" />
          )}
        </div>
      </div>
      <p className="text-sm leading-7 text-muted-foreground">{description}</p>
    </Card>
  );
}
