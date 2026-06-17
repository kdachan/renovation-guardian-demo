import { Factory, ShieldCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

type MaterialCardProps = {
  name: string;
  category: string;
  source: string;
  customizable: string;
  leadTime: string;
  warranty: string;
  platformPrice: string;
  marketEstimate: string;
  advantage: string;
  tags: string[];
};

export function MaterialCard({
  name,
  category,
  source,
  customizable,
  leadTime,
  warranty,
  platformPrice,
  marketEstimate,
  advantage,
  tags,
}: MaterialCardProps) {
  const specs = [
    ["類別", category],
    ["來源", source],
    ["可否定制", customizable],
    ["交期", leadTime],
    ["保養", warranty],
  ];

  return (
    <Card className="flex h-full flex-col bg-white p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-amber-700">{category}</p>
          <h3 className="mt-2 text-xl font-bold tracking-normal">{name}</h3>
        </div>
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-amber-100">
          <Factory className="h-5 w-5" />
        </div>
      </div>

      <div className="mt-5 grid gap-3">
        {specs.map(([label, value]) => (
          <div
            key={label}
            className="flex items-center justify-between gap-4 rounded-lg bg-muted/45 px-3 py-2"
          >
            <span className="text-xs font-semibold text-muted-foreground">
              {label}
            </span>
            <span className="text-right text-sm font-semibold text-foreground">
              {value}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50/75 p-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-amber-900">
          <ShieldCheck className="h-4 w-4" />
          價格透明
        </div>
        <div className="mt-4 grid gap-3">
          <div>
            <p className="text-xs font-semibold text-amber-900/65">平台源頭價</p>
            <p className="mt-1 text-2xl font-extrabold text-amber-950">
              {platformPrice}
            </p>
          </div>
          <div className="grid gap-2 text-sm">
            <p className="flex justify-between gap-4">
              <span className="text-amber-900/70">香港傳統估算</span>
              <span className="font-semibold text-amber-950">{marketEstimate}</span>
            </p>
            <p className="flex justify-between gap-4">
              <span className="text-amber-900/70">價格優勢</span>
              <span className="font-bold text-emerald-900">{advantage}</span>
            </p>
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Badge key={tag} variant="outline" className="bg-white text-xs">
            {tag}
          </Badge>
        ))}
      </div>
    </Card>
  );
}
