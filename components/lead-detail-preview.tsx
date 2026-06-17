import {
  ClipboardCheck,
  FileCheck2,
  FileText,
  PackageCheck,
  TriangleAlert,
} from "lucide-react";

import { FileAccessLink } from "@/components/file-access-link";
import { LeadScoreCard } from "@/components/lead-score-card";
import { LeadStatusBadge } from "@/components/lead-status-badge";
import { Card } from "@/components/ui/card";

export type AdminLead = {
  id: string;
  name: string;
  phone: string;
  location: string;
  area: string;
  budgetRange: string;
  scope: string;
  urgency: string;
  score: number;
  status: string;
  nextAction: string;
  selectedService?: string | null;
  selectedMembership?: string | null;
  partnerType?: string | null;
  uploadedFiles: Array<{
    fileName: string;
    fileUrl?: string | null;
    fileType?: string;
  }>;
  advisorNeeds: string[];
  riskNotes: string[];
  recommendedNextStep: string;
  suggestedInternalAction: string;
};

type LeadDetailPreviewProps = {
  lead: AdminLead;
};

export function LeadDetailPreview({ lead }: LeadDetailPreviewProps) {
  return (
    <Card className="bg-white p-6 lg:sticky lg:top-24">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-amber-700">Lead detail preview</p>
          <h2 className="mt-2 text-2xl font-bold tracking-normal">{lead.name}</h2>
          <p className="mt-2 text-sm font-semibold text-muted-foreground">
            {lead.phone}
          </p>
        </div>
        <LeadStatusBadge status={lead.status} />
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-[0.7fr_1.3fr]">
        <LeadScoreCard score={lead.score} />
        <div className="grid gap-3">
          {[
            ["地區", lead.location],
            ["面積", lead.area],
            ["預算", lead.budgetRange],
            ["範圍", lead.scope],
            ["急切度", lead.urgency],
            ["顧問服務", lead.selectedService ?? "未指定"],
            ["會員意向", lead.selectedMembership ?? "未指定"],
            ["合作身份", lead.partnerType ?? "未指定"],
          ].map(([label, value]) => (
            <div
              key={label}
              className="flex justify-between gap-4 rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm"
            >
              <span className="font-semibold text-muted-foreground">{label}</span>
              <span className="text-right font-bold">{value}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-5">
        <section>
          <div className="mb-3 flex items-center gap-2 text-sm font-bold">
            <FileCheck2 className="h-4 w-4 text-amber-700" />
            已上傳文件
          </div>
          <div className="grid gap-2">
            {lead.uploadedFiles.map((file) => (
              <div
                key={`${file.fileType ?? "file"}-${file.fileName}`}
                className="rounded-lg bg-muted/45 px-3 py-2 text-sm font-semibold"
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <span>{file.fileName}</span>
                  <FileAccessLink fileUrl={file.fileUrl} />
                </div>
              </div>
            ))}
            {lead.uploadedFiles.length === 0 ? (
              <div className="rounded-lg bg-muted/45 px-3 py-2 text-sm font-semibold text-muted-foreground">
                未有文件
              </div>
            ) : null}
          </div>
        </section>

        <section>
          <div className="mb-3 flex items-center gap-2 text-sm font-bold">
            <ClipboardCheck className="h-4 w-4 text-amber-700" />
            顧問需要
          </div>
          <p className="text-sm leading-7 text-muted-foreground">
            {lead.advisorNeeds.join("、")}
          </p>
        </section>

        <section>
          <div className="mb-3 flex items-center gap-2 text-sm font-bold">
            <TriangleAlert className="h-4 w-4 text-orange-800" />
            Risk notes
          </div>
          <div className="grid gap-2">
            {lead.riskNotes.map((note) => (
              <div key={note} className="rounded-lg border border-orange-200 bg-orange-50 px-3 py-2 text-sm font-semibold text-orange-950">
                {note}
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-amber-200 bg-amber-50/75 p-4">
          <div className="mb-2 flex items-center gap-2 text-sm font-bold text-amber-950">
            <FileText className="h-4 w-4" />
            Recommended next step
          </div>
          <p className="text-sm font-semibold leading-7 text-amber-950">
            {lead.recommendedNextStep}
          </p>
        </section>

        <section className="rounded-xl border border-emerald-950/10 bg-emerald-50/65 p-4">
          <div className="mb-2 flex items-center gap-2 text-sm font-bold text-emerald-950">
            <PackageCheck className="h-4 w-4" />
            Suggested internal action
          </div>
          <p className="text-sm font-semibold leading-7 text-emerald-950">
            {lead.suggestedInternalAction}
          </p>
        </section>
      </div>
    </Card>
  );
}
