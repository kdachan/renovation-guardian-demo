import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  FileCheck2,
  Gem,
  HandCoins,
  PackageCheck,
  Palette,
  Ruler,
  ShieldCheck,
} from "lucide-react";

import { ComparisonTable } from "@/components/comparison-table";
import { MaterialCard } from "@/components/material-card";
import { PageContainer } from "@/components/page-container";
import { QuoteBreakdown } from "@/components/quote-breakdown";
import { SectionHeading } from "@/components/section-heading";
import { SummaryMetricCard } from "@/components/summary-metric-card";
import { SupplyChainValueCard } from "@/components/supply-chain-value-card";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const summaryCards = [
  {
    title: "源頭材料",
    value: "佛山 / 大灣區",
    description: "直接連接源頭工廠與認證供應商，減少傳統中間差價。",
  },
  {
    title: "定制能力",
    value: "櫃體、家私、燈光",
    description: "支援香港細單位常見的非標準尺寸與風格套餐。",
  },
  {
    title: "平台收費",
    value: "約 13%",
    description: "以真實工程成本計算平台管理及保障服務費，避免材料黑箱利潤。",
  },
];

const materials = [
  {
    name: "訂製櫃板材方案",
    category: "木作 / 櫃體",
    source: "佛山認證工廠",
    customizable: "是",
    leadTime: "18–25 日",
    warranty: "24 個月",
    platformPrice: "HK$38,000",
    marketEstimate: "HK$52,000–65,000",
    advantage: "約 27%–42%",
    tags: ["源頭直供", "可定制", "有保養"],
  },
  {
    name: "燈具與燈帶方案",
    category: "燈光",
    source: "中山 / 佛山供應商",
    customizable: "部分可定制",
    leadTime: "7–12 日",
    warranty: "12 個月",
    platformPrice: "HK$8,500",
    marketEstimate: "HK$13,000–18,000",
    advantage: "約 35%–53%",
    tags: ["源頭直供", "有保養", "風格套餐"],
  },
  {
    name: "家私套餐",
    category: "家具",
    source: "佛山家具工廠",
    customizable: "是",
    leadTime: "20–30 日",
    warranty: "12–24 個月",
    platformPrice: "HK$42,000",
    marketEstimate: "HK$58,000–75,000",
    advantage: "約 28%–44%",
    tags: ["可定制", "源頭工廠", "整屋配套"],
  },
  {
    name: "SPC 地板方案",
    category: "地板",
    source: "佛山地板供應商",
    customizable: "否",
    leadTime: "10–14 日",
    warranty: "24 個月",
    platformPrice: "HK$21,000",
    marketEstimate: "HK$28,000–38,000",
    advantage: "約 25%–45%",
    tags: ["防水", "有證書", "有保養"],
  },
];

const comparisonRows = [
  {
    item: "材料來源",
    retail: "用戶自行判斷",
    contractor: "多數不清楚",
    platform: "源頭工廠 / 認證供應商",
  },
  {
    item: "價格透明度",
    retail: "中",
    contractor: "低",
    platform: "高",
  },
  {
    item: "運輸與收貨",
    retail: "用戶自行處理",
    contractor: "包在總價內",
    platform: "清楚列明",
  },
  {
    item: "尺寸定制",
    retail: "不一定",
    contractor: "由公司安排",
    platform: "可直接對接工廠",
  },
  {
    item: "保養證書",
    retail: "用戶自行保存",
    contractor: "不一定完整",
    platform: "存入家居護照",
  },
  {
    item: "責任追蹤",
    retail: "困難",
    contractor: "視公司而定",
    platform: "平台記錄供應商責任",
  },
  {
    item: "風格更新",
    retail: "高但混亂",
    contractor: "通常較保守",
    platform: "精選新款材料包",
  },
];

const quoteRows = [
  {
    category: "源頭材料及運輸",
    amount: "HK$120,000",
    note: "包括櫃體、地板、燈具、家私、五金及運輸",
  },
  {
    category: "施工人工及工程",
    amount: "HK$170,000",
    note: "包括拆除、水電、泥水、油漆、安裝",
  },
  {
    category: "其他工程成本",
    amount: "HK$50,000",
    note: "包括保護、清運、雜項、現場配合",
  },
  {
    category: "真實工程成本",
    amount: "HK$340,000",
    note: "材料、施工及必要工程支出",
    highlight: true,
  },
  {
    category: "平台管理及保障服務費 13%",
    amount: "HK$44,200",
    note: "包括顧問分析、工程拆解、工程管治、驗收清單、家居護照",
  },
  {
    category: "用戶總價",
    amount: "HK$384,200",
    note: "透明成本 + 平台管理及保障服務費",
    highlight: true,
  },
];

const supplyChainValues = [
  {
    title: "價格",
    text: "減少中間層，讓材料價格更接近源頭供應價。",
    icon: HandCoins,
  },
  {
    title: "款式",
    text: "佛山及大灣區工廠更新快，可提供香港傳統裝修較少見的新款材料和家具。",
    icon: Palette,
  },
  {
    title: "定制",
    text: "可按香港細單位尺寸做櫃體、家私和收納方案。",
    icon: Ruler,
  },
  {
    title: "責任",
    text: "材料資料、證書、保養、交期都會存入平台，出事可追蹤。",
    icon: ShieldCheck,
  },
];

export default function MaterialsPage() {
  return (
    <PageContainer className="py-12 sm:py-16">
      <SectionHeading
        eyebrow="Materials & Transparent Quote"
        title="源頭材料與透明報價"
        description="平台連接佛山及大灣區源頭工廠，優先選擇可定制、可追蹤、有保養、有證書的材料，並把工程成本與平台管理及保障服務費清楚分開。"
      />
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Button asChild size="lg">
          <Link href="/start">
            開始裝修評估
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href="/demo/timeline">
            <CalendarDays className="h-4 w-4" />
            查看工程管治
          </Link>
        </Button>
      </div>

      <section className="mt-10 grid gap-5 md:grid-cols-3">
        {summaryCards.map((card) => (
          <SummaryMetricCard key={card.title} {...card} />
        ))}
      </section>

      <section className="mt-14">
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold text-amber-700">源頭材料方案</p>
            <h2 className="mt-2 text-2xl font-bold tracking-normal">
              由供應鏈開始，降低看不見的風險成本
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-muted-foreground">
            以下為 480 呎兩房全屋翻新示範材料包，價格為 mock estimate，用於展示透明報價邏輯。
          </p>
        </div>
        <div className="grid gap-5 lg:grid-cols-2">
          {materials.map((material) => (
            <MaterialCard key={material.name} {...material} />
          ))}
        </div>
      </section>

      <section className="mt-14">
        <SectionHeading
          eyebrow="Total Landed Cost"
          title="同一件材料，不只看標價，要看總落地成本"
          description="淘寶或零售價未必包括運輸、損耗、安裝配合、保養和責任。平台比較的是可落地、可追責、可保養的總成本。"
        />
        <div className="mt-8">
          <ComparisonTable rows={comparisonRows} />
        </div>
        <Card className="mt-5 border-amber-200 bg-amber-50/80 p-5 text-center">
          <div className="mx-auto flex max-w-3xl items-center justify-center gap-3 text-amber-950">
            <PackageCheck className="h-5 w-5 shrink-0" />
            <p className="text-sm font-bold leading-7 sm:text-base">
              平台不是單純追求最低標價，而是追求最低可落地風險成本。
            </p>
          </div>
        </Card>
      </section>

      <section className="mt-14">
        <div className="mb-6">
          <p className="text-sm font-semibold text-amber-700">透明報價拆解</p>
          <h2 className="mt-2 text-2xl font-bold tracking-normal">
            示範個案透明報價
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
            以 480 呎兩房全屋翻新、現代奶油風為例，平台把傳統一口價拆成真實工程成本與平台管理及保障服務費。
          </p>
        </div>
        <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr] lg:items-start">
          <QuoteBreakdown rows={quoteRows} />
          <Card className="bg-primary p-6 text-primary-foreground sm:p-7">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/12">
              <Gem className="h-6 w-6 text-amber-100" />
            </div>
            <p className="text-sm font-semibold text-amber-100">傳統市場參考</p>
            <h3 className="mt-3 text-2xl font-bold tracking-normal">
              一口價難以判斷真正責任
            </h3>
            <p className="mt-4 text-sm leading-7 text-white/75">
              傳統同類工程可能只給出 HK$400,000 左右的一口價，屋主很難知道材料、人工、利潤和風險預留分別是多少。
            </p>
            <div className="mt-6 rounded-xl border border-amber-100/25 bg-white/10 p-4">
              <p className="text-sm font-bold leading-7 text-amber-100">
                裝修護航不是承諾全市場最低價，而是承諾每一項成本有來源、有責任、有紀錄。
              </p>
            </div>
          </Card>
        </div>
      </section>

      <section className="mt-14">
        <SectionHeading
          eyebrow="Supply Chain Moat"
          title="為什麼源頭供應鏈是護城河？"
          description="供應鏈不只是採購便宜材料，而是把價格、款式、定制能力和責任紀錄變成可複製的服務能力。"
        />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {supplyChainValues.map((value) => (
            <SupplyChainValueCard key={value.title} {...value} />
          ))}
        </div>
      </section>

      <section className="mt-14">
        <Card className="bg-white p-6 sm:p-7">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold text-amber-700">下一步</p>
              <h2 className="mt-2 text-2xl font-bold tracking-normal">
                把材料交付接入工程管治時間線與驗收責任
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                報價透明後，下一步是把收貨、安裝、驗收和保養全部連到同一條可追蹤流程。
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <Button asChild size="lg">
                <Link href="/start">
                  開始裝修評估
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/demo/timeline">
                  <CalendarDays className="h-4 w-4" />
                查看工程管治
                </Link>
              </Button>
              <Button asChild variant="ghost" size="lg">
                <Link href="/demo/report">
                  <ArrowLeft className="h-4 w-4" />
                  返回 AI 顧問報告
                </Link>
              </Button>
            </div>
          </div>
        </Card>
      </section>

      <div className="mt-8 flex justify-center">
        <Button asChild variant="outline">
          <Link href="/demo/inspection-passport">
            <FileCheck2 className="h-4 w-4" />
            繼續查看驗收清單與家居護照
          </Link>
        </Button>
      </div>
    </PageContainer>
  );
}
