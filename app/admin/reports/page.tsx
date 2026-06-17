"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  ClipboardCheck,
  Copy,
  FileCheck2,
  FileText,
  Hammer,
  PackageCheck,
  ReceiptText,
  ShieldCheck,
  Timer,
  TriangleAlert,
  WalletCards,
} from "lucide-react";

import { AiAssistPanel } from "@/components/ai-assist-panel";
import { FileAccessLink } from "@/components/file-access-link";
import { PageContainer } from "@/components/page-container";
import { ReportBuilderSection } from "@/components/report-builder-section";
import { ReportPreviewCard } from "@/components/report-preview-card";
import { ReportStatusPanel } from "@/components/report-status-panel";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Lead, LeadFile } from "@/lib/lead-types";
import {
  ConsultantReport,
  ConsultantReportInput,
  PaymentStatus,
  ReportStatus,
} from "@/lib/report-types";
import { generateShareToken } from "@/lib/share-token";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";

type ReportLeadFile = {
  fileName: string;
  fileUrl?: string | null;
  fileType?: string;
};

type ReportLead = {
  id: string;
  name: string;
  location: string;
  area: string;
  budgetRange: string;
  scope: string;
  expectedStart: string;
  files: ReportLeadFile[];
  advisorNeeds: string[];
  selectedService?: string | null;
  selectedMembership?: string | null;
  partnerType?: string | null;
  status: string;
  score: number;
  previewSummary: string;
  aiDraft: string;
};

type SupabaseReportLeadRow = Lead & {
  lead_files?: Pick<LeadFile, "file_name" | "file_type" | "file_url">[] | null;
};

const mockReportLeads: ReportLead[] = [
  {
    id: "L-1007",
    name: "陳小姐",
    location: "九龍太子",
    area: "480 sq.ft.",
    budgetRange: "HK$360,000–420,000",
    scope: "全屋翻新、訂製櫃、驗收支援",
    expectedStart: "3 個月內",
    files: [
      { fileName: "floor-plan-prince-edward.pdf" },
      { fileName: "site-photos-8.zip" },
      { fileName: "quotation-a.pdf" },
    ],
    advisorNeeds: ["透明預算拆解", "源頭材料建議", "工程管治支援", "驗收清單"],
    status: "待顧問審核",
    score: 92,
    previewSummary:
      "此報告會先聚焦預算合理性、材料透明度、廚廁防水風險、訂製櫃交期和驗收節點。",
    aiDraft:
      "建議先將此個案定位為高意向全屋翻新。報告應突出現有報價材料不清晰、入伙時間固定，以及防水和定制櫃交期風險。",
  },
  {
    id: "L-1006",
    name: "黃先生",
    location: "港島西營盤",
    area: "620 sq.ft.",
    budgetRange: "HK$500,000–650,000",
    scope: "全屋翻新、廚房、浴室",
    expectedStart: "1 個月內",
    files: [
      { fileName: "floor-plan-syp.jpg" },
      { fileName: "kitchen-current.png" },
    ],
    advisorNeeds: ["報價審核", "項目管治", "驗收支援"],
    status: "草稿",
    score: 88,
    previewSummary:
      "此報告應先處理急切開工、水電改動、防水測試和付款節點風險。",
    aiDraft:
      "此個案開工急切，顧問報告應把工程順序、付款 gate 和水電合規處理放在前段。",
  },
  {
    id: "L-1004",
    name: "Ng Family",
    location: "將軍澳",
    area: "710 sq.ft.",
    budgetRange: "HK$650,000+",
    scope: "全屋翻新、家私、源頭材料",
    expectedStart: "3+ months later",
    files: [
      { fileName: "floor-plan-tko.pdf" },
      { fileName: "moodboard.pdf" },
      { fileName: "quotation-b.pdf" },
    ],
    advisorNeeds: ["源頭材料建議", "透明預算拆解", "家居護照"],
    status: "可發送客戶",
    score: 84,
    previewSummary:
      "此報告應展示高預算個案的材料供應鏈策略、定制家具交期和長期家居護照價值。",
    aiDraft:
      "建議在材料策略中突出佛山定制家具、燈具和地板方案，同時保留本地合規工程處理邊界。",
  },
];

const builderTemplates = [
  {
    field: "budget_analysis",
    title: "預算分析",
    icon: WalletCards,
    getContent: (lead: ReportLead) =>
      `${lead.budgetRange} 屬於可進行顧問拆解的預算範圍，Lead score ${lead.score}。建議先分開真實工程成本、風險預留及平台管理及保障服務費。`,
  },
  {
    field: "cost_drivers",
    title: "主要成本來源",
    icon: ReceiptText,
    getContent: (lead: ReportLead) =>
      `${lead.scope} 的主要成本通常來自拆除、水電、泥水防水、木工定制、油漆收口、材料運輸與現場保護。`,
  },
  {
    field: "source_material_recommendations",
    title: "源頭材料建議",
    icon: PackageCheck,
    getContent: (lead: ReportLead) =>
      lead.advisorNeeds.some((need) => need.includes("源頭材料"))
        ? "屋主已表明需要源頭材料建議，訂製櫃、家私、燈具與 SPC 地板可優先評估源頭直供；水電、防水及煤氣相關工程需本地合規處理。"
        : "即使屋主未明確要求源頭材料，仍建議在報告中標示哪些材料可源頭直供，哪些工程必須本地合規處理。",
  },
  {
    field: "project_risk_notes",
    title: "工程風險提示",
    icon: TriangleAlert,
    getContent: (lead: ReportLead) =>
      `${lead.expectedStart} 的時間目標下，高風險位包括廚廁防水、水電改動、材料交期、定制尺寸覆尺和完工前缺陷處理。`,
  },
  {
    field: "possible_variation_items",
    title: "可能追加費項目",
    icon: FileCheck2,
    getContent: () =>
      "舊喉老化、牆身基底修補、防水重做、電位新增及材料替換均需建立變更確認流程。",
  },
  {
    field: "work_sequence_recommendations",
    title: "施工順序建議",
    icon: Timer,
    getContent: () =>
      "先確認水電和防水，再鎖定定制櫃覆尺與材料交期，最後安排油漆、安裝、清潔與分區驗收。",
  },
  {
    field: "inspection_priorities",
    title: "驗收重點",
    icon: ClipboardCheck,
    getContent: () =>
      "驗收需覆蓋防水測試、去水坡度、電位位置、櫃體收口、地板平整度和材料證書。",
  },
  {
    field: "next_advisor_recommendations",
    title: "下一步顧問建議",
    icon: BadgeCheck,
    getContent: (lead: ReportLead) =>
      `建議先與 ${lead.name} 確認預算上限、材料偏好、是否已有報價單，以及是否需要驗收與工程管治支援。`,
  },
] satisfies Array<{
  field: keyof Omit<
    ConsultantReportInput,
    | "lead_id"
    | "status"
    | "share_token"
    | "share_enabled"
    | "share_created_at"
    | "payment_status"
    | "payment_amount_hkd"
    | "payment_method"
    | "payment_note"
    | "paid_at"
    | "internal_notes"
  >;
  title: string;
  icon: typeof WalletCards;
  getContent: (lead: ReportLead) => string;
}>;

const paymentStatuses: PaymentStatus[] = [
  "未付款",
  "等待確認",
  "已付款",
  "免費樣本",
  "已退款",
];

const paymentMethods = ["FPS", "PayMe", "Bank Transfer", "Cash", "Other"];

const serviceLabels: Record<string, string> = {
  "site-measurement": "實地度尺與方案可行性確認",
  "quote-review": "歷史顧問服務（已停用）",
  "advisor-report": "歷史顧問服務（已停用）",
  "deep-consultation": "歷史顧問服務（已停用）",
};

const membershipLabels: Record<string, string> = {
  plus: "Plus 會員意向",
  pro: "Pro 會員意向",
};

const partnerLabels: Record<string, string> = {
  agent: "地產中介合作",
};

function getServiceLabel(value?: string | null) {
  return value ? serviceLabels[value] ?? value : "未指定";
}

function getMembershipLabel(value?: string | null) {
  return value ? membershipLabels[value] ?? value : "未指定";
}

function getPartnerLabel(value?: string | null) {
  return value ? partnerLabels[value] ?? value : "未指定";
}

function buildPreviewSummary(lead: ReportLead) {
  return `此報告會根據 ${lead.selectedService ?? "顧問服務"}、${lead.location}、${lead.area}、${lead.budgetRange} 和 ${lead.scope}，先整理預算合理性、源頭材料方向、工程風險與驗收清單。`;
}

function buildAiDraft(lead: ReportLead) {
  return `目前為 mock AI 顧問草稿。建議將 ${lead.name} 的個案先按 Lead score ${lead.score} 分類，重點檢視 ${lead.selectedService ?? "未指定顧問服務"}、${lead.budgetRange} 預算、${lead.expectedStart} 開工目標、${lead.scope} 範圍，以及 ${lead.advisorNeeds.join("、")}。`;
}

function mapSupabaseReportLead(row: SupabaseReportLeadRow): ReportLead {
  const lead: ReportLead = {
    id: row.id,
    name: row.name,
    location: row.property_location,
    area: `${row.usable_area_sqft} 平方呎`,
    budgetRange: row.budget_range,
    scope: row.renovation_scope.length ? row.renovation_scope.join("、") : "未分類",
    expectedStart: row.expected_start_time,
    files:
      row.lead_files?.map((file) => ({
        fileName: file.file_name,
        fileUrl: file.file_url,
        fileType: file.file_type,
      })) ?? [],
    advisorNeeds: row.advisor_needs.length ? row.advisor_needs : ["待顧問分類"],
    selectedService: getServiceLabel(row.selected_service),
    selectedMembership: getMembershipLabel(row.selected_membership),
    partnerType: getPartnerLabel(row.partner_type),
    status: row.status === "新查詢" ? "草稿" : row.status,
    score: row.lead_score,
    previewSummary: "",
    aiDraft: "",
  };

  return {
    ...lead,
    previewSummary: buildPreviewSummary(lead),
    aiDraft: buildAiDraft(lead),
  };
}

function buildReportDraft(lead: ReportLead, status: ReportStatus = "草稿"): ConsultantReportInput {
  return {
    lead_id: lead.id,
    status,
    share_token: null,
    share_enabled: false,
    share_created_at: null,
    payment_status: "未付款",
    payment_amount_hkd: null,
    payment_method: null,
    payment_note: null,
    paid_at: null,
    budget_analysis: builderTemplates[0].getContent(lead),
    cost_drivers: builderTemplates[1].getContent(lead),
    source_material_recommendations: builderTemplates[2].getContent(lead),
    project_risk_notes: builderTemplates[3].getContent(lead),
    possible_variation_items: builderTemplates[4].getContent(lead),
    work_sequence_recommendations: builderTemplates[5].getContent(lead),
    inspection_priorities: builderTemplates[6].getContent(lead),
    next_advisor_recommendations: builderTemplates[7].getContent(lead),
    internal_notes: null,
  };
}

function mapSavedReport(report: ConsultantReport): ConsultantReportInput {
  return {
    lead_id: report.lead_id,
    status: report.status,
    share_token: report.share_token,
    share_enabled: report.share_enabled,
    share_created_at: report.share_created_at,
    payment_status: report.payment_status ?? "未付款",
    payment_amount_hkd: report.payment_amount_hkd ?? null,
    payment_method: report.payment_method ?? null,
    payment_note: report.payment_note ?? null,
    paid_at: report.paid_at ?? null,
    budget_analysis: report.budget_analysis,
    cost_drivers: report.cost_drivers,
    source_material_recommendations: report.source_material_recommendations,
    project_risk_notes: report.project_risk_notes,
    possible_variation_items: report.possible_variation_items,
    work_sequence_recommendations: report.work_sequence_recommendations,
    inspection_priorities: report.inspection_priorities,
    next_advisor_recommendations: report.next_advisor_recommendations,
    internal_notes: report.internal_notes,
  };
}

export default function AdminReportsPage() {
  const [reportLeads, setReportLeads] = useState<ReportLead[]>(mockReportLeads);
  const [selectedLeadId, setSelectedLeadId] = useState(mockReportLeads[0].id);
  const [usingMockFallback, setUsingMockFallback] = useState(!isSupabaseConfigured);
  const [fetchError, setFetchError] = useState("");
  const [loadingLeads, setLoadingLeads] = useState(false);
  const [reportContent, setReportContent] = useState<ConsultantReportInput>(
    buildReportDraft(mockReportLeads[0], mockReportLeads[0].status as ReportStatus),
  );
  const [savedReportId, setSavedReportId] = useState("");
  const [loadingReport, setLoadingReport] = useState(false);
  const [savingReport, setSavingReport] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const [saveError, setSaveError] = useState("");
  const [shareOrigin, setShareOrigin] = useState("");
  const [sharingMessage, setSharingMessage] = useState("");
  const [sharingError, setSharingError] = useState("");
  const [updatingShare, setUpdatingShare] = useState(false);
  const selectedLead =
    reportLeads.find((lead) => lead.id === selectedLeadId) ?? reportLeads[0];

  const sharePath = reportContent.share_token
    ? `/reports/share/${reportContent.share_token}`
    : "";
  const shareLink = sharePath && shareOrigin ? `${shareOrigin}${sharePath}` : sharePath;
  const shareEnabled = Boolean(reportContent.share_enabled && reportContent.share_token);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setShareOrigin(window.location.origin);
    }
  }, []);

  useEffect(() => {
    let mounted = true;

    if (!supabase) {
      setUsingMockFallback(true);
      return;
    }

    async function loadReportLeads() {
      if (!supabase) return;
      setLoadingLeads(true);
      setFetchError("");

      const { data, error } = await supabase
        .from("leads")
        .select("*, lead_files(file_name, file_type, file_url)")
        .order("created_at", { ascending: false });

      if (!mounted) return;

      if (error) {
        setUsingMockFallback(true);
        setFetchError(error.message);
        setReportLeads(mockReportLeads);
        setSelectedLeadId(mockReportLeads[0].id);
        setLoadingLeads(false);
        return;
      }

      const mappedLeads = (data ?? []).map((lead) =>
        mapSupabaseReportLead(lead as SupabaseReportLeadRow),
      );

      if (mappedLeads.length === 0) {
        setUsingMockFallback(true);
        setReportLeads(mockReportLeads);
        setSelectedLeadId(mockReportLeads[0].id);
        setLoadingLeads(false);
        return;
      }

      setUsingMockFallback(false);
      setReportLeads(mappedLeads);
      setSelectedLeadId(mappedLeads[0].id);
      setLoadingLeads(false);
    }

    loadReportLeads();

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    let mounted = true;

    if (!selectedLead) return;

    async function loadSavedReport() {
      setSaveMessage("");
      setSaveError("");
      setSharingMessage("");
      setSharingError("");

      if (!supabase || usingMockFallback) {
        setSavedReportId("");
        setReportContent(
          buildReportDraft(selectedLead, selectedLead.status as ReportStatus),
        );
        return;
      }

      setLoadingReport(true);
      const { data, error } = await supabase
        .from("consultant_reports")
        .select("*")
        .eq("lead_id", selectedLead.id)
        .order("updated_at", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (!mounted) return;

      if (error) {
        setSavedReportId("");
        setReportContent(buildReportDraft(selectedLead));
        setSaveError(`未能載入已儲存報告：${error.message}`);
        setLoadingReport(false);
        return;
      }

      if (data) {
        const savedReport = data as ConsultantReport;
        setSavedReportId(savedReport.id);
        setReportContent(mapSavedReport(savedReport));
      } else {
        setSavedReportId("");
        setReportContent(buildReportDraft(selectedLead));
      }
      setLoadingReport(false);
    }

    loadSavedReport();

    return () => {
      mounted = false;
    };
  }, [selectedLead, usingMockFallback]);

  function updateReportField(
    field: keyof ConsultantReportInput,
    value: string,
  ) {
    setReportContent((current) => ({ ...current, [field]: value }));
  }

  function updateReportPatch(patch: Partial<ConsultantReportInput>) {
    setReportContent((current) => ({ ...current, ...patch }));
  }

  function updatePaymentStatus(nextStatus: PaymentStatus) {
    updateReportPatch({
      payment_status: nextStatus,
      paid_at:
        nextStatus === "已付款"
          ? reportContent.paid_at ?? new Date().toISOString()
          : null,
    });
  }

  async function saveReport(nextStatus: ReportStatus) {
    setSaveError("");
    setSaveMessage("");

    if (!supabase || usingMockFallback) {
      setReportContent((current) => ({ ...current, status: nextStatus }));
      setSaveMessage("目前為 mock demo，報告未儲存到後台。");
      return;
    }

    setSavingReport(true);
    const payload: ConsultantReportInput = {
      ...reportContent,
      lead_id: selectedLead.id,
      status: nextStatus,
      internal_notes: reportContent.internal_notes ?? null,
      share_token: reportContent.share_token ?? generateShareToken(),
      share_enabled: reportContent.share_enabled ?? false,
      share_created_at: reportContent.share_created_at ?? null,
      payment_status: reportContent.payment_status ?? "未付款",
      payment_amount_hkd: reportContent.payment_amount_hkd ?? null,
      payment_method: reportContent.payment_method ?? null,
      payment_note: reportContent.payment_note ?? null,
      paid_at:
        reportContent.payment_status === "已付款"
          ? reportContent.paid_at ?? new Date().toISOString()
          : null,
    };

    const { data, error } = savedReportId
      ? await supabase
          .from("consultant_reports")
          .update({
            ...payload,
            updated_at: new Date().toISOString(),
          })
          .eq("id", savedReportId)
          .select("*")
          .single()
      : await supabase.from("consultant_reports").insert(payload).select("*").single();

    if (error || !data) {
      setSaveError(error?.message ?? "報告儲存失敗。");
      setSavingReport(false);
      return;
    }

    const savedReport = data as ConsultantReport;
    setSavedReportId(savedReport.id);
    setReportContent(mapSavedReport(savedReport));
    setSaveMessage(
      savedReportId ? "報告已更新。" : "顧問報告草稿已儲存到 Supabase。",
    );
    setSavingReport(false);
  }

  async function updateSharing(enabled: boolean) {
    setSharingMessage("");
    setSharingError("");

    if (!supabase || usingMockFallback) {
      setReportContent((current) => ({
        ...current,
        share_token: current.share_token ?? generateShareToken(),
        share_enabled: enabled,
        share_created_at: enabled
          ? current.share_created_at ?? new Date().toISOString()
          : current.share_created_at,
      }));
      setSharingMessage(
        enabled && reportContent.payment_status === "未付款"
          ? "這份個案尚未標記付款。你仍可啟用分享，但建議先確認實地度尺或方案可行性確認費用。"
          : "目前為 mock demo，分享狀態未儲存到後台。",
      );
      return;
    }

    if (!savedReportId) {
      setSharingError("請先儲存顧問報告，再啟用客戶分享。");
      return;
    }

    setUpdatingShare(true);
    const nextShareToken = reportContent.share_token ?? generateShareToken();
    const nextShareCreatedAt = enabled
      ? reportContent.share_created_at ?? new Date().toISOString()
      : reportContent.share_created_at;

    const { data, error } = await supabase
      .from("consultant_reports")
      .update({
        share_token: nextShareToken,
        share_enabled: enabled,
        share_created_at: nextShareCreatedAt,
        updated_at: new Date().toISOString(),
      })
      .eq("id", savedReportId)
      .select("*")
      .single();

    if (error || !data) {
      setSharingError(error?.message ?? "分享設定更新失敗。");
      setUpdatingShare(false);
      return;
    }

    const savedReport = data as ConsultantReport;
    setReportContent(mapSavedReport(savedReport));
    setSharingMessage(
      enabled && reportContent.payment_status === "未付款"
        ? "這份個案尚未標記付款。你仍可啟用分享，但建議先確認實地度尺或方案可行性確認費用。"
        : enabled
          ? "客戶分享已啟用。"
          : "客戶分享已停用。",
    );
    setUpdatingShare(false);
  }

  async function copyShareLink() {
    setSharingMessage("");
    setSharingError("");

    if (!shareLink) {
      setSharingError("尚未有可複製的分享連結。");
      return;
    }

    try {
      await navigator.clipboard.writeText(shareLink);
      setSharingMessage("分享連結已複製。");
    } catch {
      setSharingError("未能自動複製，請手動複製下方連結。");
    }
  }

  return (
    <PageContainer className="py-12 sm:py-16">
      <section className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="mb-4 text-sm font-semibold text-amber-700">
            Admin Demo / 顧問報告
          </p>
          <h1 className="max-w-4xl text-4xl font-extrabold leading-tight tracking-normal text-foreground sm:text-5xl">
            顧問報告生成工作台
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-9 text-muted-foreground">
            將屋主提交的平面圖、預算、需求和風險點，整理成可支援實地度尺、方案可行性確認和正式報價前討論的顧問草稿。
          </p>
          {usingMockFallback ? (
            <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-bold leading-7 text-amber-900">
              目前顯示 mock demo 資料，尚未連接 Supabase 或尚未有真實提交。
              {fetchError ? ` 錯誤：${fetchError}` : null}
            </div>
          ) : (
            <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-bold leading-7 text-emerald-900">
              已連接 Supabase leads。顧問報告可儲存為 Supabase 草稿；AI 草稿仍為 mock。
            </div>
          )}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/admin/leads">
                返回 Lead 管理
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/admin">返回營運總覽</Link>
            </Button>
          </div>
        </div>
        <Card className="bg-primary p-7 text-primary-foreground">
          <p className="text-sm font-semibold text-amber-100">報告工作流</p>
          <h2 className="mt-3 text-3xl font-bold tracking-normal">
            Lead 變成顧問報告
          </h2>
          <p className="mt-4 text-sm leading-7 text-white/72">
            這個 mock 工作台展示顧問如何把提交資料變成標準化、可審核、可發送的報告章節。
          </p>
          <div className="mt-6">
            <Button asChild variant="secondary">
              <Link href="/demo/report">查看客戶報告 Demo</Link>
            </Button>
          </div>
        </Card>
      </section>

      <section className="mt-10 grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
        <Card className="bg-white p-6">
          <p className="text-sm font-semibold text-amber-700">Lead selector</p>
          <h2 className="mt-2 text-2xl font-bold tracking-normal">選擇個案</h2>
          {loadingLeads ? (
            <p className="mt-3 text-sm font-semibold text-muted-foreground">
              正在讀取 Supabase leads...
            </p>
          ) : null}
          <div className="mt-5 grid gap-3">
            {reportLeads.map((lead) => (
              <button
                key={lead.id}
                type="button"
                onClick={() => setSelectedLeadId(lead.id)}
                className={
                  selectedLead.id === lead.id
                    ? "rounded-xl border border-amber-200 bg-amber-50 p-4 text-left"
                    : "rounded-xl border border-border bg-muted/35 p-4 text-left transition hover:border-amber-200"
                }
              >
                <span className="flex flex-wrap items-center gap-2 text-sm font-bold">
                  {lead.name}
                  <span className="rounded-full bg-primary px-2 py-0.5 text-[11px] font-bold text-amber-100">
                    {lead.score}
                  </span>
                  <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-bold text-muted-foreground">
                    {lead.status}
                  </span>
                </span>
                <span className="mt-2 block text-xs font-semibold leading-6 text-muted-foreground">
                  {lead.location} / {lead.area} / {lead.budgetRange}
                </span>
              </button>
            ))}
          </div>
        </Card>

        <Card className="bg-white p-6">
          <p className="text-sm font-semibold text-amber-700">Input summary</p>
          <h2 className="mt-2 text-2xl font-bold tracking-normal">
            屋主提交資料摘要
          </h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {[
              ["單位地區", selectedLead.location],
              ["實用面積", selectedLead.area],
              ["預算範圍", selectedLead.budgetRange],
              ["裝修範圍", selectedLead.scope],
              ["已選服務", selectedLead.selectedService ?? "未指定"],
              ["會員意向", selectedLead.selectedMembership ?? "未指定"],
              ["合作身份", selectedLead.partnerType ?? "未指定"],
              ["預計開工", selectedLead.expectedStart],
              ["Lead score", String(selectedLead.score)],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl border border-border bg-muted/35 p-4">
                <p className="text-xs font-semibold text-muted-foreground">{label}</p>
                <p className="mt-2 text-sm font-bold leading-7">{value}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 grid gap-5 lg:grid-cols-2">
            <div>
              <p className="mb-3 text-sm font-bold">已上傳文件</p>
              <div className="grid gap-2">
                {selectedLead.files.map((file) => (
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
                {selectedLead.files.length === 0 ? (
                  <div className="rounded-lg bg-muted/45 px-3 py-2 text-sm font-semibold text-muted-foreground">
                    未有文件
                  </div>
                ) : null}
              </div>
            </div>
            <div>
              <p className="mb-3 text-sm font-bold">顧問需要</p>
              <p className="text-sm leading-7 text-muted-foreground">
                {selectedLead.advisorNeeds.join("、")}
              </p>
            </div>
          </div>
        </Card>
      </section>

      <section className="mt-14 grid gap-6 xl:grid-cols-[1.35fr_0.65fr] xl:items-start">
        <div>
          <div className="mb-6">
            <p className="text-sm font-semibold text-amber-700">
              Report builder sections
            </p>
            <div className="mt-2 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <h2 className="text-2xl font-bold tracking-normal">
                  可儲存的顧問報告章節
                </h2>
                <p className="mt-2 text-sm font-semibold leading-7 text-muted-foreground">
                  {loadingReport
                    ? "正在載入已儲存報告..."
                    : savedReportId
                      ? "已載入 Supabase 內的既有顧問報告。"
                      : "未有已儲存報告，以下先使用模板自動填入。"}
                </p>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row">
                <Button
                  type="button"
                  onClick={() => saveReport("草稿")}
                  disabled={savingReport || loadingReport}
                >
                  儲存草稿
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => saveReport("待顧問審核")}
                  disabled={savingReport || loadingReport}
                >
                  標記為待顧問審核
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => saveReport("可發送客戶")}
                  disabled={savingReport || loadingReport}
                >
                  標記為可發送客戶
                </Button>
              </div>
            </div>
            {savingReport ? (
              <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-bold text-amber-900">
                正在儲存顧問報告...
              </div>
            ) : null}
            {saveMessage ? (
              <div className="mt-4 flex flex-col gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-900 sm:flex-row sm:items-center sm:justify-between">
                <span>
                  {saveMessage}
                  {savedReportId ? (
                    <span className="mt-1 block text-xs font-semibold text-emerald-800/80">
                      可在客戶報告頁使用「列印 / 下載 PDF」輸出正式顧問報告。
                    </span>
                  ) : null}
                </span>
                {savedReportId ? (
                  <Button asChild size="sm" variant="outline">
                    <Link href={shareEnabled ? sharePath : `/reports/${savedReportId}`}>
                      查看客戶報告
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                ) : null}
              </div>
            ) : null}
            {saveError ? (
              <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-800">
                {saveError}
              </div>
            ) : null}
            <Card className="mt-5 bg-white p-5">
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                <div>
                  <p className="text-sm font-semibold text-amber-700">
                    客戶安全分享
                  </p>
                  <h3 className="mt-2 text-xl font-bold tracking-normal">
                    {shareEnabled ? "分享連結已啟用" : "客戶分享尚未啟用。"}
                  </h3>
                  <p className="mt-2 text-sm font-semibold leading-7 text-muted-foreground">
                    分享連結使用不可猜 token，不會暴露 raw report ID；停用後 public share route 不會顯示報告。
                  </p>
                </div>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <Button
                    type="button"
                    variant={shareEnabled ? "outline" : "default"}
                    onClick={() => updateSharing(true)}
                    disabled={updatingShare || loadingReport}
                  >
                    啟用客戶分享
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => updateSharing(false)}
                    disabled={updatingShare || loadingReport || !reportContent.share_token}
                  >
                    停用客戶分享
                  </Button>
                </div>
              </div>

              {shareEnabled ? (
                <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                  <p className="text-xs font-semibold text-emerald-900/70">
                    安全分享連結
                  </p>
                  <p className="mt-2 break-all text-sm font-bold text-emerald-950">
                    {shareLink}
                  </p>
                  <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                    <Button type="button" size="sm" onClick={copyShareLink}>
                      <Copy className="h-4 w-4" />
                      複製連結
                    </Button>
                    <Button asChild size="sm" variant="outline">
                      <Link href={sharePath}>查看分享報告</Link>
                    </Button>
                  </div>
                </div>
              ) : reportContent.share_token ? (
                <div className="mt-4 rounded-xl border border-border bg-muted/45 p-4">
                  <p className="text-sm font-bold text-muted-foreground">
                    已有分享 token，但客戶分享尚未啟用。此報告不會在 public share route 顯示。
                  </p>
                </div>
              ) : null}

              {sharingMessage ? (
                <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-900">
                  {sharingMessage}
                </div>
              ) : null}
              {sharingError ? (
                <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-800">
                  {sharingError}
                  {shareLink ? (
                    <span className="mt-2 block break-all text-xs font-semibold">
                      {shareLink}
                    </span>
                  ) : null}
                </div>
              ) : null}
            </Card>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {builderTemplates.map((section) => (
              <ReportBuilderSection
                key={section.title}
                title={section.title}
                icon={section.icon}
                content={String(reportContent[section.field] ?? "")}
                onChange={(value) => updateReportField(section.field, value)}
              />
            ))}
          </div>
        </div>

        <div className="grid gap-6 xl:sticky xl:top-24">
          <AiAssistPanel draft={selectedLead.aiDraft} />
          <ReportStatusPanel activeStatus={reportContent.status} />
          <Card className="bg-white p-6">
            <p className="text-sm font-semibold text-amber-700">
              Manual payment
            </p>
            <h3 className="mt-2 text-xl font-bold tracking-normal">
              實地度尺 / 方案確認收款狀態
            </h3>
            <p className="mt-2 text-sm font-semibold leading-7 text-muted-foreground">
              只記錄人工收款狀態，不接 Stripe 或任何 payment API。
            </p>

            <div className="mt-5 grid gap-4">
              <label className="grid gap-2 text-sm font-bold">
                Payment status
                <select
                  value={reportContent.payment_status}
                  onChange={(event) =>
                    updatePaymentStatus(event.target.value as PaymentStatus)
                  }
                  className="h-11 rounded-lg border border-input bg-white px-3 text-sm font-semibold outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/25"
                >
                  {paymentStatuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </label>

              <label className="grid gap-2 text-sm font-bold">
                服務費 HKD
                <input
                  type="number"
                  min="0"
                  value={reportContent.payment_amount_hkd ?? ""}
                  onChange={(event) =>
                    updateReportPatch({
                      payment_amount_hkd: event.target.value
                        ? Number(event.target.value)
                        : null,
                    })
                  }
                  placeholder="例如 980"
                  className="h-11 rounded-lg border border-input bg-white px-3 text-sm font-semibold outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/25"
                />
              </label>

              <label className="grid gap-2 text-sm font-bold">
                付款方式
                <select
                  value={reportContent.payment_method ?? ""}
                  onChange={(event) =>
                    updateReportPatch({
                      payment_method: event.target.value || null,
                    })
                  }
                  className="h-11 rounded-lg border border-input bg-white px-3 text-sm font-semibold outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/25"
                >
                  <option value="">未設定</option>
                  {paymentMethods.map((method) => (
                    <option key={method} value={method}>
                      {method}
                    </option>
                  ))}
                </select>
              </label>

              <label className="grid gap-2 text-sm font-bold">
                付款備註
                <textarea
                  value={reportContent.payment_note ?? ""}
                  onChange={(event) =>
                    updateReportPatch({ payment_note: event.target.value || null })
                  }
                  rows={4}
                  placeholder="例如 FPS reference、PayMe 截圖已核對、銀行轉帳待確認"
                  className="rounded-lg border border-input bg-white px-3 py-3 text-sm font-semibold leading-6 outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/25"
                />
              </label>

              {reportContent.payment_status === "已付款" ? (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3">
                  <p className="text-xs font-semibold text-emerald-900/70">
                    已付款時間
                  </p>
                  <p className="mt-1 text-sm font-bold text-emerald-950">
                    {reportContent.paid_at
                      ? new Intl.DateTimeFormat("zh-HK", {
                          dateStyle: "medium",
                          timeStyle: "short",
                        }).format(new Date(reportContent.paid_at))
                      : "儲存時自動記錄"}
                  </p>
                </div>
              ) : null}

              <Button
                type="button"
                variant="outline"
                onClick={() => saveReport(reportContent.status)}
                disabled={savingReport || loadingReport}
              >
                儲存付款資料
              </Button>
            </div>
          </Card>
          <ReportPreviewCard
            clientName={selectedLead.name}
            summary={
              reportContent.next_advisor_recommendations ||
              selectedLead.previewSummary
            }
            href={
              shareEnabled
                ? sharePath
                : savedReportId
                  ? `/reports/${savedReportId}`
                  : "/demo/report"
            }
          />
        </div>
      </section>

      <section className="mt-14">
        <Card className="bg-primary p-6 text-primary-foreground sm:p-8">
          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold text-amber-100">未來工作流</p>
              <h2 className="mt-2 text-2xl font-bold tracking-normal">
                從人工整理到半自動標準化顧問服務
              </h2>
              <p className="mt-3 text-sm leading-7 text-white/72">
                這個工作台未來會連接 /start 提交資料、材料庫、工程清單、驗收清單與家居護照，讓顧問報告從人工整理變成半自動標準化服務。
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                ["屋主提交入口", "/start"],
                ["源頭材料庫", "/admin/materials"],
                ["驗收清單與家居護照", "/demo/inspection-passport"],
              ].map(([label, href]) => (
                <Button
                  key={label}
                  asChild
                  variant="outline"
                  className="border-white/25 bg-white/10 text-white hover:bg-white/15"
                >
                  <Link href={href}>
                    {label}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              ))}
            </div>
          </div>
        </Card>
      </section>
    </PageContainer>
  );
}
