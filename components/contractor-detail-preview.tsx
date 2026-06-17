import {
  BadgeCheck,
  CalendarDays,
  ClipboardCheck,
  FileCheck2,
  ShieldCheck,
  TimerReset,
  TriangleAlert,
  Wrench,
} from "lucide-react";

import { AdminContractor } from "@/components/contractor-card";
import { ContractorStatusBadge } from "@/components/contractor-status-badge";
import { Card } from "@/components/ui/card";

type ContractorDetailPreviewProps = {
  contractor: AdminContractor;
};

function ListBlock({
  title,
  items,
  tone = "neutral",
}: {
  title: string;
  items: string[];
  tone?: "neutral" | "risk" | "success";
}) {
  const toneClass =
    tone === "risk"
      ? "border-orange-200 bg-orange-50 text-orange-950"
      : tone === "success"
        ? "border-emerald-200 bg-emerald-50 text-emerald-950"
        : "border-border bg-muted/45 text-foreground";

  return (
    <section>
      <p className="mb-3 text-sm font-bold">{title}</p>
      <div className="grid gap-2">
        {items.map((item) => (
          <div key={item} className={`rounded-lg border px-3 py-2 text-sm font-semibold ${toneClass}`}>
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}

export function ContractorDetailPreview({
  contractor,
}: ContractorDetailPreviewProps) {
  return (
    <Card className="bg-white p-6 lg:sticky lg:top-24">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-amber-700">
            Contractor detail preview
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-normal">
            {contractor.name}
          </h2>
          <p className="mt-2 text-sm font-semibold text-muted-foreground">
            {contractor.serviceArea} / {contractor.yearsExperience} 經驗
          </p>
        </div>
        <ContractorStatusBadge status={contractor.status} />
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {[
          ["驗收通過", contractor.inspectionPassRate],
          ["準時完成", contractor.onTimeRate],
          ["返工率", contractor.reworkRate],
        ].map(([label, value]) => (
          <div key={label} className="rounded-xl border border-border bg-muted/40 p-4">
            <p className="text-xs font-semibold text-muted-foreground">{label}</p>
            <p className="mt-2 text-2xl font-extrabold">{value}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-5">
        <section className="rounded-xl border border-amber-200 bg-amber-50/75 p-4">
          <div className="mb-2 flex items-center gap-2 text-sm font-bold text-amber-950">
            <CalendarDays className="h-4 w-4" />
            Next available date
          </div>
          <p className="text-sm font-semibold leading-7 text-amber-950">
            {contractor.nextAvailableDate}
          </p>
        </section>

        <ListBlock title="Responsible trades" items={contractor.responsibleTrades} />
        <ListBlock title="Recent project records" items={contractor.recentProjects} />

        <section>
          <div className="mb-3 flex items-center gap-2 text-sm font-bold">
            <ClipboardCheck className="h-4 w-4 text-amber-700" />
            Inspection history
          </div>
          <div className="grid gap-2">
            {contractor.inspectionHistory.map((item) => (
              <div key={item} className="rounded-lg bg-muted/45 px-3 py-2 text-sm font-semibold">
                {item}
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="mb-3 flex items-center gap-2 text-sm font-bold">
            <TriangleAlert className="h-4 w-4 text-orange-800" />
            Delay notes
          </div>
          <ListBlock title="" items={contractor.delayNotes} tone="risk" />
        </section>

        <section>
          <div className="mb-3 flex items-center gap-2 text-sm font-bold">
            <TimerReset className="h-4 w-4 text-orange-800" />
            Rework notes
          </div>
          <ListBlock title="" items={contractor.reworkNotes} tone="risk" />
        </section>

        <section>
          <div className="mb-3 flex items-center gap-2 text-sm font-bold">
            <ShieldCheck className="h-4 w-4 text-emerald-900" />
            Accepted platform rules
          </div>
          <ListBlock title="" items={contractor.acceptedRules} tone="success" />
        </section>

        <section>
          <div className="mb-3 flex items-center gap-2 text-sm font-bold">
            <FileCheck2 className="h-4 w-4 text-amber-700" />
            Insurance / license placeholder
          </div>
          <ListBlock title="" items={contractor.insuranceLicense} />
        </section>

        <section>
          <div className="mb-3 flex items-center gap-2 text-sm font-bold">
            <Wrench className="h-4 w-4 text-amber-700" />
            Recommended project types
          </div>
          <p className="text-sm leading-7 text-muted-foreground">
            {contractor.recommendedProjectTypes.join("、")}
          </p>
        </section>

        <section className="rounded-xl border border-emerald-200 bg-emerald-50/75 p-4">
          <div className="mb-2 flex items-center gap-2 text-sm font-bold text-emerald-950">
            <BadgeCheck className="h-4 w-4" />
            Governance note
          </div>
          <p className="text-sm font-semibold leading-7 text-emerald-950">
            所有派單需綁定工程清單、相片紀錄、付款節點與驗收結果。
          </p>
        </section>
      </div>
    </Card>
  );
}
