import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  ClipboardCheck,
  FileCheck2,
  Home,
  PackageCheck,
  ShieldCheck,
  TimerReset,
  Wrench,
} from "lucide-react";

import { ConsultantReportCard } from "@/components/consultant-report-card";
import { PageContainer } from "@/components/page-container";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const inspectionItems = [
  {
    title: "防水測試",
    description: "廚廁防水、滲漏風險和測試相片需在封板或鋪磚前完成確認。",
    icon: ShieldCheck,
  },
  {
    title: "水電點位",
    description: "插座、開關、燈位、喉管走線和安全項目需要按圖核對。",
    icon: Wrench,
  },
  {
    title: "材料與證書",
    description: "材料型號、來源、保養和證書會整理到家居護照。",
    icon: PackageCheck,
  },
  {
    title: "缺陷與返工",
    description: "驗收不合格項目會有相片、責任方和返工期限。",
    icon: TimerReset,
  },
];

const passportItems = [
  {
    title: "保養文件",
    description: "保存材料、五金、電器、施工保養和供應商聯絡紀錄。",
    icon: FileCheck2,
  },
  {
    title: "維修歷史",
    description: "入住後的維修、檢查和更換紀錄可持續累積。",
    icon: Home,
  },
];

export default function InspectionPassportPage() {
  return (
    <PageContainer className="py-12 sm:py-16">
      <section className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="mb-4 text-sm font-semibold text-amber-700">
            驗收清單與家居護照
          </p>
          <h1 className="max-w-4xl text-4xl font-extrabold leading-tight tracking-normal text-foreground sm:text-5xl">
            驗收清單與家居護照
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-9 text-muted-foreground">
            把防水、水電、材料、缺陷、保養和維修紀錄變成可查文件，讓裝修責任不會在完工後消失。
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/start">
                開始裝修評估
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/demo/timeline">
                查看工程管治
                <ClipboardCheck className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        <Card className="overflow-hidden bg-white">
          <div className="bg-primary p-7 text-primary-foreground">
            <p className="text-sm font-semibold text-amber-100">交付標準</p>
            <h2 className="mt-3 text-3xl font-bold tracking-normal">
              驗收不是感覺，是紀錄
            </h2>
            <p className="mt-4 text-sm leading-7 text-white/72">
              平台用標準清單和家居護照把完工交付變成長期可追蹤資料。
            </p>
          </div>
          <div className="grid gap-3 p-5 sm:grid-cols-3">
            {[
              ["驗收節點", "12"],
              ["保養文件", "8"],
              ["缺陷追蹤", "3"],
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
          eyebrow="Inspection Gates"
          title="屋主不用靠感覺驗收，平台用清單把責任前置"
          description="每個高風險節點都對應檢查項目、相片證據、責任人和返工期限。"
        />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {inspectionItems.map((item) => (
            <ConsultantReportCard key={item.title} {...item} />
          ))}
        </div>
      </section>

      <section className="mt-14">
        <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold text-amber-700">Home Passport</p>
            <h2 className="mt-2 text-2xl font-bold tracking-normal">
              完工後，資料仍然跟著這個家
            </h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              家居護照把材料證書、保養期、維修紀錄和責任方留住，讓平台可延伸到長期家居管理。
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {passportItems.map((item) => (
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
                先提交資料，再決定需要哪一層顧問支援
              </h2>
              <p className="mt-3 text-sm leading-7 text-white/72">
                驗收清單與家居護照只是其中一層，完整評估會先看你的預算、材料、工期和風險。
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
                  查看源頭材料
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
