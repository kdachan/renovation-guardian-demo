import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CalendarDays,
  Factory,
  HandCoins,
  Handshake,
  Landmark,
  MapPinned,
  PackageCheck,
  Presentation,
  Scale,
  ShieldCheck,
  Sparkles,
  Store,
  UserCheck,
  Users,
  WalletCards,
  Wrench,
} from "lucide-react";

import { PageContainer } from "@/components/page-container";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const mallAdvantages = [
  {
    title: "有線下信任場景",
    description: "裝修決策金額高，屋主需要可見、可到場、可查證的信任觸點。",
    icon: ShieldCheck,
  },
  {
    title: "有展示空間",
    description: "材料、樣板、顧問服務和家居護照可以從網頁 demo 走到實體體驗。",
    icon: Store,
  },
  {
    title: "有客流和社區影響力",
    description: "商場本身已接觸屋苑、家庭、買樓客、租客和本區生活需求。",
    icon: Users,
  },
  {
    title: "可連接多方需求",
    description: "家居、建材、地產、中介和裝修需求可以在同一個入口被整理成 lead。",
    icon: Handshake,
  },
  {
    title: "源頭材料展示窗口",
    description: "佛山及大灣區工廠需要香港落地場景，商場可成為可信展示前台。",
    icon: Factory,
  },
];

const partnerRoles = [
  "初期資金或資源投入",
  "小型展示點 / 體驗區",
  "商場活動場地",
  "客戶流量與社區曝光",
  "商戶網絡",
  "對外背書",
  "與佛山工廠談判時的香港線下落地能力",
];

const platformProvides = [
  {
    title: "Web Demo 與收客入口",
    description: "用線上體驗承接商場流量，把查詢轉成可跟進的裝修 lead。",
    icon: Presentation,
  },
  {
    title: "裝修顧問報告",
    description: "在簽約前先拆解預算、材料、風險、追加費和驗收重點。",
    icon: UserCheck,
  },
  {
    title: "源頭材料資料庫",
    description: "整理供應商、價格、交期、證書、保養和適用場景。",
    icon: PackageCheck,
  },
  {
    title: "工程管治流程",
    description: "以時間線、付款節點、相片證據和變更確認減少爭議。",
    icon: CalendarDays,
  },
  {
    title: "驗收清單與家居護照",
    description: "把驗收、保養、證書和維修紀錄沉澱成長期家居資料。",
    icon: BadgeCheck,
  },
  {
    title: "會員與推薦增長飛輪",
    description: "AI 設計、高清升級、分享 quota 和推薦回饋帶來新入口。",
    icon: Sparkles,
  },
  {
    title: "後台營運系統",
    description: "管理 lead、報告、材料、施工隊、工程管治和報告分享。",
    icon: Building2,
  },
];

const revenueStreams = [
  {
    title: "Plus 會員年費",
    description: "高清輸出、細節修改、方案保存和初步估價形成會員收入。",
    icon: WalletCards,
  },
  {
    title: "Pro 高次數會員年費",
    description: "高次數 AI 設計、分享 quota 和推薦合作，適合中介和高活躍用戶。",
    icon: Sparkles,
  },
  {
    title: "AI credits 按次購買",
    description: "額外生成、細節修改和高清輸出可按使用量購買 credits。",
    icon: Handshake,
  },
  {
    title: "實地度尺與方案可行性確認",
    description: "會員升級與實地度尺，是 AI 設計由概念走向真實報價和工程轉化的第一個商業入口。",
    icon: Building2,
  },
  {
    title: "平台管理及保障服務費",
    description: "以真實工程成本計算管治、協調、驗收和保障服務費。",
    icon: Scale,
  },
  {
    title: "源頭材料供應鏈服務",
    description: "材料包、定制方案和供應鏈管理可形成可持續服務收入。",
    icon: Factory,
  },
  {
    title: "會員年費",
    description: "AI 設計、高清輸出、家居護照和推薦分享形成會員入口。",
    icon: Sparkles,
  },
  {
    title: "地產中介 / 推薦合作",
    description: "買樓後裝修評估可成為中介和推薦人的增值服務。",
    icon: Handshake,
  },
  {
    title: "驗收與家居護照服務",
    description: "節點驗收、完工文件、保養提醒和維修紀錄可加購。",
    icon: BadgeCheck,
  },
  {
    title: "維修保養長尾收入",
    description: "完工後延伸到維修、保養、設備更換和家居升級。",
    icon: Wrench,
  },
];

const launchTimeline = [
  {
    label: "Day 1-30",
    title: "完成試點準備",
    items: [
      "完成投資 Demo 打磨",
      "建立商場展示方案",
      "整理首批源頭材料 SKU",
      "招募首批施工隊 / 顧問合作方",
    ],
  },
  {
    label: "Day 31-60",
    title: "啟動展示與收客",
    items: [
      "商場小型展示點試運行",
      "收集第一批裝修 lead",
      "產出第一批顧問報告",
      "與佛山工廠洽談直供",
    ],
  },
  {
    label: "Day 61-90",
    title: "驗證成交與擴張",
    items: [
      "完成第一批準成交 / 成交個案",
      "建立透明報價案例",
      "確認源頭材料合作",
      "準備下一輪資金或擴張",
    ],
  },
];

const partnerOptions = [
  {
    title: "資金入局",
    description: "投入種子資金，換取股權或優先合作權。",
    icon: HandCoins,
  },
  {
    title: "場地資源入局",
    description: "提供展示點、活動場地、商場曝光，折算合作資源。",
    icon: Landmark,
  },
  {
    title: "聯合試點",
    description: "不立即入股，先以分潤或項目合作方式測試 90 日。",
    icon: MapPinned,
  },
];

const whyNow = [
  "裝修行業長期黑箱，屋主對透明報價和責任追蹤有明顯需求。",
  "AI 設計降低用戶參與門檻，讓屋主更早開始探索家的可能性。",
  "香港用戶需要更透明、更安心的裝修顧問，而不只是多一間工程公司。",
  "佛山 / 大灣區源頭材料有機會直接進入香港住宅市場。",
  "商場需要新的服務型流量和高客單價場景。",
];

export default function MallPartnerPage() {
  return (
    <PageContainer className="py-12 sm:py-16">
      <section className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="mb-4 text-sm font-semibold text-amber-700">
            Strategic Partner Demo
          </p>
          <h1 className="max-w-4xl text-4xl font-extrabold leading-tight tracking-normal text-foreground sm:text-5xl">
            商場不只是出租空間，而可以成為香港透明裝修入口
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-9 text-muted-foreground">
            透過屋主裝修顧問平台，商場可以由傳統零售場地升級為「家居設計、源頭材料、裝修顧問、驗收保養」的一站式信任入口。
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/demo">
                查看平台 Demo
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/demo/materials">
                查看源頭材料模式
                <Factory className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        <Card className="overflow-hidden bg-white">
          <div className="bg-primary p-7 text-primary-foreground">
            <p className="text-sm font-semibold text-amber-100">
              商場合作定位
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-normal">
              線上收客 + 線下信任 + 源頭材料展示
            </h2>
            <p className="mt-4 text-sm leading-7 text-white/72">
              商場不只是提供舖位，而是提供「屋主願意相信」的實體場景，讓顧問報告、材料展示、體驗區和工程治理流程變得可見。
            </p>
          </div>
          <div className="grid gap-3 p-5 sm:grid-cols-3">
            {[
              ["Launch", "90 日試點"],
              ["入口", "屋主 Lead"],
              ["場景", "展示 / 顧問"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="rounded-xl border border-border bg-muted/45 p-4"
              >
                <p className="text-xs font-semibold text-muted-foreground">
                  {label}
                </p>
                <p className="mt-2 text-xl font-extrabold tracking-normal">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section className="mt-14">
        <SectionHeading
          eyebrow="Why Mall Owner"
          title="為什麼商場老闆適合入局？"
          description="裝修顧問平台需要的不只是流量，也需要一個讓屋主相信、讓材料可展示、讓合作方可落地的線下信任場景。"
        />
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {mallAdvantages.map((item) => (
            <Card key={item.title} className="bg-white p-6">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/8 text-primary">
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold tracking-normal text-foreground">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                {item.description}
              </p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <Card className="bg-primary p-7 text-primary-foreground sm:p-8">
          <p className="text-sm font-semibold text-amber-100">
            Strategic Role
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-normal">
            商場老闆可以提供什麼？
          </h2>
          <p className="mt-4 text-sm leading-7 text-white/72">
            早期合作的核心不是單純租舖，而是把資金、場地、社區曝光和香港落地能力轉化為平台啟動速度。
          </p>
        </Card>
        <div className="grid gap-4 sm:grid-cols-2">
          {partnerRoles.map((role) => (
            <Card key={role} className="flex items-start gap-3 bg-white p-5">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-700">
                <BadgeCheck className="h-4 w-4" />
              </div>
              <p className="text-sm font-semibold leading-7 text-foreground">
                {role}
              </p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <SectionHeading
          eyebrow="Platform Provides"
          title="平台提供什麼？"
          description="平台負責把線上收客、顧問報告、源頭材料、工程管治、驗收護照和後台營運系統整合成可展示、可銷售、可複製的服務。"
        />
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {platformProvides.map((item) => (
            <Card key={item.title} className="bg-white p-6">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/8 text-primary">
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold tracking-normal text-foreground">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                {item.description}
              </p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <Card className="overflow-hidden bg-white">
          <div className="grid gap-0 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="bg-primary p-7 text-primary-foreground sm:p-9">
              <p className="text-sm font-semibold text-amber-100">
                Business Opportunity
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-normal">
                這不是開一間裝修店，而是建立一個裝修信任入口
              </h2>
            </div>
            <div className="p-7 sm:p-9">
              <p className="text-base leading-8 text-muted-foreground">
                傳統裝修店多數分開出售材料、設計或施工服務。屋主仍然要自己理解報價、追問責任、保存文件和判斷驗收。
              </p>
              <p className="mt-5 text-base leading-8 text-muted-foreground">
                這個平台把 digital lead capture、顧問報告、源頭材料、施工隊治理和線下展示連成一套流程。商場可以成為可見的信任點，而不只是店舖位置。
              </p>
            </div>
          </div>
        </Card>
      </section>

      <section className="mt-14">
        <SectionHeading
          eyebrow="Revenue Model"
          title="潛在收入來源"
          description="商場合作不是只靠租金，而是讓高客單價的裝修、材料、顧問、驗收和長尾維修進入同一條商業鏈。"
        />
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {revenueStreams.map((item) => (
            <Card key={item.title} className="bg-white p-6">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/8 text-primary">
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold tracking-normal text-foreground">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                {item.description}
              </p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <SectionHeading
          eyebrow="90-Day Launch Plan"
          title="用 90 日驗證線上收客與線下信任場景"
          description="試點重點不是一開始做大，而是快速證明商場展示點、源頭材料、顧問報告和裝修 lead 可以形成閉環。"
        />
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {launchTimeline.map((stage) => (
            <Card key={stage.label} className="bg-white p-6">
              <div className="mb-5 inline-flex rounded-full bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-800">
                {stage.label}
              </div>
              <h3 className="text-xl font-extrabold tracking-normal text-foreground">
                {stage.title}
              </h3>
              <div className="mt-5 space-y-3">
                {stage.items.map((item) => (
                  <div key={item} className="flex gap-3">
                    <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                    <p className="text-sm leading-6 text-muted-foreground">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <SectionHeading
          eyebrow="Participation Options"
          title="三種入局方式"
          description="合作方式可以按風險承受度調整，由資金入局、場地資源入局，到 90 日聯合試點都可以先驗證。"
        />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {partnerOptions.map((option) => (
            <Card key={option.title} className="bg-white p-6">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/8 text-primary">
                <option.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-extrabold tracking-normal text-foreground">
                {option.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                {option.description}
              </p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <Card className="bg-white p-7 sm:p-9">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="text-sm font-semibold text-amber-700">Why Now</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-normal text-foreground">
                現在是把裝修入口重做一次的時間
              </h2>
              <p className="mt-4 text-base leading-8 text-muted-foreground">
                市場痛點已經存在多年，但 AI 設計、源頭材料、線上 lead capture 和線下信任場景正在同時成熟。
              </p>
            </div>
            <div className="grid gap-3">
              {whyNow.map((item) => (
                <div key={item} className="flex gap-3 rounded-xl bg-muted/45 p-4">
                  <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                  <p className="text-sm font-semibold leading-6 text-foreground">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </section>

      <section className="mt-14">
        <Card className="bg-primary p-6 text-primary-foreground sm:p-8">
          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold text-amber-100">
                Partner Launch
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-normal">
                先用 90 日，驗證一個新的裝修入口
              </h2>
              <p className="mt-3 text-sm leading-7 text-white/72">
                用小型展示點、線上 demo、顧問報告和源頭材料案例，先驗證商場能否成為透明裝修的可信入口。
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <Button asChild size="lg" variant="secondary">
                <Link href="/demo">
                  查看完整 Demo
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/25 bg-white/10 text-white hover:bg-white/15"
              >
                <Link href="/demo/consultant">查看顧問平台身份</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/25 bg-white/10 text-white hover:bg-white/15"
              >
                <Link href="/demo/materials">查看源頭材料</Link>
              </Button>
            </div>
          </div>
        </Card>
      </section>
    </PageContainer>
  );
}
