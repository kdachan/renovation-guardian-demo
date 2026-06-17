"use client";

import Link from "next/link";
import { useMemo } from "react";
import {
  ArrowRight,
  ClipboardCheck,
  FileCheck2,
  FileText,
  Home,
  PackageCheck,
  Printer,
  ReceiptText,
  ShieldCheck,
  Timer,
  TriangleAlert,
  WalletCards,
} from "lucide-react";

import { ConsultantReportCard } from "@/components/consultant-report-card";
import { FileAccessLink } from "@/components/file-access-link";
import { PageContainer } from "@/components/page-container";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Lead, LeadFile } from "@/lib/lead-types";
import { ConsultantReport } from "@/lib/report-types";

type ClientReportViewProps = {
  report: ConsultantReport;
  lead: Lead;
  leadFiles: Pick<LeadFile, "file_name" | "file_type" | "file_url">[];
  isMock: boolean;
  isPreviewRoute: boolean;
  shareNotice?: string;
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("zh-HK", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export function ClientReportView({
  report,
  lead,
  leadFiles,
  isMock,
  isPreviewRoute,
  shareNotice,
}: ClientReportViewProps) {
  const projectSummary = useMemo(
    () => [
      ["地區", lead.property_location],
      ["實用面積", `${lead.usable_area_sqft} 平方呎`],
      ["預算範圍", lead.budget_range],
      ["裝修範圍", lead.renovation_scope.join("、") || "未分類"],
      ["預計開工", lead.expected_start_time],
      ["Lead score", String(lead.lead_score)],
    ],
    [lead],
  );

  const sections = [
    {
      title: "預算分析",
      description: report.budget_analysis,
      icon: WalletCards,
    },
    {
      title: "主要成本來源",
      description: report.cost_drivers,
      icon: ReceiptText,
    },
    {
      title: "源頭材料建議",
      description: report.source_material_recommendations,
      icon: PackageCheck,
    },
    {
      title: "工程風險提示",
      description: report.project_risk_notes,
      icon: TriangleAlert,
    },
    {
      title: "可能追加費項目",
      description: report.possible_variation_items,
      icon: FileCheck2,
    },
    {
      title: "施工順序建議",
      description: report.work_sequence_recommendations,
      icon: Timer,
    },
    {
      title: "驗收重點",
      description: report.inspection_priorities,
      icon: ClipboardCheck,
    },
    {
      title: "下一步顧問建議",
      description: report.next_advisor_recommendations,
      icon: ShieldCheck,
    },
  ];

  return (
    <PageContainer className="report-print-page max-w-5xl py-12 sm:py-16">
      <section className="report-section grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="mb-4 text-sm font-semibold text-amber-700">
            Client Consultant Report
          </p>
          <h1 className="max-w-4xl text-4xl font-extrabold leading-tight tracking-normal text-foreground sm:text-5xl">
            顧問級裝修分析報告
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-9 text-muted-foreground">
            在付款、簽約、開工之前，先看清楚預算、源頭材料、工程管治、驗收清單和家居護照責任。
          </p>
          {isMock ? (
            <div className="no-print mt-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-bold leading-7 text-amber-900">
              目前顯示 mock demo 報告，尚未讀取真實顧問報告。
            </div>
          ) : null}
          {isPreviewRoute ? (
            <div className="no-print mt-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-bold leading-7 text-amber-900">
              這是 MVP 預覽路由。正式客戶分享應使用安全分享連結。
            </div>
          ) : null}
          {shareNotice ? (
            <div className="no-print mt-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-bold leading-7 text-emerald-900">
              {shareNotice}
            </div>
          ) : null}
          {report.payment_status === "免費樣本" ||
          report.payment_status === "已付款" ? (
            <div className="mt-5 inline-flex rounded-full border border-amber-200 bg-white px-4 py-2 text-sm font-extrabold text-amber-800 shadow-crisp">
              {report.payment_status === "免費樣本"
                ? "免費顧問樣本"
                : "已確認顧問報告"}
            </div>
          ) : null}
          <div className="no-print mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button
              type="button"
              size="lg"
              variant="secondary"
              onClick={() => window.print()}
            >
              列印 / 下載 PDF
              <Printer className="h-4 w-4" />
            </Button>
            <Button asChild size="lg">
              <Link href="/start">
                開始裝修評估
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/demo/materials">
                查看源頭材料與透明報價
                <PackageCheck className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        <Card className="print-card overflow-hidden bg-white">
          <div className="bg-primary p-6 text-primary-foreground sm:p-7">
            <p className="text-sm font-semibold text-amber-100">報告狀態</p>
            <h2 className="mt-3 text-3xl font-bold tracking-normal">
              {report.status}
            </h2>
            <p className="mt-4 text-sm leading-7 text-white/72">
              {lead.property_location} / {lead.usable_area_sqft} 平方呎 /{" "}
              {lead.budget_range}
            </p>
          </div>
          <div className="grid gap-3 p-5">
            <div className="rounded-xl border border-border bg-muted/45 p-4">
              <p className="text-xs font-semibold text-muted-foreground">
                建立日期
              </p>
              <p className="mt-2 text-sm font-bold">
                {formatDate(report.created_at)}
              </p>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-4">
              <p className="text-xs font-semibold text-amber-900/70">
                更新日期
              </p>
              <p className="mt-2 text-sm font-bold text-amber-950">
                {formatDate(report.updated_at)}
              </p>
            </div>
          </div>
        </Card>
      </section>

      <section className="report-section mt-14">
        <SectionHeading
          eyebrow="Project Summary"
          title="項目摘要"
          description="這份報告以屋主提交資料為基礎，先建立預算、材料、工序和驗收責任的判斷框架。"
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projectSummary.map(([label, value]) => (
            <Card key={label} className="bg-white p-5">
              <p className="text-sm font-semibold text-muted-foreground">{label}</p>
              <p className="mt-2 text-lg font-extrabold tracking-normal">{value}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="report-section mt-14">
        <SectionHeading
          eyebrow="Advisor Analysis"
          title="顧問分析內容"
          description="以下內容由顧問工作台儲存，現階段仍是模板與人工編輯，不是正式 AI API 生成。"
        />
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {sections.map((section) => (
            <ConsultantReportCard key={section.title} {...section} />
          ))}
        </div>
      </section>

      <section className="report-section mt-14">
        <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold text-amber-700">Attached files</p>
            <h2 className="mt-2 text-2xl font-bold tracking-normal">
              屋主提交文件
            </h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              文件可協助顧問判斷平面、現場狀態、已有報價和潛在工程風險。
            </p>
          </div>
          <div className="grid gap-3">
            {leadFiles.map((file) => (
              <Card key={`${file.file_type}-${file.file_name}`} className="print-card bg-white p-4">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-amber-700" />
                    <div>
                      <p className="text-sm font-bold">{file.file_name}</p>
                      <p className="text-xs font-semibold text-muted-foreground">
                        {file.file_type}
                      </p>
                    </div>
                  </div>
                  <FileAccessLink
                    fileUrl={file.file_url}
                    className="text-sm font-bold text-amber-800 underline-offset-4 hover:underline"
                  />
                </div>
              </Card>
            ))}
            {leadFiles.length === 0 ? (
              <Card className="bg-white p-5">
                <p className="text-sm font-semibold text-muted-foreground">
                  未有附加文件。
                </p>
              </Card>
            ) : null}
          </div>
        </div>
      </section>

      <section className="no-print mt-14">
        <Card className="bg-primary p-6 text-primary-foreground sm:p-8">
          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/12">
                <Home className="h-6 w-6 text-amber-100" />
              </div>
              <p className="text-sm font-semibold text-amber-100">Next step</p>
              <h2 className="mt-2 text-2xl font-bold tracking-normal">
                由顧問報告進入可追責裝修流程
              </h2>
              <p className="mt-3 text-sm leading-7 text-white/72">
                下一步是確認預算、源頭材料、工程管治節點與驗收清單是否需要平台支援。
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <Button asChild size="lg" variant="secondary">
                <Link href="/start">
                  開始裝修評估
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/25 bg-white/10 text-white hover:bg-white/15"
              >
                <Link href="/demo/materials">
                  查看源頭材料與透明報價
                  <PackageCheck className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/25 bg-white/10 text-white hover:bg-white/15"
              >
                <Link href="/demo/inspection-passport">
                  查看驗收清單與家居護照
                  <ClipboardCheck className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </Card>
      </section>

      <footer className="report-footer mt-10 border-t border-border pt-5 text-xs font-semibold leading-6 text-muted-foreground">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <span>屋主裝修顧問平台 · 顧問級裝修分析報告</span>
          <span>
            Generated from saved consultant report
            {isMock ? " · Mock Demo Report" : ""}
          </span>
        </div>
      </footer>
    </PageContainer>
  );
}
