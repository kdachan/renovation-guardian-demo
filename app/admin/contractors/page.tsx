"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Ban,
  Camera,
  ClipboardCheck,
  Factory,
  FileCheck2,
  HardHat,
  ShieldCheck,
  Timer,
  TimerReset,
  TriangleAlert,
  Users,
  Wrench,
} from "lucide-react";

import {
  AdminContractor,
  ContractorCard,
} from "@/components/contractor-card";
import { AdminMockNotice } from "@/components/admin-mock-notice";
import { ContractorDetailPreview } from "@/components/contractor-detail-preview";
import { ContractorKpiCard } from "@/components/contractor-kpi-card";
import { GovernanceRuleCard } from "@/components/governance-rule-card";
import { PageContainer } from "@/components/page-container";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const trades = [
  "全部",
  "拆除",
  "水電",
  "泥水",
  "防水",
  "木工",
  "油漆",
  "地板",
  "燈具安裝",
  "衛浴安裝",
  "完工清潔",
];

const contractors: AdminContractor[] = [
  {
    id: "C-1008",
    name: "誠信水電工程隊",
    mainTrade: "水電",
    serviceArea: "九龍 / 港島",
    teamSize: "6 人",
    yearsExperience: "12 年",
    inspectionPassRate: "94%",
    onTimeRate: "91%",
    reworkRate: "4.8%",
    platformScore: 92,
    status: "高信任工班",
    responsibleTrades: ["水電改位", "燈位配置", "弱電網絡", "電箱整理"],
    recentProjects: ["太子 480 呎兩房水電重做", "西營盤 620 呎全屋翻新", "將軍澳開放式單位電位更新"],
    inspectionHistory: ["最近 10 個項目 94% 首次通過", "2 次需補相片紀錄", "0 次重大安全投訴"],
    delayNotes: ["一宗因業主臨時增加電位延後 2 日"],
    reworkNotes: ["常見返工為開關面板高度微調"],
    acceptedRules: ["接受階段驗收", "接受相片紀錄", "接受 App 內變更確認", "接受保留金節點"],
    insuranceLicense: ["電業工程人員牌照 placeholder", "第三者責任保險 placeholder"],
    nextAvailableDate: "2026-07-08",
    recommendedProjectTypes: ["全屋翻新", "水電重做", "中高風險廚廁工程"],
  },
  {
    id: "C-1007",
    name: "良匠泥水防水班",
    mainTrade: "防水",
    serviceArea: "九龍 / 新界東",
    teamSize: "5 人",
    yearsExperience: "9 年",
    inspectionPassRate: "90%",
    onTimeRate: "86%",
    reworkRate: "7.2%",
    platformScore: 84,
    status: "已認證",
    responsibleTrades: ["浴室防水", "廚房防水", "泥水批盪", "地台找平"],
    recentProjects: ["沙田浴室重做", "黃埔廚房防水", "觀塘全屋泥水"],
    inspectionHistory: ["防水閉水測試通過率 90%", "3 次需二次補漏", "相片紀錄完整度 88%"],
    delayNotes: ["雨季材料乾燥時間需額外預留"],
    reworkNotes: ["返工主要集中於地台坡度微調"],
    acceptedRules: ["接受標準工程清單", "接受階段驗收", "接受不合格返工"],
    insuranceLicense: ["工程保險 placeholder"],
    nextAvailableDate: "2026-07-15",
    recommendedProjectTypes: ["浴室翻新", "廚房翻新", "防水高風險單位"],
  },
  {
    id: "C-1006",
    name: "森木定制安裝組",
    mainTrade: "木工",
    serviceArea: "全港",
    teamSize: "8 人",
    yearsExperience: "15 年",
    inspectionPassRate: "88%",
    onTimeRate: "82%",
    reworkRate: "8.5%",
    platformScore: 81,
    status: "觀察中",
    responsibleTrades: ["定制櫃安裝", "門板調校", "收口", "家具安裝"],
    recentProjects: ["屯門全屋定制櫃", "太子睡房衣櫃", "將軍澳家具套餐安裝"],
    inspectionHistory: ["櫃體收口 88% 首次通過", "2 次因覆尺資料不足延誤", "五金調校紀錄完整"],
    delayNotes: ["依賴工廠交期，需提前鎖定到貨日"],
    reworkNotes: ["常見返工為門板平水及收口膠邊"],
    acceptedRules: ["接受相片紀錄", "接受返工期限", "接受變更需 App 內確認"],
    insuranceLicense: ["安裝責任聲明 placeholder"],
    nextAvailableDate: "2026-07-22",
    recommendedProjectTypes: ["定制櫃比例高項目", "源頭家具安裝"],
  },
  {
    id: "C-1005",
    name: "快拆清運工程",
    mainTrade: "拆除",
    serviceArea: "九龍 / 新界西",
    teamSize: "4 人",
    yearsExperience: "7 年",
    inspectionPassRate: "86%",
    onTimeRate: "93%",
    reworkRate: "3.1%",
    platformScore: 78,
    status: "已認證",
    responsibleTrades: ["清拆", "保護工程", "清運", "現場初步整理"],
    recentProjects: ["荃灣舊屋拆除", "屯門廚廁清拆", "旺角全屋清拆"],
    inspectionHistory: ["清拆完成相片紀錄完整", "1 次保護不足提醒"],
    delayNotes: ["屋苑清運時間限制需提前確認"],
    reworkNotes: ["返工少，主要為清運後現場補清潔"],
    acceptedRules: ["接受標準工程清單", "接受相片紀錄", "禁止私下繞過平台接單"],
    insuranceLicense: ["工人保險 placeholder"],
    nextAvailableDate: "2026-07-03",
    recommendedProjectTypes: ["全屋翻新前期", "局部拆除", "急速清拆"],
  },
  {
    id: "C-1004",
    name: "明亮油漆收口隊",
    mainTrade: "油漆",
    serviceArea: "港島 / 九龍",
    teamSize: "5 人",
    yearsExperience: "10 年",
    inspectionPassRate: "91%",
    onTimeRate: "88%",
    reworkRate: "5.9%",
    platformScore: 86,
    status: "高信任工班",
    responsibleTrades: ["牆身批灰", "乳膠漆", "修補", "完工收口"],
    recentProjects: ["西營盤全屋油漆", "九龍灣收口修補", "何文田奶油風牆身"],
    inspectionHistory: ["牆身平整度通過率高", "相片紀錄完整度 95%"],
    delayNotes: ["潮濕天氣需延長乾燥時間"],
    reworkNotes: ["常見返工為局部色差和釘孔修補"],
    acceptedRules: ["接受階段驗收", "接受不合格返工", "接受尾款節點"],
    insuranceLicense: ["工程保險 placeholder"],
    nextAvailableDate: "2026-07-18",
    recommendedProjectTypes: ["現代奶油風", "全屋翻新後期", "高要求收口"],
  },
  {
    id: "C-1003",
    name: "亮點燈具安裝",
    mainTrade: "燈具安裝",
    serviceArea: "全港",
    teamSize: "3 人",
    yearsExperience: "6 年",
    inspectionPassRate: "83%",
    onTimeRate: "79%",
    reworkRate: "10.4%",
    platformScore: 68,
    status: "待審核",
    responsibleTrades: ["燈具安裝", "燈帶接駁", "簡單調試"],
    recentProjects: ["北角客廳燈帶", "沙田磁吸軌道燈", "太古睡房燈具"],
    inspectionHistory: ["資料仍不足", "需補最近三個項目驗收相片"],
    delayNotes: ["曾因材料缺件延後 3 日"],
    reworkNotes: ["燈帶接駁位置需返工一次"],
    acceptedRules: ["待確認相片紀錄規則", "待確認返工責任"],
    insuranceLicense: ["牌照資料待補"],
    nextAvailableDate: "待審核後開放",
    recommendedProjectTypes: ["低風險燈具安裝測試單"],
  },
  {
    id: "C-1002",
    name: "潔淨交付清潔組",
    mainTrade: "完工清潔",
    serviceArea: "九龍 / 新界",
    teamSize: "6 人",
    yearsExperience: "5 年",
    inspectionPassRate: "89%",
    onTimeRate: "92%",
    reworkRate: "4.5%",
    platformScore: 82,
    status: "已認證",
    responsibleTrades: ["完工清潔", "除塵", "玻璃清潔", "交付前整理"],
    recentProjects: ["太子兩房完工清潔", "將軍澳家具進場前清潔", "沙田浴室翻新清潔"],
    inspectionHistory: ["交付清潔通過率 89%", "2 次需補清玻璃膠邊"],
    delayNotes: ["需要配合安裝最後時間"],
    reworkNotes: ["返工多為細節清潔補做"],
    acceptedRules: ["接受驗收清單", "接受相片紀錄", "接受返工期限"],
    insuranceLicense: ["清潔服務保險 placeholder"],
    nextAvailableDate: "2026-07-06",
    recommendedProjectTypes: ["完工交付", "家具進場前", "缺陷修補後清潔"],
  },
  {
    id: "C-1001",
    name: "宏安衛浴安裝",
    mainTrade: "衛浴安裝",
    serviceArea: "新界西",
    teamSize: "4 人",
    yearsExperience: "8 年",
    inspectionPassRate: "76%",
    onTimeRate: "71%",
    reworkRate: "14.2%",
    platformScore: 52,
    status: "暫停派單",
    responsibleTrades: ["座廁安裝", "浴屏安裝", "龍頭安裝", "五金掛件"],
    recentProjects: ["屯門浴室安裝", "元朗衛浴更換"],
    inspectionHistory: ["近期兩宗去水測試未一次通過", "文件紀錄不足"],
    delayNotes: ["多次因配件缺失延誤"],
    reworkNotes: ["去水接口及玻璃膠收口需返工"],
    acceptedRules: ["未完整接受保留金節點", "需重新確認平台規則"],
    insuranceLicense: ["資料過期待更新"],
    nextAvailableDate: "暫停派單",
    recommendedProjectTypes: ["暫不建議派單"],
  },
];

const kpis = [
  { label: "認證施工隊", value: "42", note: "可進入派單池", icon: HardHat },
  { label: "可覆蓋工種", value: "10", note: "主要住宅翻新工種", icon: Wrench },
  { label: "平均驗收通過率", value: "88.6%", note: "近 90 日 mock", icon: ClipboardCheck },
  { label: "準時完成率", value: "86.9%", note: "按階段節點計算", icon: Timer },
  { label: "返工率", value: "6.8%", note: "缺陷返修項目", icon: TimerReset },
  { label: "高信任工班", value: "11", note: "平台分 88+", icon: BadgeCheck },
];

const governanceRules = [
  {
    title: "接受標準工程清單",
    description: "每個派單項目需按平台工序與交付清單執行，避免口頭範圍不清。",
    icon: ClipboardCheck,
  },
  {
    title: "接受階段驗收",
    description: "水電、防水、泥水、木工、油漆和完工交付都需要節點驗收。",
    icon: BadgeCheck,
  },
  {
    title: "接受相片紀錄",
    description: "現場、材料、隱蔽工程和缺陷修復需按要求上傳相片。",
    icon: Camera,
  },
  {
    title: "變更需 App 內確認",
    description: "追加費、材料替換、工期變更需屋主確認後才可施工及收費。",
    icon: FileCheck2,
  },
  {
    title: "接受不合格返工",
    description: "未通過驗收的項目需在指定期限內返工並更新紀錄。",
    icon: TimerReset,
  },
  {
    title: "接受保留金 / 尾款節點",
    description: "付款與證據、驗收和缺陷期綁定，不只依靠口頭承諾。",
    icon: ShieldCheck,
  },
  {
    title: "禁止私下繞過平台接單",
    description: "保護屋主資料與平台治理流程，避免責任紀錄斷裂。",
    icon: Ban,
  },
];

export default function AdminContractorsPage() {
  const [activeTrade, setActiveTrade] = useState("全部");
  const [selectedContractorId, setSelectedContractorId] = useState(contractors[0].id);

  const filteredContractors = useMemo(
    () =>
      activeTrade === "全部"
        ? contractors
        : contractors.filter((contractor) => contractor.mainTrade === activeTrade),
    [activeTrade],
  );

  const selectedContractor =
    contractors.find((contractor) => contractor.id === selectedContractorId) ??
    filteredContractors[0] ??
    contractors[0];

  return (
    <PageContainer className="py-12 sm:py-16">
      <section className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="mb-4 text-sm font-semibold text-amber-700">
            Admin Demo / 認證施工隊
          </p>
          <h1 className="max-w-4xl text-4xl font-extrabold leading-tight tracking-normal text-foreground sm:text-5xl">
            認證施工隊管理
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-9 text-muted-foreground">
            將傳統靠口碑和熟人介紹的施工隊，轉化為可評分、可分派、可驗收、可追責的工程合作網絡。
          </p>
          <AdminMockNotice />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/demo/timeline">
                查看工程管治示範
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/admin">返回營運總覽</Link>
            </Button>
          </div>
        </div>
        <Card className="bg-primary p-7 text-primary-foreground">
          <p className="text-sm font-semibold text-amber-100">Contractor network</p>
          <h2 className="mt-3 text-3xl font-bold tracking-normal">
            施工隊也要被治理
          </h2>
          <p className="mt-4 text-sm leading-7 text-white/72">
            平台不是只給屋主一個師傅電話，而是用標準、數據、驗收和付款節點約束施工交付。
          </p>
        </Card>
      </section>

      <section className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {kpis.map((kpi) => (
          <ContractorKpiCard key={kpi.label} {...kpi} />
        ))}
      </section>

      <section className="mt-10">
        <p className="mb-4 text-sm font-semibold text-amber-700">工種篩選</p>
        <div className="flex flex-wrap gap-2">
          {trades.map((trade) => (
            <button
              key={trade}
              type="button"
              onClick={() => {
                setActiveTrade(trade);
                const firstInTrade =
                  trade === "全部"
                    ? contractors[0]
                    : contractors.find((contractor) => contractor.mainTrade === trade);
                if (firstInTrade) setSelectedContractorId(firstInTrade.id);
              }}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-bold transition",
                activeTrade === trade
                  ? "border-amber-200 bg-amber-50 text-amber-900"
                  : "border-border bg-white text-muted-foreground hover:border-amber-200 hover:text-foreground",
              )}
            >
              {trade}
            </button>
          ))}
        </div>
      </section>

      <section className="mt-8 grid gap-6 xl:grid-cols-[1.25fr_0.75fr] xl:items-start">
        <div>
          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold text-amber-700">
                施工隊卡片列表
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-normal">
                工班能力、交付紀錄與平台狀態
              </h2>
            </div>
            <p className="text-sm font-semibold text-muted-foreground">
              顯示 {filteredContractors.length} 個施工隊
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {filteredContractors.map((contractor) => (
              <ContractorCard
                key={contractor.id}
                contractor={contractor}
                selected={selectedContractor.id === contractor.id}
                onSelect={() => setSelectedContractorId(contractor.id)}
              />
            ))}
          </div>
        </div>

        <ContractorDetailPreview contractor={selectedContractor} />
      </section>

      <section className="mt-14">
        <SectionHeading
          eyebrow="Platform Governance"
          title="施工團隊進入平台，就必須接受屋主側治理規則"
          description="平台把施工合作從熟人信任，轉化為可檢查、可追責、可持續評分的工程交付網絡。"
        />
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-7">
          {governanceRules.map((rule) => (
            <GovernanceRuleCard key={rule.title} {...rule} />
          ))}
        </div>
      </section>

      <section className="mt-14">
        <Card className="overflow-hidden bg-white">
          <div className="grid gap-0 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="bg-primary p-7 text-primary-foreground sm:p-9">
              <p className="text-sm font-semibold text-amber-100">
                Why this matters
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-normal">
                不只是師傅電話，而是受約束的施工網絡
              </h2>
            </div>
            <div className="p-7 sm:p-9">
              <p className="text-base leading-8 text-muted-foreground">
                用戶不是只得到一個師傅電話，而是得到一個被標準、數據、驗收、付款節點約束的施工網絡。
              </p>
              <p className="mt-5 text-base font-semibold leading-8 text-foreground">
                當工班表現可以被記錄、比較和分派，平台才有能力代表屋主管理工程品質。
              </p>
            </div>
          </div>
        </Card>
      </section>

      <section className="mt-14">
        <Card className="bg-primary p-6 text-primary-foreground sm:p-8">
          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold text-amber-100">
                客戶前台預覽
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-normal">
                工班治理如何呈現在屋主流程
              </h2>
              <p className="mt-3 text-sm leading-7 text-white/72">
                屋主看到的是工程管治時間線、付款節點和家居護照；後台管理的是施工隊能力、紀錄和派單風險。
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <Button asChild size="lg" variant="secondary">
                <Link href="/demo/timeline">
                  查看工程管治示範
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
