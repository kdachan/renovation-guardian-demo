import { CheckCircle2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";

type FeatureBadgeProps = {
  label: string;
};

export function FeatureBadge({ label }: FeatureBadgeProps) {
  return (
    <Badge
      variant="outline"
      className="gap-2 border-emerald-900/12 bg-white/76 px-4 py-2 text-sm text-emerald-950 shadow-sm backdrop-blur"
    >
      <CheckCircle2 className="h-4 w-4 text-amber-700" />
      {label}
    </Badge>
  );
}
