import { PackageCheck } from "lucide-react";

import { MaterialStatusBadge } from "@/components/material-status-badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export type AdminMaterial = {
  id: string;
  name: string;
  category: string;
  supplier: string;
  originCity: string;
  unitCost: string;
  transportCost: string;
  leadTime: string;
  customSize: string;
  certificateStatus: string;
  warrantyMonths: string;
  platformStatus: string;
  costBreakdown: string[];
  transportNote: string;
  customizationOptions: string[];
  certificates: string[];
  warrantyDetails: string;
  suitableStyles: string[];
  suitableRooms: string[];
  riskNotes: string[];
  suggestedUseCases: string[];
};

type AdminMaterialCardProps = {
  material: AdminMaterial;
  selected: boolean;
  onSelect: () => void;
};

export function AdminMaterialCard({
  material,
  selected,
  onSelect,
}: AdminMaterialCardProps) {
  return (
    <button type="button" onClick={onSelect} className="block h-full text-left">
      <Card
        className={cn(
          "h-full bg-white p-5 transition hover:border-amber-200 hover:shadow-soft",
          selected ? "border-amber-200 bg-amber-50/55" : "",
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-amber-100">
            <PackageCheck className="h-5 w-5" />
          </div>
          <MaterialStatusBadge status={material.platformStatus} />
        </div>
        <p className="mt-5 text-xs font-semibold text-amber-700">
          {material.category}
        </p>
        <h3 className="mt-2 text-lg font-bold tracking-normal">{material.name}</h3>
        <p className="mt-3 text-sm font-semibold text-muted-foreground">
          {material.supplier} / {material.originCity}
        </p>
        <div className="mt-4 grid gap-2 text-sm">
          <div className="flex justify-between gap-3 rounded-lg bg-muted/45 px-3 py-2">
            <span className="font-semibold text-muted-foreground">Unit cost</span>
            <span className="font-bold">{material.unitCost}</span>
          </div>
          <div className="flex justify-between gap-3 rounded-lg bg-muted/45 px-3 py-2">
            <span className="font-semibold text-muted-foreground">Lead time</span>
            <span className="font-bold">{material.leadTime}</span>
          </div>
          <div className="flex justify-between gap-3 rounded-lg bg-muted/45 px-3 py-2">
            <span className="font-semibold text-muted-foreground">Custom</span>
            <span className="font-bold">{material.customSize}</span>
          </div>
        </div>
      </Card>
    </button>
  );
}
