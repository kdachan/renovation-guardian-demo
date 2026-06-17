"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  BookOpenCheck,
  Boxes,
  BriefcaseBusiness,
  ClipboardCheck,
  Factory,
  FileText,
  Gauge,
  HandCoins,
  HardHat,
  Home,
  LayoutDashboard,
  ListChecks,
  ShieldCheck,
  Sparkles,
  Timer,
  TriangleAlert,
  UserCheck,
  Users,
  Wrench,
} from "lucide-react";

import { AdminModuleCard } from "@/components/admin-module-card";
import { AdminMockNotice } from "@/components/admin-mock-notice";
import { AdminOverviewKpiCard } from "@/components/admin-overview-kpi-card";
import { BusinessSnapshotCard } from "@/components/business-snapshot-card";
import { OperationsFlowStep } from "@/components/operations-flow-step";
import { PageContainer } from "@/components/page-container";
import { RiskAlertCard } from "@/components/risk-alert-card";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";

const kpis = [
  {
    label: "本月新查詢",
    value: "42",
    note: "來自 /start 及顧問入口",
    icon: Users,
  },
  {
    label: "高意向個案",
    value: "11",
    note: "Lead score 85+",
    icon: Sparkles,
  },
  {
    label: "已生成顧問報告",
    value: "18",
    note: "Supabase 可儲存草稿",
    icon: FileText,
  },
  {
    label: "認證材料",
    value: "126",
    note: "含高信任材料 38 項",
    icon: Factory,
  },
  {
    label: "認證施工隊",
    value: "24",
    note: "覆蓋 10 個主要工種",
    icon: HardHat,
  },
  {
    label: "預估工程總額",
    value: "HK$5.1M",
    note: "進行中 pipeline",
    icon: HandCoins,
  },
  {
    label: "預估平台管理及保障服務費",
    value: "HK$663K",
    note: "按 13% 模型估算",
    icon: BriefcaseBusiness,
  },
  {
    label: "進行中工程",
    value: "7",
    note: "含 3 個待驗收節點",
    icon: Timer,
  },
];

const flowSteps = [
  {
    title: "/start 提交資料",
    description: "屋主提交單位、預算、時間、需求和 mock 文件，成為可評估個案。",
    href: "/start",
    icon: Home,
  },
  {
    title: "Lead 評估",
    description: "以預算、開工時間、文件完整度和顧問需要判斷跟進優先級。",
    href: "/admin/leads",
    icon: UserCheck,
  },
  {
    title: "顧問報告",
    description: "把屋主資料整理成預算、材料、風險和驗收建議。",
    href: "/admin/reports",
    icon: FileText,
  },
  {
    title: "材料方案",
    description: "從源頭材料庫挑選可報價、可追蹤、有保養的材料選項。",
    href: "/admin/materials",
    icon: Boxes,
  },
  {
    title: "施工隊匹配",
    description: "根據工種、地區、驗收通過率和延誤風險分派認證施工隊。",
    href: "/admin/contractors",
    icon: HardHat,
  },
  {
    title: "工程管治",
    description: "用時間線管理進度、付款節點、照片證據和變更確認。",
    href: "/demo/timeline",
    icon: Gauge,
  },
  {
    title: "驗收與保養",
    description: "完工後把驗收結果、證書、保養和維修紀錄存入家居護照。",
    href: "/demo/inspection-passport",
    icon: BookOpenCheck,
  },
];

const modules = [
  {
    title: "Lead 管理",
    description: "集中查看屋主查詢、lead score、風險備註、顧問需要和下一步跟進。",
    href: "/admin/leads",
    icon: Users,
    eyebrow: "CRM",
  },
  {
    title: "顧問報告",
    description: "把屋主資料轉化成可審核、可發送，並可支援實地度尺與正式報價前確認的顧問草稿。",
    href: "/admin/reports",
    icon: FileText,
    eyebrow: "Advisor",
  },
  {
    title: "源頭材料庫",
    description: "管理源頭工廠、透明成本、交期、證書、保養和適用場景。",
    href: "/admin/materials",
    icon: Factory,
    eyebrow: "Supply",
  },
  {
    title: "認證施工隊",
    description: "以驗收通過率、準時率、返工率和平台規則管理施工合作網絡。",
    href: "/admin/contractors",
    icon: HardHat,
    eyebrow: "Network",
  },
  {
    title: "客戶前台 Demo",
    description: "展示給投資者和客戶看的完整屋主側顧問平台故事。",
    href: "/demo",
    icon: LayoutDashboard,
    eyebrow: "Demo",
  },
  {
    title: "開始裝修評估",
    description: "屋主提交裝修資料的主要轉化入口，未來會連接 lead 工作流。",
    href: "/start",
    icon: ClipboardCheck,
    eyebrow: "Conversion",
  },
];

const riskAlerts = [
  {
    title: "2 個高意向 lead 尚未聯絡",
    description: "Lead score 90+，已有平面圖和預算，建議 24 小時內安排顧問 call。",
    severity: "high" as const,
    icon: Users,
  },
  {
    title: "1 個材料交期需確認",
    description: "定制櫃板材方案仍未確認出貨日期，可能影響木工進場節點。",
    severity: "medium" as const,
    icon: Boxes,
  },
  {
    title: "1 個施工隊返工率偏高",
    description: "近 3 個工程的收口返工率上升，需要暫緩分派高時效個案。",
    severity: "medium" as const,
    icon: Wrench,
  },
  {
    title: "3 份顧問報告待審核",
    description: "報告已由 mock AI 草稿生成，等待顧問確認預算和風險語氣。",
    severity: "low" as const,
    icon: FileText,
  },
  {
    title: "1 個工程變更等待屋主確認",
    description: "現場發現舊喉老化，未經 App 內確認前不應施工及收費。",
    severity: "high" as const,
    icon: TriangleAlert,
  },
];

const businessSnapshot = [
  {
    label: "平均工程成本",
    value: "HK$340,000",
    description: "以 480 呎兩房全屋翻新示範個案作為基準。",
  },
  {
    label: "平台管理及保障服務費",
    value: "13%",
    description: "按真實工程成本計算工程治理、驗收、協調和保障服務費。",
  },
  {
    label: "平均平台收入",
    value: "HK$44,200 / 單",
    description: "不靠材料黑箱利潤，而靠標準化工程管治、驗收和保障服務收費。",
  },
  {
    label: "本月預估平台收入",
    value: "HK$221,000",
    description: "以已轉化及高機率工程 pipeline 作保守 mock 估算。",
  },
];

const revenueSources = [
  "Plus 會員年費",
  "Pro 高次數會員年費",
  "AI credits 按次購買",
  "實地度尺與方案可行性確認",
  "平台管理及保障服務費",
  "源頭材料供應鏈服務",
  "驗收、保養、維修長尾收入",
];

const serviceLabels: Record<string, string> = {
  "site-measurement": "實地度尺與方案可行性確認",
  "quote-review": "歷史顧問服務（已停用）",
  "advisor-report": "歷史顧問服務（已停用）",
  "deep-consultation": "歷史顧問服務（已停用）",
};

const serviceInsightLabels = [
  "實地度尺與方案可行性確認",
  "尚未選擇服務",
];

type ServiceInsightRow = {
  selected_service: string | null;
  selected_membership: string | null;
  partner_type: string | null;
};

const mockLeadIntentRows: ServiceInsightRow[] = [
  {
    selected_service: "site-measurement",
    selected_membership: "plus",
    partner_type: null,
  },
  {
    selected_service: "site-measurement",
    selected_membership: "plus",
    partner_type: null,
  },
  {
    selected_service: "site-measurement",
    selected_membership: null,
    partner_type: null,
  },
  {
    selected_service: "site-measurement",
    selected_membership: null,
    partner_type: null,
  },
  {
    selected_service: "site-measurement",
    selected_membership: null,
    partner_type: null,
  },
  {
    selected_service: "site-measurement",
    selected_membership: "pro",
    partner_type: "agent",
  },
  {
    selected_service: "site-measurement",
    selected_membership: "pro",
    partner_type: "agent",
  },
  {
    selected_service: null,
    selected_membership: "plus",
    partner_type: null,
  },
  {
    selected_service: null,
    selected_membership: null,
    partner_type: null,
  },
];

function getServiceLabel(value?: string | null) {
  return value ? serviceLabels[value] ?? value : "尚未選擇服務";
}

function buildServiceInsight(rows: ServiceInsightRow[]) {
  const counts = serviceInsightLabels.reduce<Record<string, number>>((acc, label) => {
    acc[label] = 0;
    return acc;
  }, {});

  rows.forEach((row) => {
    const label = getServiceLabel(row.selected_service);
    counts[label] = (counts[label] ?? 0) + 1;
  });

  const selectedOnly = Object.entries(counts).filter(
    ([label]) => label !== "尚未選擇服務",
  );
  const [topLabel, topCount] = selectedOnly.sort((a, b) => b[1] - a[1])[0] ?? [
    "尚未有足夠資料",
    0,
  ];

  return {
    counts,
    topLabel: topCount > 0 ? topLabel : "尚未有足夠資料",
    topCount,
  };
}

function buildMembershipInsight(rows: ServiceInsightRow[]) {
  return {
    plus: rows.filter((row) => row.selected_membership === "plus").length,
    pro: rows.filter((row) => row.selected_membership === "pro").length,
    agent: rows.filter((row) => row.partner_type === "agent").length,
  };
}

export default function AdminOverviewPage() {
  const [serviceRows, setServiceRows] =
    useState<ServiceInsightRow[]>(mockLeadIntentRows);
  const [usingServiceMock, setUsingServiceMock] = useState(!isSupabaseConfigured);

  useEffect(() => {
    let mounted = true;

    if (!supabase) {
      setUsingServiceMock(true);
      return;
    }

    async function loadServiceInsight() {
      if (!supabase) return;
      const { data, error } = await supabase
        .from("leads")
        .select("selected_service, selected_membership, partner_type");

      if (!mounted) return;

      if (error || !data || data.length === 0) {
        setUsingServiceMock(true);
        return;
      }

      setServiceRows(data as ServiceInsightRow[]);
      setUsingServiceMock(false);
    }

    loadServiceInsight();

    return () => {
      mounted = false;
    };
  }, []);

  const serviceInsight = useMemo(
    () => buildServiceInsight(serviceRows),
    [serviceRows],
  );
  const membershipInsight = useMemo(
    () => buildMembershipInsight(serviceRows),
    [serviceRows],
  );

  return (
    <PageContainer className="py-12 sm:py-16">
      <section className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="mb-4 text-sm font-semibold text-amber-700">
            Admin Demo / 營運總覽
          </p>
          <h1 className="max-w-4xl text-4xl font-extrabold leading-tight tracking-normal text-foreground sm:text-5xl">
            裝修顧問平台營運總覽
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-9 text-muted-foreground">
            從客戶查詢、顧問報告、源頭材料、認證施工隊，到工程管治與家居護照，集中管理整個裝修顧問工作流。
          </p>
          <AdminMockNotice />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/admin/leads">
                進入 Lead 管理
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/demo">查看客戶前台 Demo</Link>
            </Button>
          </div>
        </div>
        <Card className="bg-primary p-7 text-primary-foreground">
          <p className="text-sm font-semibold text-amber-100">營運系統</p>
          <h2 className="mt-3 text-3xl font-bold tracking-normal">
            把裝修顧問服務變成可複製流程
          </h2>
          <p className="mt-4 text-sm leading-7 text-white/72">
            這個 overview 串起前台提交、內部顧問報告、材料資料庫、施工隊治理、工程管治時間線和家居護照，展示平台的真正營運骨架。
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3 text-sm font-semibold text-amber-100">
            <div className="rounded-xl bg-white/10 p-4">
              <p className="text-2xl font-extrabold text-white">7</p>
              <p className="mt-1 text-white/70">連接模組</p>
            </div>
            <div className="rounded-xl bg-white/10 p-4">
              <p className="text-2xl font-extrabold text-white">1</p>
              <p className="mt-1 text-white/70">屋主流程</p>
            </div>
          </div>
        </Card>
      </section>

      <section className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <AdminOverviewKpiCard key={kpi.label} {...kpi} />
        ))}
      </section>

      <section className="mt-16">
        <SectionHeading
          eyebrow="Membership intent"
          title="會員方案與合作意向"
          description="會員意向用來觀察 AI 設計入口、高清升級、家居護照和推薦分享是否正在帶來新的 lead 來源。"
        />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            {
              label: "Plus 會員意向",
              value: membershipInsight.plus,
              note: "普通屋主對高清、細節修改、家居護照和保養提醒的升級興趣。",
            },
            {
              label: "Pro 會員意向",
              value: membershipInsight.pro,
              note: "高次數 AI 設計、分享 quota 和推薦回饋的潛在需求。",
            },
            {
              label: "地產中介合作",
              value: membershipInsight.agent,
              note: "買樓後增值服務、客戶轉介和 Pro 會員合作線索。",
            },
          ].map((item) => (
            <Card key={item.label} className="bg-white p-6">
              <p className="text-sm font-semibold text-muted-foreground">
                {item.label}
              </p>
              <p className="mt-3 text-3xl font-extrabold tracking-normal text-foreground">
                {item.value}
              </p>
              <p className="mt-2 text-xs font-semibold leading-6 text-muted-foreground">
                {usingServiceMock ? "Mock insight data" : "Supabase leads"}
              </p>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                {item.note}
              </p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <SectionHeading
          eyebrow="Service conversion"
          title="顧問服務選擇洞察"
          description="這個指標用來判斷哪一種顧問服務最容易吸引用戶提交資料，協助調整定價與推廣訊息。"
        />
        <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_0.85fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            {serviceInsightLabels.map((label) => (
              <Card key={label} className="bg-white p-6">
                <p className="text-sm font-semibold text-muted-foreground">
                  {label}
                </p>
                <p className="mt-3 text-3xl font-extrabold tracking-normal text-foreground">
                  {serviceInsight.counts[label] ?? 0}
                </p>
                <p className="mt-2 text-xs font-semibold leading-6 text-muted-foreground">
                  {usingServiceMock ? "Mock insight data" : "Supabase leads"}
                </p>
              </Card>
            ))}
          </div>
          <Card className="bg-primary p-7 text-primary-foreground">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-amber-100">
              <BarChart3 className="h-6 w-6" />
            </div>
            <p className="text-sm font-semibold text-amber-100">
              Most selected tier
            </p>
            <h3 className="mt-2 text-3xl font-extrabold tracking-normal">
              {serviceInsight.topLabel}
            </h3>
            <p className="mt-4 text-sm font-semibold leading-7 text-white/72">
              目前最高選擇數：{serviceInsight.topCount}。可用來判斷首頁、顧問服務頁和推廣訊息是否正在吸引正確客群。
            </p>
          </Card>
        </div>
      </section>

      <section className="mt-16">
        <SectionHeading
          eyebrow="Operations flow"
          title="從屋主提交到工程交付的一條工作流"
          description="每個節點都不是獨立頁面，而是同一個裝修顧問平台的資料流、決策流和責任流。"
        />
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-7">
          {flowSteps.map((step, index) => (
            <OperationsFlowStep
              key={step.title}
              index={`0${index + 1}`}
              {...step}
            />
          ))}
        </div>
      </section>

      <section className="mt-16">
        <SectionHeading
          eyebrow="Modules"
          title="核心營運模組"
          description="Admin overview 提供營運入口；每個模組再處理自己的專業資料和流程。"
        />
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {modules.map((module) => (
            <AdminModuleCard key={module.title} {...module} />
          ))}
        </div>
      </section>

      <section className="mt-16">
        <SectionHeading
          eyebrow="Risk watchlist"
          title="今日需要營運團隊留意的事項"
          description="風險不是等客訴後才處理，而是在 lead、材料、施工隊、報告和工程變更節點提前浮現。"
        />
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {riskAlerts.map((alert) => (
            <RiskAlertCard key={alert.title} {...alert} />
          ))}
        </div>
      </section>

      <section className="mt-16">
        <SectionHeading
          eyebrow="Business model"
          title="收入模型快照"
          description="平台價值從 AI 設計會員開始，經實地度尺進入正式報價，再延伸到工程治理、源頭材料和長尾服務。"
        />
        <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_0.82fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            {businessSnapshot.map((item) => (
              <BusinessSnapshotCard key={item.label} {...item} />
            ))}
          </div>
          <Card className="bg-primary p-7 text-primary-foreground">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-amber-100">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="text-2xl font-extrabold tracking-normal">
              主要收入來源
            </h3>
            <p className="mt-3 text-sm leading-7 text-white/72">
              收入邏輯建立在會員升級、現場確認、工程治理、源頭材料和長期家居服務之上，而不是把材料和工程利潤藏在總價裡。
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {revenueSources.map((source) => (
                <span
                  key={source}
                  className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold text-amber-100"
                >
                  {source}
                </span>
              ))}
            </div>
          </Card>
        </div>
      </section>

      <section className="mt-16">
        <Card className="bg-white p-7 sm:p-9">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-800">
                <BadgeCheck className="h-4 w-4" />
                Platform moat
              </div>
              <h2 className="text-3xl font-extrabold tracking-normal text-foreground">
                後台真正展示的是流程與數據護城河
              </h2>
              <p className="mt-4 max-w-3xl text-base leading-8 text-muted-foreground">
                這個後台展示的是平台真正的護城河：不是單一設計圖，而是從 lead、報告、材料、施工隊、工程管治到保養的完整數據與流程系統。
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Button asChild>
                <Link href="/admin/reports">
                  查看報告工作台
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/admin/materials">查看源頭材料庫</Link>
              </Button>
            </div>
          </div>
        </Card>
      </section>
    </PageContainer>
  );
}
