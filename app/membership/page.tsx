import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Crown,
  Download,
  Gift,
  Home,
  ImageUp,
  KeyRound,
  Link2,
  Palette,
  Repeat,
  ShieldCheck,
  Sparkles,
  UserRoundCheck,
  Users,
  WandSparkles,
} from "lucide-react";

import { PageContainer } from "@/components/page-container";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const coreIdeas = [
  {
    title: "多次低清 AI 設計探索",
    description: "先用低門檻方式反覆試風格、格局感和家的可能性。",
    icon: WandSparkles,
  },
  {
    title: "找到喜歡的風格方向",
    description: "不是一開始就逼你決定裝修，而是先幫你看見自己想要什麼。",
    icon: Palette,
  },
  {
    title: "避免未完成方案被誤用",
    description: "免費版不支援高清下載，避免概念圖被當成施工圖或完整方案。",
    icon: ShieldCheck,
  },
  {
    title: "喜歡後再升級",
    description: "想高清、細改、保存、家居護照和保養工具，再升級會員。",
    icon: ImageUp,
  },
];

const tiers = [
  {
    name: "Free 免費會員",
    tagline: "找到家的可能性",
    price: "免費",
    href: "/start",
    cta: "開始免費體驗",
    icon: Sparkles,
    benefits: [
      "每月多次低清 AI 設計生成",
      "基本風格探索",
      "可接收 Plus / Pro 會員送出的 AI 次數",
      "基本驗收清單預覽",
      "基本維修知識",
    ],
    limits: [
      "不支援高清",
      "不支援下載",
      "不支援細節精修",
      "不支援完整家居護照",
    ],
  },
  {
    name: "Plus 付費會員",
    tagline: "把喜歡的設計變成自己的方案",
    price: "HK$688 起 / 年",
    href: "/start?membership=plus",
    cta: "選擇 Plus",
    icon: Crown,
    featured: true,
    benefits: [
      "每月 50 次 AI 設計 / 修改",
      "高清輸出",
      "局部細節修改",
      "去除浮水印",
      "儲存完整設計方案",
      "家居護照",
      "保養提醒",
      "維修說明",
      "每月可分享 10 次 AI 體驗給朋友",
      "顧問報告折扣",
    ],
  },
  {
    name: "Pro 高次數會員",
    tagline: "幫朋友和客戶設計，也可賺推薦回饋",
    price: "HK$1,988 起 / 年",
    href: "/start?membership=pro",
    cta: "選擇 Pro",
    icon: Users,
    benefits: [
      "每月 150 次 AI 設計 / 修改",
      "更多高清與精修額度",
      "可分享 80 次 AI 體驗給 Free 會員",
      "專屬推薦連結",
      "推薦 dashboard",
      "推薦顧問服務成交回饋",
      "適合地產中介、家居推薦人、活躍用戶",
      "可用作買樓客戶增值服務",
    ],
  },
];

const creditRules = [
  "普通生成扣 1 credit",
  "細節修改扣 1 credit",
  "高清輸出扣 3 credits",
  "多圖方案扣多個 credits",
  "需要更多時可按次購買 credit pack",
];

const creditPacks = [
  ["10 次", "HK$29"],
  ["50 次", "HK$99"],
  ["100 次", "HK$168"],
  ["300 次", "HK$388"],
];

const flywheel = [
  "會員生成或分享 AI quota",
  "朋友免費試設計",
  "朋友提交裝修評估",
  "平台提供顧問服務",
  "成交後推薦人獲得回饋",
];

const upgradeTriggers = [
  "想高清",
  "想下載",
  "想局部修改",
  "想保存完整方案",
  "想知道材料和預算",
  "想把設計變成真正可落地的裝修方案",
];

export default function MembershipPage() {
  return (
    <PageContainer className="py-12 sm:py-16">
      <section className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="mb-4 text-sm font-semibold text-amber-700">
            Membership
          </p>
          <h1 className="max-w-4xl text-4xl font-extrabold leading-tight tracking-normal text-foreground sm:text-5xl">
            先免費設計到喜歡，再決定要不要完成它
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-9 text-muted-foreground">
            免費版讓你盡情探索家的可能性；會員版讓你解鎖高清、細節修改、保存方案、家居護照和維修保養工具。Pro 會員更可以把 AI 設計次數分享給朋友或客戶，讓推薦變成一種真正幫到人的服務。
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/start">
                開始免費設計體驗
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/services">
                查看顧問服務
                <ShieldCheck className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        <Card className="bg-primary p-7 text-primary-foreground">
          <p className="text-sm font-semibold text-amber-100">AI Design Loop</p>
          <h2 className="mt-3 text-3xl font-bold tracking-normal">
            從好奇，到喜歡，到想完成
          </h2>
          <p className="mt-4 text-sm leading-7 text-white/72">
            會員模型不是一開始賣裝修工程，而是先讓用戶用 AI 找到家的方向。當用戶想高清、細改、保存和落地，平台再自然承接顧問報告、材料建議、驗收和工程管治。
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            {[
              ["Free", "低清探索"],
              ["Plus", "高清精修"],
              ["Pro", "分享推薦"],
              ["Advisor", "落地顧問"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl bg-white/10 p-4">
                <p className="text-xs font-semibold text-white/60">{label}</p>
                <p className="mt-2 text-lg font-extrabold text-amber-100">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section className="mt-16">
        <SectionHeading
          eyebrow="Core Idea"
          title="免費版不是試用，而是讓你找到「我想要的家」"
          description="先讓屋主探索足夠多次，才有機會出現真正想保存、想高清、想完成的方案。"
        />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {coreIdeas.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} className="bg-white p-5">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-amber-100">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-extrabold tracking-normal">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm font-semibold leading-7 text-muted-foreground">
                  {item.description}
                </p>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="mt-16">
        <SectionHeading
          eyebrow="Membership Tiers"
          title="由免費探索到高次數分享"
          description="Free 建立設計成癮迴路，Plus 解鎖完成方案，Pro 把推薦和分享變成增長飛輪。"
        />
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {tiers.map((tier) => {
            const Icon = tier.icon;
            return (
              <Card
                key={tier.name}
                className={
                  tier.featured
                    ? "relative overflow-hidden border-amber-300 bg-white p-6"
                    : "bg-white p-6"
                }
              >
                {tier.featured ? (
                  <div className="absolute right-5 top-5 rounded-full bg-amber-100 px-3 py-1 text-xs font-extrabold text-amber-900">
                    Popular
                  </div>
                ) : null}
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-amber-100">
                  <Icon className="h-6 w-6" />
                </div>
                <p className="text-sm font-semibold text-amber-700">
                  {tier.tagline}
                </p>
                <h2 className="mt-2 text-2xl font-extrabold tracking-normal">
                  {tier.name}
                </h2>
                <p className="mt-3 text-3xl font-extrabold text-amber-700">
                  {tier.price}
                </p>
                <div className="mt-5 grid gap-3">
                  {tier.benefits.map((benefit) => (
                    <div key={benefit} className="flex gap-3 text-sm font-bold leading-6">
                      <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
                {tier.limits ? (
                  <div className="mt-5 rounded-xl border border-border bg-muted/45 p-4">
                    <p className="mb-2 text-xs font-bold text-muted-foreground">
                      限制
                    </p>
                    <div className="grid gap-2">
                      {tier.limits.map((limit) => (
                        <p key={limit} className="text-xs font-semibold text-muted-foreground">
                          {limit}
                        </p>
                      ))}
                    </div>
                  </div>
                ) : null}
                <Button asChild className="mt-6 w-full">
                  <Link href={tier.href}>
                    {tier.cta}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="mt-16 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <Card className="bg-primary p-6 text-primary-foreground sm:p-8">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/12">
            <KeyRound className="h-6 w-6 text-amber-100" />
          </div>
          <p className="text-sm font-semibold text-amber-100">AI credits</p>
          <h2 className="mt-2 text-2xl font-bold tracking-normal">
            每次創作都有清楚 credit 邏輯
          </h2>
          <div className="mt-5 grid gap-3">
            {creditRules.map((rule) => (
              <div key={rule} className="rounded-xl bg-white/10 px-4 py-3 text-sm font-bold text-amber-100">
                {rule}
              </div>
            ))}
          </div>
        </Card>
        <div>
          <SectionHeading
            eyebrow="Credit Packs"
            title="需要更多時按次加購"
            description="以下為 mock credit pack 定價，用於展示未來可加購的增長入口。"
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {creditPacks.map(([amount, price]) => (
              <Card key={amount} className="bg-white p-6">
                <p className="text-sm font-semibold text-muted-foreground">
                  AI credit pack
                </p>
                <p className="mt-2 text-3xl font-extrabold tracking-normal">
                  {amount}
                </p>
                <p className="mt-2 text-xl font-extrabold text-amber-700">
                  {price}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-16">
        <SectionHeading
          eyebrow="Share Quota Flywheel"
          title="不是 hard sell，而是把有用的設計工具送給朋友"
          description="Pro / Plus 會員可以把部分 AI 次數分享給 Free 用戶。朋友先免費看到自己家的可能性，如果之後使用顧問報告、材料建議、驗收服務或平台工程，推薦人可獲得回饋。"
        />
        <div className="mt-8 grid gap-4 md:grid-cols-5">
          {flywheel.map((step, index) => (
            <Card key={step} className="bg-white p-5">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-sm font-extrabold text-primary-foreground">
                {index + 1}
              </div>
              <p className="text-sm font-bold leading-7">{step}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <Card className="bg-white p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-amber-100">
                <UserRoundCheck className="h-6 w-6" />
              </div>
              <p className="text-sm font-semibold text-amber-700">
                Partner Use Case
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-normal">
                地產中介的買樓後增值服務
              </h2>
              <p className="mt-4 text-sm font-semibold leading-7 text-muted-foreground">
                地產中介可以用 Pro 會員把 AI 設計體驗送給買樓客、租客或投資業主。這不是推銷裝修，而是讓客戶在成交後仍然感受到專業支援，提升中介服務質素和客戶黏性。
              </p>
              <div className="mt-6">
                <Button asChild>
                  <Link href="/start?membership=pro&partner=agent">
                    地產中介合作查詢
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                ["買樓客", "成交後即時看到新家的可能性"],
                ["租客", "用低門檻方式探索改造方向"],
                ["投資業主", "快速建立出租或翻新概念"],
                ["中介", "用有用工具延長客戶關係"],
              ].map(([label, text]) => (
                <div key={label} className="rounded-xl border border-border bg-muted/35 p-4">
                  <p className="text-sm font-extrabold">{label}</p>
                  <p className="mt-2 text-xs font-semibold leading-6 text-muted-foreground">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </section>

      <section className="mt-16">
        <SectionHeading
          eyebrow="Upgrade Moment"
          title="當你看到喜歡的設計，下一步就是把它完成"
          description="升級不是因為被限制，而是因為用戶真的看見了一個想保存、想修改、想落地的家。"
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {upgradeTriggers.map((trigger) => (
            <Card key={trigger} className="bg-white p-5">
              <div className="flex items-center gap-3">
                <Download className="h-5 w-5 text-amber-700" />
                <p className="text-sm font-extrabold">{trigger}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <Card className="bg-primary p-6 text-primary-foreground sm:p-8">
          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div>
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/12">
                <Home className="h-6 w-6 text-amber-100" />
              </div>
              <p className="text-sm font-semibold text-amber-100">Next step</p>
              <h2 className="mt-2 text-2xl font-bold tracking-normal">
                先免費設計，再決定要不要進入顧問服務
              </h2>
              <p className="mt-3 text-sm leading-7 text-white/72">
                免費探索建立興趣，顧問服務協助落地。會員、顧問報告、材料建議和工程管治會形成一條自然轉化路徑。
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <Button asChild size="lg" variant="secondary">
                <Link href="/start">
                  開始免費設計體驗
                  <Sparkles className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/25 bg-white/10 text-white hover:bg-white/15"
              >
                <Link href="/services">
                  查看顧問服務
                  <Link2 className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </Card>
      </section>
    </PageContainer>
  );
}
