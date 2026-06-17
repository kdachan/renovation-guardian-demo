import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  ClipboardCheck,
  FileCheck2,
  FileText,
  HandCoins,
  Hammer,
  Landmark,
  PackageCheck,
  PenLine,
  Ruler,
  ShieldCheck,
  Sparkles,
  TriangleAlert,
  WalletCards,
  Wrench,
} from "lucide-react";

import { BudgetIntelligenceCard } from "@/components/budget-intelligence-card";
import { ConsultantReportCard } from "@/components/consultant-report-card";
import { PageContainer } from "@/components/page-container";
import { RiskCard } from "@/components/risk-card";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const budgetItems = [
  {
    label: "真實工程成本",
    amount: "HK$340,000",
    note: "材料、施工、運輸、保護及現場必要支出的顧問估算。",
    icon: Hammer,
  },
  {
    label: "平台顧問及保障服務費",
    amount: "約 HK$44,200",
    note: "以真實工程成本約 13% 計算，覆蓋分析、拆解、時間線、驗收與保養文件。",
    icon: ShieldCheck,
  },
  {
    label: "風險預留",
    amount: "HK$20,000–35,000",
    note: "預留予水電變更、防水復測、材料補貨及現場不可見問題。",
    icon: TriangleAlert,
  },
  {
    label: "傳統市場參考價",
    amount: "HK$400,000–450,000",
    note: "傳統一口價常把材料、人工、利潤與風險預留混在一起。",
    icon: Landmark,
  },
  {
    label: "預估節省或價值提升",
    amount: "約 8%–15%",
    note: "不是承諾最低價，而是透過透明成本、源頭材料和責任文件降低風險成本。",
    icon: HandCoins,
    highlight: true,
  },
];

const risks = [
  {
    title: "材料延誤",
    level: "中高風險",
    description: "訂製櫃、地板、燈具若未提前鎖定交期，入伙日可能延後 7–14 日。",
    mitigation: "先排材料下單節點，將收貨日綁定工程管治時間線。",
    icon: PackageCheck,
  },
  {
    title: "尺寸錯誤",
    level: "中風險",
    description: "香港細單位常見非標準尺寸，櫃體、門框、家具一旦尺寸錯誤會造成返工。",
    mitigation: "施工前做現場覆尺，定制材料需保留確認紀錄。",
    icon: Ruler,
  },
  {
    title: "中途追加費",
    level: "中高風險",
    description: "水電改位、防水修補、牆身基底處理最容易在開工後變成追加項。",
    mitigation: "把潛在追加項先列入風險預留與變更確認流程。",
    icon: WalletCards,
  },
  {
    title: "驗收不合格",
    level: "中風險",
    description: "防水、去水、電位、櫃體收口若沒有標準檢查，問題通常到入住後才發現。",
    mitigation: "每個施工節點對應驗收清單與相片紀錄。",
    icon: ClipboardCheck,
  },
  {
    title: "保養責任不清",
    level: "中風險",
    description: "材料、五金、電器與施工保養若沒有歸檔，維修時很難追到責任方。",
    mitigation: "把證書、保養、供應商責任存入家居護照。",
    icon: FileCheck2,
  },
];

const recommendations = [
  {
    title: "適合源頭直供",
    value: "訂製櫃、家私、燈具、SPC 地板",
    description:
      "這些品類款式更新快、可規格化比價，適合以佛山 / 大灣區供應鏈降低材料差價並提高定制能力。",
    icon: Sparkles,
  },
  {
    title: "必須本地合規處理",
    value: "水電、防水、泥水、煤氣相關工程",
    description:
      "涉及安全、牌照、現場責任和香港標準的工程，應由本地合規師傅處理並保留施工紀錄。",
    icon: Wrench,
  },
  {
    title: "需要重點驗收",
    value: "防水、去水、電位、櫃體收口、地板平整",
    description:
      "這些節點影響入住後維修成本，平台會用清單、相片與責任紀錄把問題前置。",
    icon: BadgeCheck,
  },
];

const trustMechanisms = [
  {
    title: "工程清單",
    description: "把一口價拆成材料、人工、工序和交付項目，避免口頭承諾。",
    icon: FileText,
  },
  {
    title: "合約責任",
    description: "清楚標示供應商、施工方、平台顧問和屋主各自責任。",
    icon: ShieldCheck,
  },
  {
    title: "驗收節點",
    description: "每個關鍵工序都有驗收標準、相片紀錄和缺陷跟進。",
    icon: ClipboardCheck,
  },
  {
    title: "保養文件",
    description: "材料證書、保養期、維修聯絡和責任方存入家居護照。",
    icon: FileCheck2,
  },
  {
    title: "變更確認",
    description: "任何追加費、材料替換、工期變更都需要留下確認紀錄。",
    icon: PenLine,
  },
];

export default function ReportPage() {
  return (
    <PageContainer className="py-12 sm:py-16">
      <section className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="mb-4 text-sm font-semibold text-amber-700">
            Premium Consultant Report
          </p>
          <h1 className="max-w-4xl text-4xl font-extrabold leading-tight tracking-normal text-foreground sm:text-5xl">
            顧問級裝修分析報告
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-9 text-muted-foreground">
            在你付款、簽約、開工之前，先看清楚預算、風險、材料和施工責任。
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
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

        <Card className="overflow-hidden bg-white">
          <div className="bg-primary p-6 text-primary-foreground sm:p-7">
            <p className="text-sm font-semibold text-amber-100">示範項目</p>
            <h2 className="mt-3 text-3xl font-bold tracking-normal">
              香港 480 呎兩房單位
            </h2>
            <p className="mt-4 text-sm leading-7 text-white/72">
              平台角色是屋主的裝修顧問，先拆解成本與責任，再協助屋主判斷材料、工序和驗收安排。
            </p>
          </div>
          <div className="grid gap-3 p-5">
            <div className="rounded-xl border border-border bg-muted/45 p-4">
              <p className="text-xs font-semibold text-muted-foreground">
                預算範圍
              </p>
              <p className="mt-2 text-2xl font-extrabold">HK$360,000–420,000</p>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-4">
              <p className="text-xs font-semibold text-amber-900/70">
                裝修目標
              </p>
              <p className="mt-2 text-sm font-bold leading-7 text-amber-950">
                源頭材料、透明報價、工程管治、驗收清單
              </p>
            </div>
          </div>
        </Card>
      </section>

      <section className="mt-14">
        <SectionHeading
          eyebrow="Budget Intelligence"
          title="預算不是一個總價，而是一組可追責的成本判斷"
          description="平台先估算真實工程成本，再把平台管理及保障服務費、風險預留和市場參考價拆開，讓屋主知道自己到底在買甚麼。"
        />
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {budgetItems.map((item) => (
            <BudgetIntelligenceCard key={item.label} {...item} />
          ))}
        </div>
      </section>

      <section className="mt-14">
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold text-amber-700">Risk Analysis</p>
            <h2 className="mt-2 text-2xl font-bold tracking-normal">
              顧問先找風險，不是等出事後才補救
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-muted-foreground">
            這份 demo 報告集中在 480 呎兩房翻新最常見的成本、工期和責任風險。
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {risks.map((risk) => (
            <RiskCard key={risk.title} {...risk} />
          ))}
        </div>
      </section>

      <section className="mt-14">
        <SectionHeading
          eyebrow="Consultant Recommendations"
          title="顧問建議：哪些可源頭直供，哪些必須本地把關"
          description="裝修護航是屋主裝修顧問平台。平台先幫屋主判斷源頭材料、合規施工和驗收責任的邊界。"
        />
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {recommendations.map((item) => (
            <ConsultantReportCard key={item.title} {...item} />
          ))}
        </div>
      </section>

      <section className="mt-14">
        <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold text-amber-700">Trust Mechanism</p>
            <h2 className="mt-2 text-2xl font-bold tracking-normal">
              用文件、節點和確認機制建立信任
            </h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              信任不是靠口頭保證，而是把工程清單、合約責任、驗收節點、保養文件和變更確認全部變成可查紀錄。
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {trustMechanisms.map((item) => (
              <ConsultantReportCard key={item.title} {...item} />
            ))}
          </div>
        </div>
      </section>

      <section className="mt-14">
        <Card className="bg-primary p-6 text-primary-foreground sm:p-8">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold text-amber-100">下一步</p>
              <h2 className="mt-2 text-2xl font-bold tracking-normal">
                由顧問分析進入透明報價、工程管治與驗收清單
              </h2>
              <p className="mt-3 text-sm leading-7 text-white/72">
                先看清楚風險，再決定材料與施工責任。這才是屋主應有的裝修起點。
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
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
                <Link href="/demo/inspection-passport">
                  查看驗收清單與家居護照
                  <ClipboardCheck className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </Card>
      </section>
    </PageContainer>
  );
}
