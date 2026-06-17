"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, ShieldOff } from "lucide-react";

import { ClientReportView } from "@/components/client-report-view";
import { PageContainer } from "@/components/page-container";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Lead, LeadFile } from "@/lib/lead-types";
import { ConsultantReport } from "@/lib/report-types";
import { supabase } from "@/lib/supabase";

type ReportLead = Lead & {
  lead_files?: Pick<LeadFile, "file_name" | "file_type" | "file_url">[] | null;
};

type SharedReportRow = Omit<
  ConsultantReport,
  "payment_amount_hkd" | "payment_method" | "payment_note" | "internal_notes"
> & {
  leads?: ReportLead | null;
};

function DisabledShareMessage() {
  return (
    <PageContainer className="grid min-h-[calc(100vh-4rem)] items-center py-12 sm:py-16">
      <Card className="mx-auto w-full max-w-3xl bg-white p-8 text-center sm:p-10">
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-amber-100">
          <ShieldOff className="h-7 w-7" />
        </div>
        <p className="text-sm font-semibold text-amber-700">Report Share Link</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-normal sm:text-4xl">
          這份顧問報告連結不存在或已停用。
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-sm font-semibold leading-7 text-muted-foreground">
          請向顧問確認最新分享連結。為保障屋主資料，未啟用或已停用的報告不會公開顯示。
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild>
            <Link href="/start">
              開始裝修評估
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/demo">返回 Demo 總覽</Link>
          </Button>
        </div>
      </Card>
    </PageContainer>
  );
}

export default function SharedClientReportPage() {
  const params = useParams<{ token: string }>();
  const token = params.token;
  const [report, setReport] = useState<ConsultantReport | null>(null);
  const [lead, setLead] = useState<ReportLead | null>(null);
  const [leadFiles, setLeadFiles] = useState<
    Pick<LeadFile, "file_name" | "file_type" | "file_url">[]
  >([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const client = supabase;

    if (!client || !token) {
      setLoading(false);
      return;
    }

    async function loadSharedReport(activeClient: NonNullable<typeof supabase>) {
      setLoading(true);
      const { data, error } = await activeClient
        .from("consultant_reports")
        .select(
          "id, created_at, updated_at, lead_id, status, share_token, share_enabled, share_created_at, payment_status, paid_at, budget_analysis, cost_drivers, source_material_recommendations, project_risk_notes, possible_variation_items, work_sequence_recommendations, inspection_priorities, next_advisor_recommendations, leads(*, lead_files(file_name, file_type, file_url))",
        )
        .eq("share_token", token)
        .eq("share_enabled", true)
        .maybeSingle();

      if (!mounted) return;

      if (error || !data) {
        setReport(null);
        setLead(null);
        setLeadFiles([]);
        setLoading(false);
        return;
      }

      const loaded = data as unknown as SharedReportRow;
      setReport({
        ...loaded,
        payment_amount_hkd: null,
        payment_method: null,
        payment_note: null,
        internal_notes: null,
      });
      setLead(loaded.leads ?? null);
      setLeadFiles(loaded.leads?.lead_files ?? []);
      setLoading(false);
    }

    loadSharedReport(client);

    return () => {
      mounted = false;
    };
  }, [token]);

  if (loading) {
    return (
      <PageContainer className="py-16">
        <Card className="bg-white p-8 text-center">
          <p className="text-sm font-bold text-muted-foreground">
            正在讀取安全分享報告...
          </p>
        </Card>
      </PageContainer>
    );
  }

  if (!report || !lead) {
    return <DisabledShareMessage />;
  }

  return (
    <ClientReportView
      report={report}
      lead={lead}
      leadFiles={leadFiles}
      isMock={false}
      isPreviewRoute={false}
      shareNotice="此報告透過安全分享連結開啟。"
    />
  );
}
