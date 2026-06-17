import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  ClipboardCheck,
  Eye,
  Home,
  Ruler,
  ShieldCheck,
  Sparkles,
  WalletCards,
} from "lucide-react";

import { PageContainer } from "@/components/page-container";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const serviceIncludes = [
  "現場度尺",
  "核對 AI 方案尺寸",
  "檢查窗位、門位、樓底和牆身條件",
  "初步查看電位、喉位、廚廁限制",
  "判斷 AI 設計是否可施工",
  "解釋 App 生成的初步報告",
  "指出需要修改的位置",
  "確認是否可進入正式報價",
];

const necessityReasons = [
  {
    title: "AI 設計不是正式施工圖",
    description: "設計圖可以幫屋主看見方向，但不能取代現場尺寸、結構和施工限制確認。",
    icon: Sparkles,
  },
  {
    title: "估價只是初步估算",
    description: "Plus / Pro 可提供基本估價，但正式報價必須經過現場核實。",
    icon: WalletCards,
  },
  {
    title: "窗位和尺寸會影響設計",
    description: "窗台、門位、樑柱、樓底和收口位置，都會影響方案是否可落地。",
    icon: Home,
  },
  {
    title: "水電喉位會影響工程",
    description: "喉位、電位、牆身和廚廁限制，往往決定成本、工期和追加風險。",
    icon: ClipboardCheck,
  },
  {
    title: "正式報價需要現場確認",
    description: "先確認施工可行性，才能避免低價吸引、開工後追加的常見問題。",
    icon: ShieldCheck,
  },
];

const membershipRows = [
  {
    tier: "Free",
    points: ["可以多次低清 AI 設計", "探索風格方向", "不提供報價"],
  },
  {
    tier: "Plus / Pro",
    points: ["可以高清、細節修改、保存方案", "可以查看初步估價", "想正式落地，需要預約實地度尺"],
  },
];

export default function ServicesPage() {
  return (
    <PageContainer className="py-12 sm:py-16">
      <section className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="mb-4 text-sm font-semibold text-amber-700">
            實地度尺與可行性確認
          </p>
          <h1 className="max-w-4xl text-4xl font-extrabold leading-tight tracking-normal text-foreground sm:text-5xl">
            AI 設計之後，下一步是現場確認
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-9 text-muted-foreground">
            App 可以幫你看到家的可能性，Plus / Pro 可以提供初步估價；但正式報價前，必須由人到現場確認尺寸、窗位、喉位、電位和施工可行性。
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/start?service=site-measurement">
                預約實地度尺
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/membership">
                查看會員方案
                <WalletCards className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        <Card className="bg-primary p-7 text-primary-foreground">
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/12 text-amber-100">
            <Ruler className="h-7 w-7" />
          </div>
          <p className="text-sm font-semibold text-amber-100">On-site Check</p>
          <h2 className="mt-3 text-3xl font-bold tracking-normal">
            實地確認，才進入正式報價
          </h2>
          <p className="mt-4 text-sm leading-7 text-white/72">
            AI 方案和初步估價只能作為方向。真正要落地，必須確認現場尺寸、窗位、牆身、喉位、電位和施工限制。
          </p>
          <div className="mt-6 rounded-xl bg-white/10 p-4 text-sm font-semibold leading-7 text-amber-100">
            目前為人手預約與確認流程，未接入自動付款 API。
          </div>
        </Card>
      </section>

      <section className="mt-16">
        <SectionHeading
          eyebrow="Service"
          title="實地度尺與方案可行性確認"
          description="這不是網上估價，也不是即時落訂。這一步用來確認 AI / App 生成的方案是否適合現場條件，並判斷是否可以進入正式報價。"
        />
        <Card className="mt-8 overflow-hidden bg-white shadow-crisp">
          <div className="grid gap-0 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="bg-primary p-7 text-primary-foreground sm:p-8">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/12 text-amber-100">
                <Ruler className="h-7 w-7" />
              </div>
              <h2 className="text-3xl font-extrabold tracking-normal">
                實地度尺與方案可行性確認
              </h2>
              <p className="mt-4 text-3xl font-extrabold text-amber-100">
                HK$1,500–3,000
              </p>
              <p className="mt-3 text-sm font-semibold leading-7 text-white/70">
                按地區和單位大小確認。適合已經有 AI 設計方向，希望確認尺寸、窗位、現場條件和正式報價可行性的屋主。
              </p>
              <Button asChild className="mt-7 w-full" variant="secondary">
                <Link href="/start?service=site-measurement">
                  預約實地度尺
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-sm font-semibold text-amber-700">包括內容</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {serviceIncludes.map((item) => (
                  <div key={item} className="flex gap-3 text-sm font-bold leading-6">
                    <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-7 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm font-bold leading-7 text-amber-950">
                如客戶其後選擇平台工程，實地度尺費可按個案於平台工程服務中部分扣回。
              </div>
            </div>
          </div>
        </Card>
      </section>

      <section className="mt-16">
        <SectionHeading
          eyebrow="Why Necessary"
          title="為什麼正式報價前必須現場確認？"
          description="裝修最大的風險，很多時候不在設計圖，而在尺寸、窗位、水電、喉位、牆身和樓底這些現場限制。"
        />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {necessityReasons.map((reason) => {
            const Icon = reason.icon;

            return (
              <Card key={reason.title} className="bg-white p-5">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-muted text-amber-800">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-extrabold tracking-normal">
                  {reason.title}
                </h3>
                <p className="mt-3 text-sm font-semibold leading-7 text-muted-foreground">
                  {reason.description}
                </p>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="mt-16 grid gap-6 lg:grid-cols-2">
        <Card className="bg-white p-6 sm:p-8">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-amber-100">
            <Eye className="h-6 w-6" />
          </div>
          <p className="text-sm font-semibold text-amber-700">Membership Connection</p>
          <h2 className="mt-2 text-2xl font-bold tracking-normal">
            會員用來探索，實地度尺用來落地
          </h2>
          <div className="mt-5 grid gap-4">
            {membershipRows.map((row) => (
              <div key={row.tier} className="rounded-xl border border-border bg-muted/35 p-4">
                <p className="text-lg font-extrabold tracking-normal">{row.tier}</p>
                <div className="mt-3 grid gap-2">
                  {row.points.map((point) => (
                    <div key={point} className="flex gap-2 text-sm font-bold leading-6 text-muted-foreground">
                      <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <Button asChild variant="outline">
              <Link href="/membership">
                查看 Free / Plus / Pro
                <WalletCards className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </Card>

        <Card className="bg-primary p-6 text-primary-foreground sm:p-8">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/12">
            <ClipboardCheck className="h-6 w-6 text-amber-100" />
          </div>
          <p className="text-sm font-semibold text-amber-100">Formal Quotation</p>
          <h2 className="mt-2 text-2xl font-bold tracking-normal">
            正式報價只在現場確認後發生
          </h2>
          <p className="mt-4 text-sm font-semibold leading-7 text-white/72">
            Plus / Pro 的初步估價可幫屋主判斷方向，但不能取代正式報價。師傅到場確認後，顧問才可根據真實尺寸、現場限制和施工可行性整理下一步報價建議。
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="secondary">
              <Link href="/start?service=site-measurement">
                預約實地度尺
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild className="border-white/20 bg-white/10 text-white hover:bg-white/15">
              <Link href="/demo/consultant">
                查看平台角色
                <ShieldCheck className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </Card>
      </section>

      <section className="mt-16">
        <Card className="bg-white p-6 text-center sm:p-8">
          <p className="text-sm font-semibold text-amber-700">Next Step</p>
          <h2 className="mt-2 text-3xl font-bold tracking-normal">
            已有 AI 方案？先確認現場是否可施工
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm font-semibold leading-7 text-muted-foreground">
            不需要一開始就承諾完整工程。先用實地度尺核實現場，確認尺寸、窗位、水電、喉位和收口限制，再決定是否進入正式報價。
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/start?service=site-measurement">
                預約實地度尺
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/membership">
                查看會員方案
                <WalletCards className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </Card>
      </section>
    </PageContainer>
  );
}
