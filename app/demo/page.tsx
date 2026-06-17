import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  ClipboardCheck,
  FileCheck2,
  FileText,
  HandCoins,
  Home,
  PackageCheck,
  PenLine,
  Scale,
  ShieldCheck,
  Store,
  Timer,
  TriangleAlert,
  UserCheck,
  WalletCards,
  Wrench,
} from "lucide-react";

import { BusinessModelCard } from "@/components/business-model-card";
import { JourneyStepCard } from "@/components/journey-step-card";
import { MoatCard } from "@/components/moat-card";
import { PageContainer } from "@/components/page-container";
import { ProblemCard } from "@/components/problem-card";
import { SectionHeading } from "@/components/section-heading";
import { SolutionSystemCard } from "@/components/solution-system-card";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const problems = [
  {
    title: "報價黑箱",
    description: "材料、人工、利潤和風險預留混在一個總價內，屋主難以判斷是否合理。",
    icon: WalletCards,
  },
  {
    title: "材料不透明",
    description: "來源、等級、保養和證書不清晰，出問題後很難追責。",
    icon: PackageCheck,
  },
  {
    title: "中途追加費",
    description: "水電、防水、牆身基底等問題常在開工後才被提出，缺少確認機制。",
    icon: TriangleAlert,
  },
  {
    title: "工程進度失控",
    description: "進度靠 WhatsApp 追問，材料、工序和付款節點沒有清晰連動。",
    icon: Timer,
  },
  {
    title: "驗收靠感覺",
    description: "普通屋主不知道如何檢查防水、去水、電位、櫃體和收口。",
    icon: ClipboardCheck,
  },
  {
    title: "保養資料遺失",
    description: "證書、單據、保養期和維修紀錄散落在聊天紀錄與紙本文件中。",
    icon: FileCheck2,
  },
];

const systems = [
  {
    title: "顧問分析報告",
    description: "先拆解預算、風險、材料策略和施工責任，讓屋主在付款前看清楚。",
    href: "/demo/report",
    icon: FileText,
  },
  {
    title: "源頭材料與透明報價",
    description: "把材料來源、價格、交期、保養和平台服務費拆開，降低黑箱成本。",
    href: "/demo/materials",
    icon: PackageCheck,
  },
  {
    title: "智能工程管治時間線",
    description: "把進度、相片、責任人、付款節點和變更確認放進同一條線。",
    href: "/demo/timeline",
    icon: Timer,
  },
  {
    title: "驗收清單與家居護照",
    description: "用標準清單把缺陷、保養、證書和維修紀錄沉澱為長期資產。",
    href: "/demo/inspection-passport",
    icon: BadgeCheck,
  },
  {
    title: "屋主顧問平台身份",
    description: "清楚說明平台不是工程承接方，而是站在屋主一邊的治理系統。",
    href: "/demo/consultant",
    icon: ShieldCheck,
  },
];

const journey = [
  {
    title: "上傳平面圖與需求",
    description: "屋主提供面積、預算、風格、家庭成員、現場相片和擔心事項。",
  },
  {
    title: "獲得顧問分析報告",
    description: "平台先輸出成本範圍、風險點、材料策略和驗收重點。",
  },
  {
    title: "選擇源頭材料與預算方案",
    description: "比較源頭材料、傳統估算和總落地風險成本。",
  },
  {
    title: "確認工程合約與施工隊",
    description: "把工序、責任、付款節點和變更確認寫入治理流程。",
  },
  {
    title: "透過時間線追蹤進度",
    description: "每個階段都有相片紀錄、責任人、狀態和付款 gate。",
  },
  {
    title: "按清單驗收",
    description: "防水、去水、電位、收口、櫃體和地板以標準清單檢查。",
  },
  {
    title: "保存保養與維修紀錄",
    description: "完工後建立家居護照，延伸到保養提醒與維修長尾服務。",
  },
];

const businessModels = [
  {
    title: "Plus 會員年費",
    description: "提供高清、細節修改、方案保存和初步估價能力。",
    icon: WalletCards,
  },
  {
    title: "Pro 高次數會員年費",
    description: "高次數 AI 設計、分享 quota 和推薦合作可形成增長飛輪。",
    icon: UserCheck,
  },
  {
    title: "AI credits 按次購買",
    description: "額外生成、細節修改和高清輸出可按使用量補充 credits。",
    icon: PenLine,
  },
  {
    title: "實地度尺與方案可行性確認",
    description: "會員升級與實地度尺，是 AI 設計由概念走向真實報價和工程轉化的第一個商業入口。",
    icon: FileText,
  },
  {
    title: "平台管理及保障服務費",
    description: "以真實工程成本計算服務費，覆蓋流程治理、節點紀錄和協調。",
    icon: Scale,
  },
  {
    title: "驗收服務",
    description: "節點驗收、缺陷跟進、完工確認和標準報告可形成加購服務。",
    icon: ClipboardCheck,
  },
  {
    title: "材料供應鏈服務",
    description: "源頭材料、定制包和供應鏈管理帶來透明但可持續的服務價值。",
    icon: PackageCheck,
  },
  {
    title: "家居護照與維修長尾收入",
    description: "完工後延伸到保養提醒、維修協調、設備更換和長期家居管理。",
    icon: Home,
  },
];

const moats = [
  {
    title: "源頭材料供應鏈",
    description: "佛山及大灣區材料、家具、燈具和定制櫃供應能力可形成價格與款式優勢。",
    icon: PackageCheck,
  },
  {
    title: "標準化合約與驗收",
    description: "把工序、責任、付款、驗收和變更確認標準化，降低服務交付波動。",
    icon: FileCheck2,
  },
  {
    title: "施工隊信用數據",
    description: "透過工期、返工、驗收、投訴和缺陷期表現沉澱施工團隊信用。",
    icon: Wrench,
  },
  {
    title: "材料證書與保養資料庫",
    description: "材料來源、證書、保養、維修紀錄會成為長期家居資料資產。",
    icon: BadgeCheck,
  },
  {
    title: "屋主側顧問品牌信任",
    description: "品牌定位不是替工程承接方賣單，而是代表屋主提出標準與追責。",
    icon: UserCheck,
  },
];

export default function DemoPage() {
  return (
    <PageContainer className="py-12 sm:py-16">
      <section className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="mb-4 text-sm font-semibold text-amber-700">
            Investor Demo Home
          </p>
          <h1 className="max-w-4xl text-4xl font-extrabold leading-tight tracking-normal text-foreground sm:text-5xl">
            裝修不應該是一場賭博
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-9 text-muted-foreground">
            一個屋主裝修顧問平台，從源頭材料、透明報價、工程合約、工程管治、驗收清單到家居護照，重新定義住宅裝修的信任標準。
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/start">
                開始裝修評估
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/demo/consultant">
                查看顧問平台模式
                <ShieldCheck className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        <Card className="overflow-hidden bg-white">
          <div className="bg-primary p-7 text-primary-foreground">
            <p className="text-sm font-semibold text-amber-100">商業故事</p>
            <h2 className="mt-3 text-3xl font-bold tracking-normal">
              屋主側裝修治理平台
            </h2>
            <p className="mt-4 text-sm leading-7 text-white/72">
              不做承接工程的一方，也不做單純配對平台，而是把顧問、供應鏈、合約、工程管治和驗收變成一套可複製系統。
            </p>
          </div>
          <div className="grid gap-3 p-5 sm:grid-cols-3">
            {[
              ["示範單位", "480 呎"],
              ["預算案例", "HK$380k"],
              ["目標入伙", "60 日"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl border border-border bg-muted/45 p-4">
                <p className="text-xs font-semibold text-muted-foreground">{label}</p>
                <p className="mt-2 text-2xl font-extrabold">{value}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section className="mt-14">
        <SectionHeading
          eyebrow="Market Problem"
          title="住宅裝修不是沒有需求，而是缺少可信任的治理系統"
          description="屋主通常不是輸在審美，而是輸在資訊不對稱、責任不清和缺少驗收標準。"
        />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((problem) => (
            <ProblemCard key={problem.title} {...problem} />
          ))}
        </div>
      </section>

      <section className="mt-14">
        <SectionHeading
          eyebrow="Solution System"
          title="五個連接系統，重新定義裝修信任標準"
          description="這不是單一工具，而是一條由顧問分析到長期家居管理的完整屋主側流程。"
        />
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {systems.map((system) => (
            <SolutionSystemCard key={system.title} {...system} />
          ))}
        </div>
      </section>

      <section className="mt-14">
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold text-amber-700">User Journey</p>
            <h2 className="mt-2 text-2xl font-bold tracking-normal">
              從小白屋主到可控項目，一條線走完整個裝修流程
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-muted-foreground">
            Demo 用 480 呎兩房翻新展示平台如何逐步把需求、預算、材料、施工和保養串起來。
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-7">
          {journey.map((step, index) => (
            <JourneyStepCard
              key={step.title}
              step={String(index + 1).padStart(2, "0")}
              {...step}
            />
          ))}
        </div>
      </section>

      <section className="mt-14">
        <SectionHeading
          eyebrow="Business Model"
      title="收入不是靠黑箱差價，而是來自會員、實地確認、工程保障、供應鏈和長期管理"
      description="平台把 AI 設計興趣轉成會員升級、現場確認、工程治理和家居長期關係。"
        />
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {businessModels.map((model) => (
            <BusinessModelCard key={model.title} {...model} />
          ))}
        </div>
      </section>

      <section className="mt-14">
        <SectionHeading
          eyebrow="Moat"
          title="護城河來自供應鏈、標準、數據和屋主側品牌信任"
          description="越多項目被治理，平台越能沉澱材料資料、施工表現、驗收標準和保養紀錄。"
        />
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {moats.map((moat) => (
            <MoatCard key={moat.title} {...moat} />
          ))}
        </div>
      </section>

      <section className="mt-14">
        <Card className="overflow-hidden bg-white">
          <div className="grid gap-0 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="bg-primary p-7 text-primary-foreground sm:p-9">
              <p className="text-sm font-semibold text-amber-100">
                Market Rewrite
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-normal">
                從黑箱工程，變成屋主可控流程
              </h2>
            </div>
            <div className="p-7 sm:p-9">
              <p className="text-base leading-8 text-muted-foreground">
                傳統住宅裝修依賴模糊報價、口頭承諾和分散責任。裝修護航把流程轉化為透明、可追蹤、有文件支持、由屋主掌握的項目。
              </p>
              <p className="mt-5 text-base font-semibold leading-8 text-foreground">
                當成本、材料、合約、付款、驗收和保養都有紀錄，裝修就不再是一場賭博，而是一個可治理的家居項目。
              </p>
            </div>
          </div>
        </Card>
      </section>

      <section className="mt-14">
        <Card className="bg-primary p-6 text-primary-foreground sm:p-8">
          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold text-amber-100">開始 Demo</p>
              <h2 className="mt-2 text-2xl font-bold tracking-normal">
                由定位、供應鏈到工程治理，逐步看完整平台故事
              </h2>
              <p className="mt-3 text-sm leading-7 text-white/72">
                這個 demo 首頁是投資者和合作方理解產品邏輯的入口。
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
                <Link href="/demo/materials">查看源頭材料與透明報價</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/25 bg-white/10 text-white hover:bg-white/15"
              >
                <Link href="/demo/timeline">查看工程管治</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/25 bg-white/10 text-white hover:bg-white/15"
              >
                <Link href="/demo/mall-partner">
                  商場合作方案
                  <Store className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </Card>
      </section>
    </PageContainer>
  );
}
