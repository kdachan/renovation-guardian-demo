import { HardHat } from "lucide-react";

import { ContractorStatusBadge } from "@/components/contractor-status-badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export type AdminContractor = {
  id: string;
  name: string;
  mainTrade: string;
  serviceArea: string;
  teamSize: string;
  yearsExperience: string;
  inspectionPassRate: string;
  onTimeRate: string;
  reworkRate: string;
  platformScore: number;
  status: string;
  responsibleTrades: string[];
  recentProjects: string[];
  inspectionHistory: string[];
  delayNotes: string[];
  reworkNotes: string[];
  acceptedRules: string[];
  insuranceLicense: string[];
  nextAvailableDate: string;
  recommendedProjectTypes: string[];
};

type ContractorCardProps = {
  contractor: AdminContractor;
  selected: boolean;
  onSelect: () => void;
};

export function ContractorCard({
  contractor,
  selected,
  onSelect,
}: ContractorCardProps) {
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
            <HardHat className="h-5 w-5" />
          </div>
          <ContractorStatusBadge status={contractor.status} />
        </div>
        <p className="mt-5 text-xs font-semibold text-amber-700">
          {contractor.mainTrade}
        </p>
        <h3 className="mt-2 text-lg font-bold tracking-normal">
          {contractor.name}
        </h3>
        <p className="mt-3 text-sm font-semibold text-muted-foreground">
          {contractor.serviceArea} / {contractor.teamSize}
        </p>
        <div className="mt-4 grid gap-2 text-sm">
          <div className="flex justify-between gap-3 rounded-lg bg-muted/45 px-3 py-2">
            <span className="font-semibold text-muted-foreground">驗收通過</span>
            <span className="font-bold">{contractor.inspectionPassRate}</span>
          </div>
          <div className="flex justify-between gap-3 rounded-lg bg-muted/45 px-3 py-2">
            <span className="font-semibold text-muted-foreground">準時完成</span>
            <span className="font-bold">{contractor.onTimeRate}</span>
          </div>
          <div className="flex justify-between gap-3 rounded-lg bg-muted/45 px-3 py-2">
            <span className="font-semibold text-muted-foreground">平台分</span>
            <span className="font-bold">{contractor.platformScore}</span>
          </div>
        </div>
      </Card>
    </button>
  );
}
