import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  Camera,
  ClipboardCheck,
  Clock3,
  FileCheck2,
  FileText,
  Hammer,
  Image,
  PackageCheck,
  PenLine,
  ReceiptText,
  ShieldCheck,
  TimerReset,
  UserCheck,
  WalletCards,
  Wrench,
} from "lucide-react";

import { AccountabilityCard } from "@/components/accountability-card";
import { ChangeOrderCard } from "@/components/change-order-card";
import { ConstructionStageCard } from "@/components/construction-stage-card";
import { ConsultantReportCard } from "@/components/consultant-report-card";
import { PageContainer } from "@/components/page-container";
import { PaymentCheckpointCard } from "@/components/payment-checkpoint-card";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const stages = [
  {
    stage: "度尺與需求確認",
    status: "completed" as const,
    plannedDate: "Day 1–3",
    responsibleParty: "平台顧問 + 屋主",
    evidenceCount: 8,
    paymentGateStatus: "需求確認後可進入訂金節點",
  },
  {
    stage: "材料下單與交期確認",
    status: "completed" as const,
    plannedDate: "Day 4–7",
    responsibleParty: "材料供應商",
    evidenceCount: 12,
    paymentGateStatus: "材料清單確認後釋放材料確認款",
  },
  {
    stage: "拆除工程",
    status: "completed" as const,
    plannedDate: "Day 8–12",
    responsibleParty: "施工團隊",
    evidenceCount: 16,
    paymentGateStatus: "拆除相片及清運紀錄已歸檔",
  },
  {
    stage: "水電工程",
    status: "in progress" as const,
    plannedDate: "Day 13–22",
    responsibleParty: "本地合規水電團隊",
    evidenceCount: 21,
    paymentGateStatus: "待水電點位驗收後釋放水電完成款",
  },
  {
    stage: "泥水與防水",
    status: "pending" as const,
    plannedDate: "Day 23–32",
    responsibleParty: "泥水師傅 + 平台驗收",
    evidenceCount: 0,
    paymentGateStatus: "防水測試通過後才進入下一節點",
  },
  {
    stage: "木工與定制櫃",
    status: "pending" as const,
    plannedDate: "Day 30–45",
    responsibleParty: "佛山工廠 + 安裝團隊",
    evidenceCount: 0,
    paymentGateStatus: "覆尺確認及到貨相片後分段支付",
  },
  {
    stage: "油漆與收口",
    status: "pending" as const,
    plannedDate: "Day 43–52",
    responsibleParty: "油漆師傅",
    evidenceCount: 0,
    paymentGateStatus: "牆身及收口檢查後進入安裝",
  },
  {
    stage: "安裝與清潔",
    status: "pending" as const,
    plannedDate: "Day 50–56",
    responsibleParty: "安裝團隊",
    evidenceCount: 0,
    paymentGateStatus: "安裝相片及缺陷清單完成後待驗收",
  },
  {
    stage: "分區驗收",
    status: "pending" as const,
    plannedDate: "Day 57–59",
    responsibleParty: "平台顧問 + 屋主",
    evidenceCount: 0,
    paymentGateStatus: "分區驗收通過後安排完工款",
  },
  {
    stage: "完工交付與保養啟動",
    status: "pending" as const,
    plannedDate: "Day 60",
    responsibleParty: "平台 + 施工 + 供應商",
    evidenceCount: 0,
    paymentGateStatus: "保留金於缺陷期後釋放",
  },
];

const paymentCheckpoints = [
  {
    title: "訂金",
    amount: "10%",
    trigger: "需求、初步範圍及工程清單確認後支付，用於鎖定顧問流程與開工安排。",
    status: "已完成",
    icon: WalletCards,
  },
  {
    title: "材料確認款",
    amount: "20%",
    trigger: "材料清單、來源、交期、保養和證書要求確認後才進入支付。",
    status: "已完成",
    icon: PackageCheck,
  },
  {
    title: "水電完成款",
    amount: "20%",
    trigger: "水電點位、喉管走線、相片紀錄和階段驗收通過後支付。",
    status: "待驗收",
    icon: Wrench,
  },
  {
    title: "木工完成款",
    amount: "20%",
    trigger: "定制櫃到貨、安裝、尺寸檢查和缺陷清單確認後支付。",
    status: "未開始",
    icon: Hammer,
  },
  {
    title: "完工驗收款",
    amount: "25%",
    trigger: "分區驗收、清潔、安裝缺陷處理和交付文件完成後支付。",
    status: "未開始",
    icon: ClipboardCheck,
  },
  {
    title: "保留金 / 缺陷期後釋放",
    amount: "5%",
    trigger: "缺陷期完成、保養文件歸檔、未處理問題關閉後釋放。",
    status: "保留",
    icon: ShieldCheck,
  },
];

const changeOrderSteps = [
  {
    step: "01",
    title: "現場發現舊喉老化",
    description: "施工團隊在拆除後發現舊喉狀態不適合沿用，可能影響日後漏水風險。",
    icon: Wrench,
  },
  {
    step: "02",
    title: "平台上傳照片",
    description: "現場相片、位置、日期和責任人即時記錄到工程管治時間線。",
    icon: Camera,
  },
  {
    step: "03",
    title: "施工隊提交原因與費用",
    description: "追加原因、建議做法、預估費用和工期影響需要清楚列明。",
    icon: ReceiptText,
  },
  {
    step: "04",
    title: "屋主在 App 內確認",
    description: "屋主確認後才會生成變更紀錄，未確認不得施工及收費。",
    icon: UserCheck,
  },
];

const accountabilityItems = [
  {
    title: "現場相片",
    description: "每天或每個節點保存現場照片，避免只靠 WhatsApp 碎片訊息。",
    icon: Image,
  },
  {
    title: "材料到貨記錄",
    description: "記錄到貨日期、數量、包裝、缺件和供應商責任。",
    icon: PackageCheck,
  },
  {
    title: "工程階段紀錄",
    description: "拆除、水電、防水、木工、油漆、安裝都有清晰節點。",
    icon: FileText,
  },
  {
    title: "責任人",
    description: "每個項目標示施工方、供應商、平台顧問或屋主確認責任。",
    icon: UserCheck,
  },
  {
    title: "驗收結果",
    description: "通過、待修、重驗和缺陷項目全部留痕。",
    icon: BadgeCheck,
  },
  {
    title: "返工期限",
    description: "缺陷項目需要指定處理期限，讓追責不再只是催促。",
    icon: TimerReset,
  },
];

const whyCards = [
  {
    title: "減少中途追加爭議",
    description: "追加項必須有相片、原因、費用和屋主確認，不能事後才說已經做了。",
    icon: PenLine,
  },
  {
    title: "減少口頭承諾失效",
    description: "每個承諾都落在時間線、合約責任、驗收節點或保養文件。",
    icon: FileCheck2,
  },
  {
    title: "減少工期失控",
    description: "材料交期、施工工序和驗收結果互相連動，延期原因更清楚。",
    icon: Clock3,
  },
  {
    title: "小白也知道工程做到哪一步",
    description: "屋主不用懂術語，也能看見目前狀態、下一步和付款條件。",
    icon: UserCheck,
  },
  {
    title: "平台真正代表屋主追責",
    description: "有紀錄、有節點、有責任人，平台才有依據協調施工和供應商。",
    icon: ShieldCheck,
  },
];

export default function TimelinePage() {
  return (
    <PageContainer className="py-12 sm:py-16">
      <section className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="mb-4 text-sm font-semibold text-amber-700">
            Construction Governance Timeline
          </p>
          <h1 className="max-w-4xl text-4xl font-extrabold leading-tight tracking-normal text-foreground sm:text-5xl">
            智能工程管治時間線
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-9 text-muted-foreground">
            從開工到驗收，每一步都有責任人、相片紀錄、付款節點和變更確認。裝修不再靠口頭追進度。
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
            <p className="text-sm font-semibold text-amber-100">示範進度</p>
            <h2 className="mt-3 text-3xl font-bold tracking-normal">
              Day 16 / 60
            </h2>
            <p className="mt-4 text-sm leading-7 text-white/72">
              水電工程進行中，下一個付款節點需完成點位驗收與相片紀錄。
            </p>
          </div>
          <div className="grid gap-3 p-5 sm:grid-cols-3">
            {[
              ["已完成節點", "3"],
              ["相片紀錄", "57"],
              ["待確認變更", "1"],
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
          eyebrow="工程管治總覽"
          title="把 WhatsApp 混亂變成可追蹤工程管治時間線"
          description="每個階段都連到計劃日期、責任方、證據數量和付款條件，讓進度不再只是文字追問。"
        />
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {stages.map((stage) => (
            <ConstructionStageCard key={stage.stage} {...stage} />
          ))}
        </div>
      </section>

      <section className="mt-14">
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold text-amber-700">
              付款節點
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-normal">
              付款應該連到證據和驗收，而不是口頭承諾
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-muted-foreground">
            平台用分段付款降低屋主風險：每一筆款項都對應材料確認、施工證據、驗收結果或缺陷期。
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {paymentCheckpoints.map((checkpoint) => (
            <PaymentCheckpointCard key={checkpoint.title} {...checkpoint} />
          ))}
        </div>
      </section>

      <section className="mt-14">
        <SectionHeading
          eyebrow="變更確認"
          title="追加工程要先確認，不能先做後收費"
          description="以現場發現舊喉老化為例，平台把追加項變成有照片、有原因、有費用、有屋主確認的流程。"
        />
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {changeOrderSteps.map((step) => (
            <ChangeOrderCard key={step.step} {...step} />
          ))}
        </div>
        <Card className="mt-5 border-amber-200 bg-amber-50/80 p-5 text-center">
          <p className="text-sm font-bold leading-7 text-amber-950 sm:text-base">
            未確認不得施工及收費。這一條規則，是屋主側治理的底線。
          </p>
        </Card>
      </section>

      <section className="mt-14">
        <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold text-amber-700">
              證據與責任
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-normal">
              有證據，才有追責基礎
            </h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              時間線不是漂亮甘特圖，而是把現場證據、責任人、驗收結果和返工期限全部連在一起。
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {accountabilityItems.map((item) => (
              <AccountabilityCard key={item.title} {...item} />
            ))}
          </div>
        </div>
      </section>

      <section className="mt-14">
        <SectionHeading
          eyebrow="為什麼重要"
          title="工程治理，才是屋主真正需要的平台能力"
          description="透明材料和顧問報告只是開始。真正保護屋主的是每個施工節點都有標準、紀錄和付款約束。"
        />
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {whyCards.map((card) => (
            <ConsultantReportCard key={card.title} {...card} />
          ))}
        </div>
      </section>

      <section className="mt-14">
        <Card className="bg-primary p-6 text-primary-foreground sm:p-8">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold text-amber-100">下一步</p>
              <h2 className="mt-2 text-2xl font-bold tracking-normal">
                把工程管治接到驗收清單與透明材料責任
              </h2>
              <p className="mt-3 text-sm leading-7 text-white/72">
                時間線讓進度可追蹤，驗收與材料紀錄讓責任可以真正落地。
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
                <Link href="/demo/materials">
                  查看源頭材料與透明報價
                  <PackageCheck className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </Card>
      </section>
    </PageContainer>
  );
}
