import { LucideIcon } from "lucide-react";

import { Card } from "@/components/ui/card";

type ReportBuilderSectionProps = {
  title: string;
  content: string;
  icon: LucideIcon;
  onChange?: (value: string) => void;
};

export function ReportBuilderSection({
  title,
  content,
  icon: Icon,
  onChange,
}: ReportBuilderSectionProps) {
  return (
    <Card className="bg-white p-5">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-amber-100">
          <Icon className="h-5 w-5" />
        </div>
        <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-900">
          可編輯 mock
        </span>
      </div>
      <h3 className="text-lg font-bold tracking-normal">{title}</h3>
      <div className="mt-4 rounded-xl border border-border bg-muted/35 p-4">
        {onChange ? (
          <textarea
            value={content}
            onChange={(event) => onChange(event.target.value)}
            className="min-h-32 w-full resize-y bg-transparent text-sm font-semibold leading-7 text-muted-foreground outline-none"
          />
        ) : (
          <p className="min-h-20 text-sm font-semibold leading-7 text-muted-foreground">
            {content}
          </p>
        )}
      </div>
    </Card>
  );
}
