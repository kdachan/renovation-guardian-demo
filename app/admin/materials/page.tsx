"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Boxes,
  ClipboardCheck,
  Factory,
  FileCheck2,
  HandCoins,
  PackageCheck,
  Ruler,
  ShieldCheck,
  Timer,
  Truck,
  Wrench,
} from "lucide-react";

import {
  AdminMaterial,
  AdminMaterialCard,
} from "@/components/admin-material-card";
import { AdminMockNotice } from "@/components/admin-mock-notice";
import { MaterialAdminKpiCard } from "@/components/material-admin-kpi-card";
import { MaterialDetailPreview } from "@/components/material-detail-preview";
import { PageContainer } from "@/components/page-container";
import { SectionHeading } from "@/components/section-heading";
import { SourceFactoryValueCard } from "@/components/source-factory-value-card";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const categories = [
  "全部",
  "定制櫃體",
  "板材與櫃門",
  "五金",
  "燈具",
  "地板",
  "磚材",
  "衛浴",
  "家具",
];

const materials: AdminMaterial[] = [
  {
    id: "M-1008",
    name: "奶油風定制櫃板材套裝",
    category: "定制櫃體",
    supplier: "佛山順德認證櫃體工廠",
    originCity: "佛山",
    unitCost: "HK$780 / sqm",
    transportCost: "HK$4,800 / batch",
    leadTime: "18–25 日",
    customSize: "Yes",
    certificateStatus: "E1 板材證書已上傳",
    warrantyMonths: "24",
    platformStatus: "高信任材料",
    costBreakdown: ["板材 HK$780 / sqm", "封邊 HK$65 / m", "五金另計", "批次運輸 HK$4,800"],
    transportNote: "適合與家具或燈具合併出貨，降低單批物流成本。",
    customizationOptions: ["櫃深 300–650mm", "門板色號可選", "開孔及收口可按覆尺圖加工"],
    certificates: ["E1 board certificate.pdf", "factory-qc-record.pdf", "edge-banding-test.jpg"],
    warrantyDetails: "板材及基本五金 24 個月，受潮、人為損壞及非正常使用不包括。",
    suitableStyles: ["現代奶油風", "日系簡約", "現代輕奢"],
    suitableRooms: ["睡房", "客廳", "玄關", "全屋收納"],
    riskNotes: ["需要現場覆尺", "色差需批次確認", "潮濕位置需改用防潮方案"],
    suggestedUseCases: ["全屋定制櫃", "細單位收納", "投資者示範個案材料包"],
  },
  {
    id: "M-1007",
    name: "柔光磁吸軌道燈系統",
    category: "燈具",
    supplier: "中山照明供應商",
    originCity: "中山",
    unitCost: "HK$390 / m",
    transportCost: "HK$1,200 / batch",
    leadTime: "7–12 日",
    customSize: "Partial",
    certificateStatus: "CE / RoHS 已上傳",
    warrantyMonths: "12",
    platformStatus: "工程實測",
    costBreakdown: ["軌道 HK$390 / m", "射燈 HK$180 / pcs", "變壓器 HK$260 / set"],
    transportNote: "小件可快運，需包裝防壓，建議與燈帶同批到貨。",
    customizationOptions: ["軌道長度可裁切", "色溫 3000K / 4000K", "黑白軌道可選"],
    certificates: ["ce-certificate.pdf", "rohs-certificate.pdf"],
    warrantyDetails: "燈具主體 12 個月，安裝不當或電壓不穩造成問題需另行判斷。",
    suitableStyles: ["現代奶油風", "北歐", "工業風"],
    suitableRooms: ["客廳", "飯廳", "睡房"],
    riskNotes: ["需提前確認天花深度", "電工需配合回路設計"],
    suggestedUseCases: ["客飯廳主照明", "無主燈方案", "展示牆洗牆燈"],
  },
  {
    id: "M-1006",
    name: "SPC 防水地板",
    category: "地板",
    supplier: "佛山地板供應商",
    originCity: "佛山",
    unitCost: "HK$32 / sq.ft.",
    transportCost: "HK$2,600 / batch",
    leadTime: "10–14 日",
    customSize: "No",
    certificateStatus: "防水及耐磨測試已上傳",
    warrantyMonths: "24",
    platformStatus: "已認證",
    costBreakdown: ["地板 HK$32 / sq.ft.", "腳線 HK$12 / m", "運輸 HK$2,600"],
    transportNote: "需按面積預留 5%–8% 損耗，避免補貨色差。",
    customizationOptions: ["色號可選", "厚度 4mm / 5mm", "腳線款式可配套"],
    certificates: ["waterproof-test.pdf", "wear-layer-report.pdf"],
    warrantyDetails: "正常家用 24 個月，地台不平或浸水引致問題不包括。",
    suitableStyles: ["日系簡約", "北歐", "現代奶油風"],
    suitableRooms: ["客廳", "睡房", "走廊"],
    riskNotes: ["地台平整度需先驗收", "補貨可能有色差"],
    suggestedUseCases: ["全屋地板", "預算受控翻新", "出租物業耐用方案"],
  },
  {
    id: "M-1005",
    name: "隱藏式緩衝鉸鏈",
    category: "五金",
    supplier: "佛山五金配件廠",
    originCity: "佛山",
    unitCost: "HK$18 / pcs",
    transportCost: "HK$600 / batch",
    leadTime: "5–8 日",
    customSize: "No",
    certificateStatus: "耐用測試待補",
    warrantyMonths: "12",
    platformStatus: "待審核",
    costBreakdown: ["鉸鏈 HK$18 / pcs", "螺絲配件已包", "小件運輸 HK$600"],
    transportNote: "適合與櫃體五金一併出貨，不建議單獨跨境。",
    customizationOptions: ["開門角度 110 度", "緩衝款 / 普通款"],
    certificates: ["factory-spec-sheet.pdf"],
    warrantyDetails: "待完成平台工程實測後升級保養標準。",
    suitableStyles: ["所有風格"],
    suitableRooms: ["廚房", "睡房", "客廳櫃體"],
    riskNotes: ["需工程實測", "低價批次需抽檢"],
    suggestedUseCases: ["中低預算櫃體", "五金備件庫"],
  },
  {
    id: "M-1004",
    name: "岩板餐桌組合",
    category: "家具",
    supplier: "佛山家具工廠",
    originCity: "佛山",
    unitCost: "HK$6,800 / set",
    transportCost: "HK$3,200 / batch",
    leadTime: "20–30 日",
    customSize: "Yes",
    certificateStatus: "出廠質檢已上傳",
    warrantyMonths: "12",
    platformStatus: "工程實測",
    costBreakdown: ["岩板桌 HK$4,900", "餐椅 HK$480 / pcs", "木架加固 HK$620"],
    transportNote: "大件易碎，需木架包裝及預約送貨。",
    customizationOptions: ["桌面尺寸", "椅面布料", "桌腳顏色"],
    certificates: ["factory-qc-photo.zip", "material-spec.pdf"],
    warrantyDetails: "家具結構 12 個月，岩板撞裂及人為損壞不包括。",
    suitableStyles: ["現代輕奢", "現代奶油風"],
    suitableRooms: ["飯廳", "開放式客飯廳"],
    riskNotes: ["運輸破損需即場拍照", "升降機尺寸需提前確認"],
    suggestedUseCases: ["整屋家具套餐", "中高預算示範單位"],
  },
  {
    id: "M-1003",
    name: "大板仿石紋磚",
    category: "磚材",
    supplier: "佛山瓷磚供應商",
    originCity: "佛山",
    unitCost: "HK$48 / sq.ft.",
    transportCost: "HK$3,800 / batch",
    leadTime: "12–18 日",
    customSize: "No",
    certificateStatus: "吸水率測試已上傳",
    warrantyMonths: "12",
    platformStatus: "暫停使用",
    costBreakdown: ["瓷磚 HK$48 / sq.ft.", "木架包裝 HK$900", "運輸 HK$3,800"],
    transportNote: "破損率偏高，暫停用於急工期項目。",
    customizationOptions: ["尺寸固定", "色號可選"],
    certificates: ["water-absorption-test.pdf"],
    warrantyDetails: "材料瑕疵 12 個月，運輸破損需收貨時記錄。",
    suitableStyles: ["現代輕奢", "侘寂風"],
    suitableRooms: ["浴室", "廚房", "玄關"],
    riskNotes: ["破損率高", "補貨色差", "泥水師傅施工要求高"],
    suggestedUseCases: ["非急工期項目", "高預算特色牆"],
  },
];

const kpis = [
  { label: "認證材料", value: "128", note: "已進入平台材料庫", icon: BadgeCheck },
  { label: "源頭工廠", value: "34", note: "佛山 / 大灣區供應商", icon: Factory },
  { label: "可定制尺寸項目", value: "46", note: "櫃體、家具、部分燈具", icon: Ruler },
  { label: "平均交期", value: "14.8 日", note: "按近期 mock 批次", icon: Timer },
  { label: "已上傳證書", value: "286", note: "測試、保養、質檢文件", icon: FileCheck2 },
  { label: "預估材料節省", value: "18%–32%", note: "相對傳統估算", icon: HandCoins },
];

const factoryValues = [
  {
    title: "為何源頭工廠直供能降低材料黑箱",
    description: "平台可直接記錄供應商、批次、單價、運輸、證書和保養，減少材料被包進一口價後失去透明度。",
    icon: Factory,
  },
  {
    title: "不是所有材料都適合跨境直供",
    description: "易碎、急用、安裝高度依賴本地師傅或售後頻繁的材料，需要保留本地採購或雙方案。",
    icon: ShieldCheck,
  },
  {
    title: "適合佛山 / 大灣區合作的材料",
    description: "定制櫃體、家具、燈具、地板、部分五金和標準化材料包更適合源頭供應鏈。",
    icon: PackageCheck,
  },
  {
    title: "應保留本地採購的材料",
    description: "急件、法規相關部件、需要本地保養服務或高度依賴現場調整的項目應保留本地供應。",
    icon: Wrench,
  },
];

export default function AdminMaterialsPage() {
  const [activeCategory, setActiveCategory] = useState("全部");
  const [selectedMaterialId, setSelectedMaterialId] = useState(materials[0].id);

  const filteredMaterials = useMemo(
    () =>
      activeCategory === "全部"
        ? materials
        : materials.filter((material) => material.category === activeCategory),
    [activeCategory],
  );

  const selectedMaterial =
    materials.find((material) => material.id === selectedMaterialId) ??
    filteredMaterials[0] ??
    materials[0];

  return (
    <PageContainer className="py-12 sm:py-16">
      <section className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="mb-4 text-sm font-semibold text-amber-700">
            Admin Demo / 源頭材料
          </p>
          <h1 className="max-w-4xl text-4xl font-extrabold leading-tight tracking-normal text-foreground sm:text-5xl">
            源頭材料庫管理
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-9 text-muted-foreground">
            將佛山及大灣區源頭工廠材料轉化為可報價、可驗證、可保養的裝修材料資料庫。
          </p>
          <AdminMockNotice />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/demo/materials">
                查看客戶材料頁
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/admin">返回營運總覽</Link>
            </Button>
          </div>
        </div>
        <Card className="bg-primary p-7 text-primary-foreground">
          <p className="text-sm font-semibold text-amber-100">Material operations</p>
          <h2 className="mt-3 text-3xl font-bold tracking-normal">
            供應鏈資料變成顧問能力
          </h2>
          <p className="mt-4 text-sm leading-7 text-white/72">
            材料庫不是商品清單，而是報價、交期、證書、保養和風險治理的基礎設施。
          </p>
        </Card>
      </section>

      <section className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {kpis.map((kpi) => (
          <MaterialAdminKpiCard key={kpi.label} {...kpi} />
        ))}
      </section>

      <section className="mt-10">
        <p className="mb-4 text-sm font-semibold text-amber-700">
          材料分類篩選
        </p>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => {
                setActiveCategory(category);
                const firstInCategory =
                  category === "全部"
                    ? materials[0]
                    : materials.find((material) => material.category === category);
                if (firstInCategory) setSelectedMaterialId(firstInCategory.id);
              }}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-bold transition",
                activeCategory === category
                  ? "border-amber-200 bg-amber-50 text-amber-900"
                  : "border-border bg-white text-muted-foreground hover:border-amber-200 hover:text-foreground",
              )}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      <section className="mt-8 grid gap-6 xl:grid-cols-[1.25fr_0.75fr] xl:items-start">
        <div>
          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold text-amber-700">
                材料卡片列表
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-normal">
                材料、供應商、成本與平台狀態
              </h2>
            </div>
            <p className="text-sm font-semibold text-muted-foreground">
              顯示 {filteredMaterials.length} 項材料
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {filteredMaterials.map((material) => (
              <AdminMaterialCard
                key={material.id}
                material={material}
                selected={selectedMaterial.id === material.id}
                onSelect={() => setSelectedMaterialId(material.id)}
              />
            ))}
          </div>
        </div>
        <MaterialDetailPreview material={selectedMaterial} />
      </section>

      <section className="mt-14">
        <SectionHeading
          eyebrow="Source Factory Value"
          title="源頭工廠不是為了最低價，而是為了透明與可追責"
          description="材料庫把供應鏈能力變成顧問報告、透明報價、工程管治時間線和家居護照可以共同使用的資料層。"
        />
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {factoryValues.map((value) => (
            <SourceFactoryValueCard key={value.title} {...value} />
          ))}
        </div>
      </section>

      <section className="mt-14">
        <Card className="bg-primary p-6 text-primary-foreground sm:p-8">
          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold text-amber-100">
                客戶前台預覽
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-normal">
                材料庫如何變成透明報價頁
              </h2>
              <p className="mt-3 text-sm leading-7 text-white/72">
                客戶不需要看到所有內部供應鏈資料，但需要看到來源、價格邏輯、交期、證書和保養。
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <Button asChild size="lg" variant="secondary">
                <Link href="/demo/materials">
                  查看客戶材料頁
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/25 bg-white/10 text-white hover:bg-white/15"
              >
                <Link href="/admin/leads">
                  返回報告工作台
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
