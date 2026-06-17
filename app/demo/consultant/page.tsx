import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  ClipboardCheck,
  FileCheck2,
  FileText,
  HandCoins,
  HardHat,
  Home,
  PackageCheck,
  PenLine,
  Scale,
  ShieldCheck,
  Sparkles,
  Timer,
  UserCheck,
  WalletCards,
  Wrench,
} from "lucide-react";

import { AdvisorRoleCard } from "@/components/advisor-role-card";
import { ComparisonMatrix } from "@/components/comparison-matrix";
import { ConsultantReportCard } from "@/components/consultant-report-card";
import { PageContainer } from "@/components/page-container";
import { ResponsibilityCard } from "@/components/responsibility-card";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const comparisonRows = [
  {
    label: "收費方式",
    traditional: "多以一口價呈現，材料、人工、利潤和風險預留混在一起。",
    matching: "多數向裝修公司收取 lead fee 或廣告費，屋主未必看見真實成本。",
    advisor: "把真實工程成本、平台顧問及保障服務費、風險預留拆開。",
  },
  {
    label: "材料透明度",
    traditional: "材料來源、等級、成本通常不完整公開。",
    matching: "主要負責介紹公司，材料透明度視承接方而定。",
    advisor: "追蹤材料來源、證書、保養、交期和源頭價格邏輯。",
  },
  {
    label: "施工責任",
    traditional: "責任常由公司內部處理，屋主難以追蹤細項。",
    matching: "配對後責任多回到屋主與施工方之間。",
    advisor: "用工程清單、節點、紀錄和變更確認建立責任邊界。",
  },
  {
    label: "驗收標準",
    traditional: "多依賴師傅經驗或屋主自行判斷。",
    matching: "通常不是核心服務，標準不一定一致。",
    advisor: "以標準驗收清單、相片紀錄和缺陷跟進協助屋主把關。",
  },
  {
    label: "保養文件",
    traditional: "文件分散在報價單、單據、聊天紀錄或師傅口頭承諾。",
    matching: "平台通常不負責後續保養資料管理。",
    advisor: "把證書、保養、維修紀錄存入家居護照。",
  },
  {
    label: "用戶掌控感",
    traditional: "屋主常被動等待回覆，到出事才知道問題。",
    matching: "前期選擇較多，但施工後仍缺少治理工具。",
    advisor: "屋主可在預算、材料、工期、驗收和變更上持續掌握狀態。",
  },
  {
    label: "平台角色",
    traditional: "工程承接方。",
    matching: "流量及配對中介。",
    advisor: "屋主側顧問與項目治理平台。",
  },
];

const advisorRoles = [
  {
    title: "預算顧問",
    text: "先拆解真實工程成本、風險預留和顧問服務費，避免只看總價。",
    icon: WalletCards,
  },
  {
    title: "材料顧問",
    text: "判斷哪些材料適合源頭直供，並記錄來源、交期、證書和保養。",
    icon: PackageCheck,
  },
  {
    title: "合約顧問",
    text: "把工序、供應商、施工團隊、平台和屋主責任寫進可追蹤流程。",
    icon: FileText,
  },
  {
    title: "工程進度顧問",
    text: "把收貨、施工、驗收、延期和變更串成一條工程管治時間線。",
    icon: Timer,
  },
  {
    title: "驗收顧問",
    text: "用標準清單協助屋主檢查防水、去水、電位、櫃體和收口。",
    icon: ClipboardCheck,
  },
  {
    title: "保養維修顧問",
    text: "完工後保存保養、證書、維修和責任紀錄，延伸為長期家居管理。",
    icon: Wrench,
  },
];

const responsibilities = [
  {
    title: "材料供應商",
    description: "負責材料質量、交期、證書、保養，並提供可追蹤的供應紀錄。",
    icon: PackageCheck,
  },
  {
    title: "施工團隊",
    description: "負責施工質量、工期、返工、驗收配合，按工程清單交付。",
    icon: HardHat,
  },
  {
    title: "平台",
    description: "負責標準、合約、流程、紀錄、驗收工具、爭議協調。",
    icon: ShieldCheck,
  },
  {
    title: "屋主",
    description: "負責確認需求、預算和變更，並在關鍵節點作出明確決策。",
    icon: UserCheck,
  },
];

const industryCards = [
  {
    title: "從黑箱報價到透明成本",
    description: "把材料、人工、平台服務費和風險預留拆開，讓屋主知道每一蚊的去向。",
    icon: HandCoins,
  },
  {
    title: "從口頭承諾到合約責任",
    description: "把承諾落到工程清單、供應商責任、施工責任和變更確認。",
    icon: PenLine,
  },
  {
    title: "從小白驗收到標準清單",
    description: "屋主不需要先變成裝修專家，也能用清單理解關鍵驗收標準。",
    icon: BadgeCheck,
  },
  {
    title: "從材料失憶到家居護照",
    description: "材料資料、證書、保養和維修紀錄不再散落在聊天紀錄裡。",
    icon: FileCheck2,
  },
  {
    title: "從一次性裝修到長期家居管理",
    description: "裝修完成不是終點，平台可延伸到維修、保養和下一次升級。",
    icon: Home,
  },
];

const businessValues = [
  {
    title: "Plus 會員年費",
    description: "高清、細節修改、方案保存和初步估價能力形成會員入口。",
    icon: FileText,
  },
  {
    title: "Pro 高次數會員年費",
    description: "高次數 AI 設計、分享 quota 和推薦合作形成更高價值會員層。",
    icon: Sparkles,
  },
  {
    title: "AI credits 按次購買",
    description: "額外生成、細節修改和高清輸出可用 credits 補充。",
    icon: FileCheck2,
  },
  {
    title: "實地度尺與方案可行性確認",
    description: "會員升級與實地度尺，是 AI 設計由概念走向真實報價和工程轉化的第一個商業入口。",
    icon: BadgeCheck,
  },
  {
    title: "平台管理及保障服務費",
    description: "按真實工程成本收取顧問、流程治理、驗收和文件管理服務費。",
    icon: Scale,
  },
  {
    title: "驗收服務",
    description: "以節點驗收、缺陷跟進和完工確認形成可加購服務。",
    icon: ClipboardCheck,
  },
  {
    title: "材料供應鏈服務",
    description: "透過源頭材料方案、定制材料包和供應鏈管理創造服務價值。",
    icon: PackageCheck,
  },
  {
    title: "家居護照與維修長尾收入",
    description: "完工後延伸至保養提醒、維修協調、設備更換和長期家居管理。",
    icon: Sparkles,
  },
];

export default function ConsultantPage() {
  return (
    <PageContainer className="py-12 sm:py-16">
      <section className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="mb-4 text-sm font-semibold text-amber-700">
            屋主側治理平台
          </p>
          <h1 className="max-w-4xl text-4xl font-extrabold leading-tight tracking-normal text-foreground sm:text-5xl">
            我們不是裝修公司，而是站在屋主這邊的裝修顧問
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-9 text-muted-foreground">
            從預算、材料、合約、施工、驗收到保養，平台把原本黑箱的裝修流程變成可查、可控、可追責的系統。
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/start">
                開始裝修評估
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/demo/report">
                查看顧問分析報告
                <FileText className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        <Card className="overflow-hidden bg-white">
          <div className="bg-primary p-7 text-primary-foreground">
            <p className="text-sm font-semibold text-amber-100">定位核心</p>
            <h2 className="mt-3 text-3xl font-bold tracking-normal">
              顧問 + 標準 + 紀錄 + 協調
            </h2>
            <p className="mt-4 text-sm leading-7 text-white/72">
              平台不靠模糊一口價建立信任，而是用資料、流程和責任邊界協助屋主做決策。
            </p>
          </div>
          <div className="grid gap-3 p-5">
            {["不是傳統裝修公司", "不是單純配對平台", "不是普通材料平台"].map(
              (item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-border bg-muted/45 p-4 text-sm font-bold"
                >
                  <ShieldCheck className="h-5 w-5 text-amber-700" />
                  {item}
                </div>
              ),
            )}
          </div>
        </Card>
      </section>

      <section className="mt-14">
        <SectionHeading
          eyebrow="Three-way Comparison"
          title="我們解決的不是找師傅，而是裝修治理問題"
          description="裝修最大痛點不是選擇太少，而是資訊、責任和驗收標準長期不透明。"
        />
        <div className="mt-8">
          <ComparisonMatrix rows={comparisonRows} />
        </div>
      </section>

      <section className="mt-14">
        <SectionHeading
          eyebrow="Advisor Role"
          title="平台在每個關鍵節點站在屋主這邊"
          description="屋主不需要自己成為工程專家，但需要一套顧問系統幫他提出正確問題、保留紀錄、守住責任。"
        />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {advisorRoles.map((role) => (
            <AdvisorRoleCard key={role.title} {...role} />
          ))}
        </div>
      </section>

      <section className="mt-14">
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold text-amber-700">
              Responsibility Boundary
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-normal">
              把每一方責任分清楚，才有真正可追責
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-muted-foreground">
            平台不是把責任攬到自己身上，而是建立標準、流程和紀錄，讓材料、施工、平台和屋主各有清晰邊界。
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {responsibilities.map((item) => (
            <ResponsibilityCard key={item.title} {...item} />
          ))}
        </div>
      </section>

      <section className="mt-14">
        <SectionHeading
          eyebrow="Industry Rewrite"
          title="為什麼這個模式有機會重寫裝修體驗？"
          description="真正的改變不是把裝修搬到網上，而是把原本靠經驗和信任運作的流程變成可標準化、可追蹤、可複製的系統。"
        />
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {industryCards.map((card) => (
            <ConsultantReportCard key={card.title} {...card} />
          ))}
        </div>
      </section>

      <section className="mt-14">
        <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold text-amber-700">Business Value</p>
            <h2 className="mt-2 text-2xl font-bold tracking-normal">
              商業模式來自顧問、保障、供應鏈和長期家居管理
            </h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              這不是靠一次裝修賺盡差價，而是把顧問能力、流程標準和家居資料沉澱成可持續服務。
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {businessValues.map((item) => (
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
                看看顧問系統如何落到報告、材料和驗收流程
              </h2>
              <p className="mt-3 text-sm leading-7 text-white/72">
                定位講清楚後，demo 的下一層是讓投資者看到它如何變成可用產品。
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
                  查看驗收與家居護照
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
