"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

import { ClientReportView } from "@/components/client-report-view";
import { Lead, LeadFile } from "@/lib/lead-types";
import { ConsultantReport } from "@/lib/report-types";
import { supabase } from "@/lib/supabase";

type ReportLead = Lead & {
  lead_files?: Pick<LeadFile, "file_name" | "file_type" | "file_url">[] | null;
};

type ConsultantReportWithLead = ConsultantReport & {
  leads?: ReportLead | null;
};

const fallbackLead: ReportLead = {
  id: "demo-lead",
  created_at: new Date().toISOString(),
  name: "陳小姐",
  phone: "+852 9123 4567",
  email: null,
  preferred_contact_method: "WhatsApp",
  property_location: "香港九龍",
  property_type: "私人住宅",
  usable_area_sqft: 480,
  room_count: "2",
  has_floor_plan: true,
  has_existing_quotation: true,
  renovation_scope: ["全屋翻新", "訂製櫃", "廚房", "浴室"],
  budget_range: "HK$360,000–420,000",
  expected_start_time: "1–3 個月內",
  urgency_level: "中",
  advisor_needs: ["透明報價拆解", "源頭材料建議", "工程管治支援", "驗收清單"],
  selected_service: "site-measurement",
  selected_membership: null,
  partner_type: null,
  status: "新查詢",
  lead_score: 92,
  notes: null,
  lead_files: [
    { file_name: "floor-plan-demo.pdf", file_type: "floor_plan", file_url: null },
    { file_name: "quotation-demo.pdf", file_type: "existing_quotation", file_url: null },
  ],
};

const fallbackReport: ConsultantReport = {
  id: "demo-report",
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
  lead_id: fallbackLead.id,
  status: "草稿",
  share_token: null,
  share_enabled: false,
  share_created_at: null,
  payment_status: "免費樣本",
  payment_amount_hkd: null,
  payment_method: null,
  payment_note: null,
  paid_at: null,
  budget_analysis:
    "HK$360,000–420,000 屬於可進行全屋翻新顧問拆解的預算範圍。建議先分開真實工程成本、風險預留及平台管理及保障服務費。",
  cost_drivers:
    "主要成本來自拆除、水電、泥水防水、木工定制、油漆收口、材料運輸與現場保護。",
  source_material_recommendations:
    "訂製櫃、家私、燈具與 SPC 地板可優先評估源頭材料；水電、防水及煤氣相關工程需本地合規處理。",
  project_risk_notes:
    "高風險位包括廚廁防水、水電改動、材料交期、定制尺寸覆尺和完工前缺陷處理。",
  possible_variation_items:
    "舊喉老化、牆身基底修補、防水重做、電位新增及材料替換均需建立變更確認流程。",
  work_sequence_recommendations:
    "先確認水電和防水，再鎖定定制櫃覆尺與材料交期，最後安排油漆、安裝、清潔與分區驗收。",
  inspection_priorities:
    "驗收需覆蓋防水測試、去水坡度、電位位置、櫃體收口、地板平整度和材料證書。",
  next_advisor_recommendations:
    "建議先確認預算上限、材料偏好、是否已有報價單，以及是否需要驗收清單與工程管治支援。",
  internal_notes: null,
};

export default function ClientReportPreviewPage() {
  const params = useParams<{ reportId: string }>();
  const reportId = params.reportId;
  const [report, setReport] = useState<ConsultantReport>(fallbackReport);
  const [lead, setLead] = useState<ReportLead>(fallbackLead);
  const [usingFallback, setUsingFallback] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let mounted = true;
    const client = supabase;

    if (!client || !reportId) {
      setUsingFallback(true);
      return;
    }

    async function loadReport(activeClient: NonNullable<typeof supabase>) {
      setLoading(true);
      const { data, error } = await activeClient
        .from("consultant_reports")
        .select("*, leads(*, lead_files(file_name, file_type, file_url))")
        .eq("id", reportId)
        .maybeSingle();

      if (!mounted) return;

      if (error || !data) {
        setReport(fallbackReport);
        setLead(fallbackLead);
        setUsingFallback(true);
        setLoading(false);
        return;
      }

      const loaded = data as ConsultantReportWithLead;
      setReport(loaded);
      setLead(loaded.leads ?? fallbackLead);
      setUsingFallback(false);
      setLoading(false);
    }

    loadReport(client);

    return () => {
      mounted = false;
    };
  }, [reportId]);

  return (
    <ClientReportView
      report={report}
      lead={lead}
      leadFiles={lead.lead_files ?? []}
      isMock={usingFallback}
      isPreviewRoute
      shareNotice={loading ? "正在讀取顧問報告..." : undefined}
    />
  );
}
