"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  BadgeCheck,
  Camera,
  Check,
  ChevronRight,
  ClipboardCheck,
  FileText,
  Hammer,
  Home,
  ImageIcon,
  Layers3,
  Loader2,
  Menu,
  PackageCheck,
  Paintbrush,
  Ruler,
  ShieldCheck,
  Sparkles,
  Upload,
  UserRound,
  Video,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const appTabs = [
  { label: "首頁", icon: Home },
  { label: "設計", icon: Paintbrush },
  { label: "工程", icon: Hammer },
  { label: "護照", icon: BadgeCheck },
  { label: "我的", icon: UserRound },
];

// Replace these with real files under /public when the supplied assets are available.
// Example: "/app-demo/wafu-interior.jpg" and "/app-demo/walkthrough.mp4".
const INTERIOR_IMAGE_SRC = "/app-demo/wafu-interior-preview.png";
const WALKTHROUGH_VIDEO_SRC = "/app-demo/wafu-walkthrough.mp4";

const flow = [
  { title: "上傳空間", meaning: "收集高意向裝修需求" },
  { title: "設計方向", meaning: "把好奇轉化成具體需求" },
  { title: "AI 分析", meaning: "建立 AI 顧問感" },
  { title: "設計方案", meaning: "會員升級與分享入口" },
  { title: "方案預覽", meaning: "感受未來家的空間" },
  { title: "細節修改", meaning: "Plus / Pro 付費理由" },
  { title: "透明報價", meaning: "真材料資料形成可信估價" },
  { title: "預約需知", meaning: "興趣轉化成真實服務" },
  { title: "工程管治", meaning: "平台服務費核心價值" },
  { title: "驗收清單", meaning: "小白屋主也有標準" },
  { title: "家居護照", meaning: "保養維修長尾留存" },
];

const features = [
  ["開始設計", "上傳平面圖生成方案", Sparkles, "from-amber-300 to-orange-400", "start"],
  ["我的方案", "保存設計與估價", Layers3, "from-indigo-400 to-blue-500", "plans"],
  ["工程進度", "進度與付款節點", Hammer, "from-sky-400 to-cyan-500", "timeline"],
  ["驗收清單", "逐項檢查與返工", ClipboardCheck, "from-violet-400 to-purple-500", "inspection"],
  ["家居護照", "保養證書與維修", BadgeCheck, "from-rose-300 to-pink-500", "passport"],
  ["顧問服務", "付款前先看風險", ShieldCheck, "from-slate-500 to-indigo-700", "advisor"],
] as const;

const styleOptions = [
  "奶油風",
  "日系",
  "現代簡約",
  "侘寂",
  "輕奢",
  "現代中古風",
  "極簡主義風",
  "古典歐式風",
  "法式浪漫風",
  "鄉村風",
  "中古摩登風",
  "文藝復古風",
  "北歐風",
  "地中海風",
  "中南亞風",
  "兒童風",
];

const budgetOptions = [
  "HK$200,000 以下",
  "HK$200,000–300,000",
  "HK$300,000–400,000",
  "HK$400,000–500,000",
  "HK$500,000–700,000",
  "HK$700,000–1,000,000",
  "HK$1,000,000 以上",
  "自訂預算",
];

// Replace these mock visual descriptors with real image/video asset URLs later.
const designs = [
  ["A", "和風・基礎版", "HK$280,000–340,000", "簡化木紋、SPC 地板、基本收納", "28–38 日", "from-stone-100 via-amber-50 to-white"],
  ["B", "和風・平衡版", "HK$360,000–430,000", "木紋櫃門、無主燈、升級五金", "38–50 日", "from-slate-100 via-white to-stone-100"],
  ["C", "和風・升級版", "HK$460,000–580,000", "高級木皮、全牆收納、細節收口", "52–68 日", "from-zinc-100 via-stone-200 to-amber-50"],
] as const;

const designDetails: Record<string, { material: string; construction: string }> = {
  A: { material: "HK$96,000", construction: "HK$138,000" },
  B: { material: "HK$138,000", construction: "HK$172,000" },
  C: { material: "HK$196,000", construction: "HK$228,000" },
};

const designSourceCounts: Record<string, string> = {
  A: "18 項",
  B: "28 項",
  C: "36 項",
};

const editOptions = {
  地板: [
    ["SPC 地板", 0, 0, 0],
    ["木紋磚", 4800, 2200, 1],
    ["實木複合", 13800, 4200, 3],
  ],
  牆色: [
    ["奶油白", 0, 0, 0],
    ["米灰色", 1800, 600, 0],
    ["暖米色", 2200, 800, 0],
  ],
  櫃門: [
    ["淺木紋", 5200, 1200, 1],
    ["白橡木", 8000, 1800, 2],
    ["無把手平板", 3600, 1200, 1],
  ],
  燈光: [
    ["暖白燈", 0, 0, 0],
    ["間接燈槽", 8200, 6200, 2],
    ["餐廳吊燈", 3600, 1200, 1],
  ],
  梳化: [
    ["布藝", 0, 0, 0],
    ["皮革", 9800, 0, 1],
    ["模組式", 16800, 0, 2],
  ],
  收納: [
    ["標準", 0, 0, 0],
    ["加高", 9800, 4200, 3],
    ["全牆櫃", 28000, 12500, 8],
  ],
} as const;

const quoteRows = [
  ["預估總額", "HK$350,000"],
  ["源頭材料", "HK$118,000"],
  ["運輸及損耗", "HK$18,000"],
  ["施工人工", "HK$156,000"],
  ["平台管理及保障服務費", "HK$38,000"],
  ["風險預留", "HK$20,000"],
];

const nextStepOptions = [
  ["預約實地度尺", "確認尺寸、材料和施工可行性", Ruler],
  ["進入平台工程諮詢", "由顧問跟進工程管治與源頭材料方案", Hammer],
] as const;

const scheduleItems = [
  {
    name: "材料下單",
    calendarTitle: "材料送達",
    status: "已完成",
    start: "7/01",
    end: "7/03",
    completionDay: 3,
    inspection: "否",
    checks: "核對型號、數量、包裝狀態",
  },
  {
    name: "拆除",
    calendarTitle: "拆除完成",
    status: "已完成",
    start: "7/05",
    end: "7/05",
    completionDay: 5,
    inspection: "否",
    checks: "清場、保護、垃圾清運",
  },
  {
    name: "水電",
    calendarTitle: "水電定位確認",
    status: "已完成",
    start: "7/06",
    end: "7/08",
    completionDay: 8,
    inspection: "是",
    checks: "插座位置、電路標示、水壓測試",
  },
  {
    name: "泥水 / 防水",
    calendarTitle: "防水測試檢查",
    status: "待驗收",
    start: "7/12",
    end: "7/15",
    completionDay: 15,
    inspection: "是",
    checks: "地面斜水、滲水測試、牆角收口",
  },
  {
    name: "木工 / 訂製櫃",
    calendarTitle: "木工完成",
    status: "待開始",
    start: "7/16",
    end: "7/18",
    completionDay: 18,
    inspection: "是",
    checks: "櫃門水平、門縫、五金型號",
  },
  {
    name: "油漆",
    calendarTitle: "油漆完成",
    status: "待開始",
    start: "7/21",
    end: "7/23",
    completionDay: 23,
    inspection: "是",
    checks: "牆身平整、色差、收口",
  },
  {
    name: "安裝",
    calendarTitle: "安裝完成",
    status: "待開始",
    start: "7/25",
    end: "7/27",
    completionDay: 27,
    inspection: "是",
    checks: "燈具、五金、衛浴、櫃體安裝",
  },
  {
    name: "分區驗收",
    calendarTitle: "分區驗收",
    status: "待驗收",
    start: "7/29",
    end: "7/29",
    completionDay: 29,
    inspection: "是",
    checks: "牆身收口、地台水平、門框邊位",
  },
  {
    name: "尾期驗收",
    calendarTitle: "尾期整理",
    status: "待驗收",
    start: "7/31",
    end: "7/31",
    completionDay: 31,
    inspection: "是",
    checks: "相片紀錄、缺陷跟進、尾款建議",
  },
];

const calendarEvents = scheduleItems.reduce<Record<number, typeof scheduleItems>>((acc, item) => {
  acc[item.completionDay] = [...(acc[item.completionDay] ?? []), item];
  return acc;
}, {});

const inspectionSections = [
  {
    title: "水電驗收",
    date: "2026/07/15",
    items: ["插座位置是否正確", "電路標示是否完成", "水壓測試是否正常"],
  },
  {
    title: "木工驗收",
    date: "2026/07/29",
    items: ["櫃門是否平整", "門縫是否一致", "抽屜是否順滑", "五金是否與報價一致"],
  },
  {
    title: "分區驗收",
    date: "2026/07/31",
    items: ["牆身收口", "地台水平", "門框邊位", "相片紀錄"],
  },
];

const passport = [
  ["地板", "RG-SPC-2201", "2026-09-20", "2028-09-19"],
  ["櫃板", "FS-CAB-Cream", "2026-09-18", "2028-09-17"],
  ["五金", "Soft-close 110", "2026-09-18", "2028-09-17"],
  ["燈具", "Linear LED", "2026-09-22", "2027-09-21"],
  ["衛浴", "Compact Vanity", "2026-09-23", "2028-09-22"],
];

function InteriorAsset({ label, compact = false }: { label: string; compact?: boolean }) {
  return (
    <div className={cn("relative overflow-hidden rounded-[28px] bg-stone-100 shadow-inner", compact ? "h-40" : "h-64")}>
      {INTERIOR_IMAGE_SRC ? (
        <Image src={INTERIOR_IMAGE_SRC} alt={label} fill sizes="430px" className="object-cover" />
      ) : (
        <div className="flex h-full flex-col justify-between bg-gradient-to-br from-stone-200 via-stone-50 to-amber-100 p-4">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-white/85 px-3 py-1 text-[11px] font-black text-indigo-950">{label}</span>
            <ImageIcon className="h-5 w-5 text-indigo-950/55" />
          </div>
          <div className="rounded-2xl bg-white/75 p-3 text-xs font-black leading-5 text-indigo-950 shadow-sm">
            室內設計圖片接入位置
          </div>
        </div>
      )}
    </div>
  );
}

function WalkthroughVideo() {
  return (
    <div className="rounded-[26px] bg-indigo-950 p-4 text-white">
      {WALKTHROUGH_VIDEO_SRC ? (
        <video src={WALKTHROUGH_VIDEO_SRC} controls poster={INTERIOR_IMAGE_SRC || undefined} className="aspect-video w-full rounded-2xl bg-black object-cover" />
      ) : (
        <div className="flex aspect-video flex-col justify-between rounded-2xl bg-black/25 p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-amber-200">影片接入位置</span>
            <Video className="h-5 w-5 text-white/65" />
          </div>
          <p className="text-sm font-black">方案預覽影片可在此替換成實際 walkthrough 檔案</p>
        </div>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        {["客廳視角", "睡房視角", "收納動線"].map((item) => (
          <span key={item} className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-black text-amber-100">{item}</span>
        ))}
      </div>
    </div>
  );
}

function AppHeader({ title, onBack, inFlow }: { title: string; onBack?: () => void; inFlow?: boolean }) {
  return (
    <div className="flex items-center justify-between px-5 pb-3 pt-5">
      <div className="flex items-center gap-3">
        {inFlow ? (
          <button onClick={onBack} className="grid h-10 w-10 place-items-center rounded-full bg-white/85 text-indigo-950 shadow-sm">
            <ArrowLeft className="h-4 w-4" />
          </button>
        ) : (
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-indigo-950 text-amber-200 shadow-lg shadow-indigo-950/20">
            <ShieldCheck className="h-5 w-5" />
          </div>
        )}
        <div>
          <p className="text-[11px] font-black uppercase tracking-[0.18em] text-amber-700">Renovation Guardian</p>
          <h1 className="text-lg font-black tracking-normal text-indigo-950">{title}</h1>
        </div>
      </div>
      <button className="grid h-10 w-10 place-items-center rounded-full bg-white/85 text-indigo-950 shadow-sm">
        <Menu className="h-4 w-4" />
      </button>
    </div>
  );
}

function BottomTabs() {
  return (
    <div className="absolute inset-x-3 bottom-3 rounded-[24px] border border-white/70 bg-white/90 p-2 shadow-2xl shadow-indigo-950/12 backdrop-blur">
      <div className="grid grid-cols-5 gap-1">
        {appTabs.map((item, index) => (
          <button key={item.label} className={cn("flex flex-col items-center gap-1 rounded-2xl px-1 py-2 text-[11px] font-black", index === 0 ? "bg-indigo-950 text-white" : "text-slate-500")}>
            <item.icon className="h-4 w-4" />
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function AppDemoPage() {
  const [mode, setMode] = useState<"home" | "flow">("home");
  const [step, setStep] = useState(0);
  const [floorPlan, setFloorPlan] = useState("");
  const [style, setStyle] = useState("奶油風");
  const [height, setHeight] = useState("2.75m");
  const [budget, setBudget] = useState("HK$300,000–400,000");
  const [customBudget, setCustomBudget] = useState("");
  const [needs, setNeeds] = useState(["收納多", "在家工作"]);
  const [selectedId, setSelectedId] = useState("B");
  const [editTab, setEditTab] = useState<keyof typeof editOptions>("地板");
  const [edit, setEdit] = useState({ name: "尚未修改", material: 0, construction: 0, days: 0 });
  const [nextAction, setNextAction] = useState("");
  const [selectedDate, setSelectedDate] = useState(15);
  const [checks, setChecks] = useState<Record<string, "pass" | "fail" | "check">>({
    "櫃門是否平整": "pass",
    "門縫是否一致": "check",
    "抽屜是否順滑": "pass",
    "封邊是否完整": "check",
    "五金是否與報價一致": "pass",
    "是否有崩邊": "fail",
    "是否有相片紀錄": "check",
  });

  const selected = useMemo(() => designs.find(([id]) => id === selectedId) ?? designs[1], [selectedId]);
  const [id, title, , , leadTime] = selected;
  const details = designDetails[id];
  const progress = Math.round(((step + 1) / flow.length) * 100);

  function start(target = 0) {
    setMode("flow");
    setStep(target);
  }

  function back() {
    if (step === 0) setMode("home");
    else setStep((value) => value - 1);
  }

  function next() {
    setStep((value) => Math.min(value + 1, flow.length - 1));
  }

  function feature(action: string) {
    if (action === "start") start(0);
    else if (action === "plans") start(3);
    else if (action === "timeline") start(8);
    else if (action === "inspection") start(9);
    else if (action === "passport") start(10);
    else if (action === "advisor") window.location.href = "/services";
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-[radial-gradient(circle_at_top,#f7d68f_0,#f5efe4_34%,#e9edff_72%,#f7f4ef_100%)] px-3 py-4 sm:px-6 sm:py-8">
      <div className="mx-auto w-full max-w-[430px]">
        <div className="relative min-h-[860px] overflow-hidden rounded-[38px] border border-white/70 bg-[#f7f3ea] shadow-2xl shadow-indigo-950/20">
          {mode === "home" ? (
            <>
              <AppHeader title="裝修護航" />
              <div className="px-5 pb-28">
                <section className="relative overflow-hidden rounded-[32px] bg-indigo-950 p-5 text-white shadow-2xl shadow-indigo-950/20">
                  <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-amber-300/30 blur-2xl" />
                  <p className="text-sm font-black text-amber-200">屋主裝修顧問 App</p>
                  <h2 className="mt-3 whitespace-nowrap text-[28px] font-black leading-tight tracking-normal">裝修不應該是一場賭博</h2>
                  <p className="mt-3 text-sm font-semibold leading-6 text-white/68">設計、估價、工程管治、驗收與家居護照，一個 app 看清楚。</p>
                </section>

                <section className="mt-4 grid grid-cols-2 gap-3">
                  {features.map(([title, desc, Icon, accent, action]) => (
                    <button key={title} onClick={() => feature(action)} className="rounded-[22px] bg-white p-3 text-left shadow-lg shadow-indigo-950/6 transition active:scale-[0.98]">
                      <div className={cn("grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-lg", accent)}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-3 text-sm font-black tracking-normal text-indigo-950">{title}</h3>
                      <p className="mt-1 text-xs font-bold leading-5 text-slate-500">{desc}</p>
                    </button>
                  ))}
                </section>
              </div>
              <BottomTabs />
            </>
          ) : (
            <>
              <AppHeader title={flow[step].title} inFlow onBack={back} />
              <div className="px-5 pb-28">
                <div className="mb-4 flex items-center gap-3">
                  <div className="h-2 flex-1 rounded-full bg-indigo-100">
                    <div className="h-2 rounded-full bg-indigo-950 transition-all" style={{ width: `${progress}%` }} />
                  </div>
                  <span className="text-xs font-black text-slate-500">{step + 1}/{flow.length}</span>
                </div>

                <div className="mb-4 rounded-2xl bg-indigo-950 px-4 py-3 text-white">
                  <p className="text-[11px] font-black uppercase tracking-[0.16em] text-amber-200">商業意義</p>
                  <p className="mt-1 text-sm font-black">{flow[step].meaning}</p>
                </div>

                {step === 0 ? (
                  <ScreenCard title="上傳你的空間資料">
                    <p className="text-sm font-bold leading-6 text-slate-500">先上傳平面圖，AI 會根據格局開始生成設計方向。</p>
                    <UploadBox title="平面圖" value={floorPlan} setValue={setFloorPlan} required />
                    <PrimaryButton disabled={!floorPlan} onClick={next}>下一步</PrimaryButton>
                  </ScreenCard>
                ) : null}

                {step === 1 ? (
                  <ScreenCard title="告訴 AI 你的設計方向">
                    <Select label="風格" value={style} setValue={setStyle} options={styleOptions} />
                    <Field label="樓高" value={height} setValue={setHeight} />
                    <Select label="預算" value={budget} setValue={setBudget} options={budgetOptions} />
                    {budget === "自訂預算" ? <Field label="自訂預算金額" value={customBudget} setValue={setCustomBudget} /> : null}
                    <div>
                      <p className="text-sm font-black text-indigo-950">家庭需要</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {["收納多", "小朋友", "寵物", "長者", "在家工作"].map((item) => (
                          <button key={item} onClick={() => setNeeds((v) => v.includes(item) ? v.filter((x) => x !== item) : [...v, item])} className={cn("rounded-full px-3 py-2 text-xs font-black", needs.includes(item) ? "bg-indigo-950 text-white" : "bg-indigo-50 text-indigo-950")}>{item}</button>
                        ))}
                      </div>
                    </div>
                    <PrimaryButton onClick={next}>開始 AI 空間分析</PrimaryButton>
                  </ScreenCard>
                ) : null}

                {step === 2 ? (
                  <ScreenCard title="AI 正在生成你的家" center>
                    <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-indigo-950 text-amber-200"><Loader2 className="h-10 w-10 animate-spin" /></div>
                    {["分析平面圖格局", "識別客廳、主人房、睡房、廚房、浴室", "配對風格方向", "模擬源頭材料組合", "生成設計方案"].map((item) => (
                      <div key={item} className="flex items-center gap-3 rounded-2xl bg-indigo-50 p-3"><Check className="h-4 w-4 text-emerald-700" /><span className="text-sm font-black text-indigo-950">{item}</span></div>
                    ))}
                    <PrimaryButton onClick={next}>查看設計方案</PrimaryButton>
                  </ScreenCard>
                ) : null}

                {step === 3 ? (
                  <ScreenCard title="AI 已生成 3 個和風方案">
                    {designs.map(([dId, dTitle, dTotal, dSources, dLead]) => (
                      <button key={dId} onClick={() => { setSelectedId(dId); setStep(4); }} className="overflow-hidden rounded-[26px] bg-white text-left shadow-lg shadow-indigo-950/6">
                        <InteriorAsset label={`方案 ${dId} 和風室內預覽`} compact />
                        <div className="p-4">
                          <h3 className="font-black text-indigo-950">方案 {dId}：{dTitle}</h3>
                          <p className="mt-2 text-xs font-bold leading-5 text-slate-500">{dSources}</p>
                          <div className="mt-3 grid grid-cols-2 gap-2 text-[11px] font-black">
                            <MiniStat label="預估預算" value={dTotal} />
                            <MiniStat label="工期 / 交期" value={dLead} />
                          </div>
                        </div>
                      </button>
                    ))}
                  </ScreenCard>
                ) : null}

                {step === 4 ? (
                  <ScreenCard title={`方案 ${id}：${title}`}>
                    <InteriorAsset label="和風方案真實預覽圖" />
                    <WalkthroughVideo />
                    <div className="grid grid-cols-2 gap-2">
                      <MiniStat label="材料成本" value={details.material} />
                      <MiniStat label="施工成本" value={details.construction} />
                      <MiniStat label="源頭材料" value={designSourceCounts[id]} />
                      <MiniStat label="預估工期" value={leadTime} />
                    </div>
                    <div>
                      <PrimaryButton onClick={() => setStep(5)}>3D細節修改</PrimaryButton>
                      <p className="mt-2 text-center text-xs font-bold text-slate-500">可調整地板、櫃門、燈光、收納與材質</p>
                    </div>
                  </ScreenCard>
                ) : null}

                {step === 5 ? (
                  <ScreenCard title="編輯設計細節">
                    <div className="flex gap-2 overflow-x-auto pb-1">
                      {Object.keys(editOptions).map((tab) => <button key={tab} onClick={() => setEditTab(tab as keyof typeof editOptions)} className={cn("shrink-0 rounded-full px-3 py-2 text-xs font-black", editTab === tab ? "bg-indigo-950 text-white" : "bg-indigo-50 text-indigo-950")}>{tab}</button>)}
                    </div>
                    <div className="grid gap-2">
                      {editOptions[editTab].map(([name, material, construction, days]) => <button key={name} onClick={() => setEdit({ name: `${editTab}：${name}`, material, construction, days })} className="rounded-2xl bg-indigo-50 p-3 text-left text-sm font-black text-indigo-950">{name}</button>)}
                    </div>
                    <div className="rounded-[24px] bg-indigo-950 p-4 text-white">
                      <p className="text-xs font-black text-amber-200">已套用到方案</p>
                      <p className="mt-1 text-sm font-black leading-6">
                        目前設定：{edit.name === "尚未修改" ? "淺木日系" : edit.name} / 材料 +HK${edit.material.toLocaleString()} / 施工 +{edit.days} 日
                      </p>
                      <div className="mt-3 grid grid-cols-3 gap-2 text-[11px] font-black text-white/75">
                        <span>材料 +HK${edit.material.toLocaleString()}</span><span>施工 +HK${edit.construction.toLocaleString()}</span><span>工期 +{edit.days} 日</span>
                      </div>
                    </div>
                    <PrimaryButton onClick={() => setStep(6)}>查看透明報價</PrimaryButton>
                  </ScreenCard>
                ) : null}

                {step === 6 ? (
                  <ScreenCard title="透明報價預覽">
                    <div className="overflow-hidden rounded-[26px] bg-white shadow-lg shadow-indigo-950/6">
                      {quoteRows.map(([label, value], index) => <div key={label} className={cn("flex items-center justify-between px-4 py-3", index === 0 ? "bg-indigo-950 text-white" : "border-b border-indigo-50 text-indigo-950")}><span className="font-black">{label}</span><span className="font-black">{value}</span></div>)}
                    </div>
                    <div className="rounded-2xl bg-amber-100 p-4 text-sm font-black leading-6 text-amber-950">Free 不提供報價。Plus / Pro 可查看初步估價。正式報價必須實地度尺與施工可行性確認。</div>
                    <PrimaryButton onClick={() => setStep(7)}>預約師傅實地度尺</PrimaryButton>
                  </ScreenCard>
                ) : null}

                {step === 7 ? (
                  <ScreenCard title="預約需知">
                    <div className="rounded-[26px] bg-white p-4 shadow-lg shadow-indigo-950/6">
                      <h3 className="font-black text-indigo-950">預約需知</h3>
                      <div className="mt-3 space-y-2 text-sm font-bold leading-6 text-slate-600">
                        <p>實地度尺服務費：HK$1,500 起</p>
                        <p>如日後經平台正式落實裝修，該金額可於工程費中回贈或扣回。</p>
                        <p>師傅會到場核實尺寸、現場條件、水電位置、收口限制及施工可行性。</p>
                        <p>顧問會協助講解裝修細節、潛在風險及後續報價需要確認的項目。</p>
                        <p>目的不是即時推銷，而是令報價和施工建議更準確，減少後續爭議與追加項目。</p>
                      </div>
                    </div>
                    {nextStepOptions.map(([name, desc, Icon]) => <button key={name} onClick={() => setNextAction(name)} className={cn("rounded-[24px] p-4 text-left shadow-lg shadow-indigo-950/6", nextAction === name ? "bg-indigo-950 text-white" : "bg-white text-indigo-950")}><Icon className="h-5 w-5" /><p className="mt-3 font-black">{name}</p><p className={cn("mt-1 text-xs font-bold leading-5", nextAction === name ? "text-white/65" : "text-slate-500")}>{desc}</p></button>)}
                    {nextAction ? <div className="rounded-2xl bg-emerald-100 p-4 text-sm font-black text-emerald-950">已建立下一步：顧問將確認尺寸、材料和施工可行性。</div> : null}
                    <PrimaryButton onClick={() => setStep(8)}>查看工程管治流程</PrimaryButton>
                  </ScreenCard>
                ) : null}

                {step === 8 ? (
                  <ScreenCard title="2026 年 7 月工程日曆">
                    <div className="rounded-[26px] bg-white p-3 shadow-lg shadow-indigo-950/6">
                      <div className="grid grid-cols-7 gap-1 pb-2 text-center text-[11px] font-black text-slate-500">
                        {["一", "二", "三", "四", "五", "六", "日"].map((day) => <span key={day}>{day}</span>)}
                      </div>
                      <div className="grid grid-cols-7 gap-1">
                        {[null, null, ...Array.from({ length: 31 }, (_, index) => index + 1)].map((date, index) => {
                          const events = date ? calendarEvents[date] ?? [] : [];
                          return (
                            <button
                              key={`${date ?? "blank"}-${index}`}
                              disabled={!date}
                              onClick={() => date && setSelectedDate(date)}
                              className={cn(
                                "min-h-[64px] rounded-xl p-1 text-left align-top text-[10px]",
                                date ? "bg-indigo-50 text-indigo-950" : "bg-transparent",
                                date === selectedDate ? "ring-2 ring-indigo-950" : "",
                              )}
                            >
                              {date ? <span className="font-black">{date}</span> : null}
                              <div className="mt-1 space-y-1">
                                {events.slice(0, 2).map((event) => (
                                  <span
                                    key={event.name}
                                    className={cn(
                                      "block truncate rounded-md px-1 py-0.5 font-black",
                                      event.status === "已完成"
                                        ? "bg-emerald-100 text-emerald-800"
                                        : event.status === "進行中"
                                          ? "bg-amber-100 text-amber-800"
                                          : event.status === "待驗收"
                                            ? "bg-violet-100 text-violet-800"
                                            : "bg-white text-slate-600",
                                    )}
                                  >
                                    {event.calendarTitle}
                                  </span>
                                ))}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    <div className="rounded-[24px] bg-indigo-950 p-4 text-white">
                      <p className="text-xs font-black text-amber-200">7/{selectedDate} 工程詳情</p>
                      {(calendarEvents[selectedDate] ?? []).length ? (calendarEvents[selectedDate] ?? []).map((event) => (
                        <div key={event.name} className="mt-3 rounded-2xl bg-white/10 p-3">
                          <div className="flex items-center justify-between gap-3">
                            <span className="font-black">{event.calendarTitle}</span>
                            <span className="rounded-full bg-white/10 px-2 py-1 text-[11px] font-black text-amber-100">{event.status}</span>
                          </div>
                          <div className="mt-3 grid grid-cols-2 gap-2 text-[11px] font-bold leading-5 text-white/72">
                            <span>工序名稱：{event.name}</span>
                            <span>是否驗收：{event.inspection}</span>
                            <span>開始：{event.start}</span>
                            <span>完結：{event.end}</span>
                          </div>
                          <p className="mt-3 text-xs font-bold leading-5 text-white/72">需檢查：{event.checks}</p>
                        </div>
                      )) : (
                        <div className="mt-3 rounded-2xl bg-white/10 p-3">
                          <p className="font-black">暫無工程安排</p>
                          <p className="mt-2 text-xs font-bold leading-5 text-white/65">選擇有標籤的日期，可查看工序、完成日與驗收事項。</p>
                        </div>
                      )}
                      <p className="mt-3 text-xs font-bold leading-5 text-white/65">付款、送貨和驗收節點會跟日曆同步，屋主一眼知道哪天要檢查。</p>
                    </div>
                    <PrimaryButton onClick={() => setStep(9)}>查看驗收清單</PrimaryButton>
                  </ScreenCard>
                ) : null}

                {step === 9 ? (
                  <ScreenCard title="驗收清單">
                    <div className="rounded-2xl bg-indigo-950 p-4 text-sm font-black leading-6 text-white">未通過項目會形成返工紀錄，未建議放尾款。</div>
                    {inspectionSections.map((section) => (
                      <div key={section.title} className="rounded-[26px] bg-white p-4 shadow-lg shadow-indigo-950/6">
                        <div className="mb-3 flex items-center justify-between gap-3">
                          <div>
                            <p className="font-black text-indigo-950">{section.title}</p>
                            <p className="text-xs font-bold text-slate-500">{section.date}</p>
                          </div>
                          <span className="rounded-full bg-violet-100 px-2 py-1 text-[11px] font-black text-violet-800">待驗收</span>
                        </div>
                        <div className="space-y-2">
                          {section.items.map((item) => {
                            const value = checks[item] ?? "check";
                            return (
                              <div key={item} className="flex items-center justify-between rounded-2xl bg-indigo-50 p-3">
                                <p className="text-sm font-black text-indigo-950">{item}</p>
                                <div className="flex gap-1">
                                  {[
                                    ["pass", Check],
                                    ["fail", X],
                                    ["check", Camera],
                                  ].map(([state, Icon]) => (
                                    <button
                                      key={String(state)}
                                      onClick={() => setChecks((v) => ({ ...v, [item]: state as "pass" | "fail" | "check" }))}
                                      className={cn("grid h-8 w-8 place-items-center rounded-full", value === state ? "bg-indigo-950 text-white" : "bg-white text-indigo-950")}
                                    >
                                      <Icon className="h-4 w-4" />
                                    </button>
                                  ))}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                    <PrimaryButton onClick={() => setStep(10)}>查看家居護照</PrimaryButton>
                  </ScreenCard>
                ) : null}

                {step === 10 ? (
                  <ScreenCard title="家居護照與維修流程">
                    {passport.map(([name, model, install, warranty]) => <div key={name} className="rounded-[24px] bg-white p-4 shadow-lg shadow-indigo-950/6"><div className="flex items-start justify-between"><div><p className="font-black text-indigo-950">{name}</p><p className="text-xs font-bold text-slate-500">{model}</p></div><PackageCheck className="h-5 w-5 text-amber-600" /></div><p className="mt-3 text-xs font-bold leading-5 text-slate-500">安裝：{install}<br />保養至：{warranty}<br />證書狀態：已存證書<br />保養指引：每 6 個月檢查一次</p></div>)}
                    <div className="rounded-[26px] bg-indigo-950 p-5 text-white">
                      <p className="text-xs font-black text-amber-200">浴室櫃門鉸鬆動</p>
                      <div className="mt-4 grid gap-2">{["查看型號", "確認保養期", "提交維修申請", "平台安排供應商 / 維修方跟進"].map((item, index) => <div key={item} className="rounded-2xl bg-white/10 p-3 text-sm font-black">0{index + 1} · {item}</div>)}</div>
                    </div>
                    <div className="grid gap-2">
                      <Button asChild><Link href="/demo/mall-partner">商場老闆合作方案</Link></Button>
                      <Button asChild variant="outline"><Link href="/demo/materials">為什麼要先去佛山</Link></Button>
                      <Button asChild variant="outline"><Link href="/demo">回到 Demo 首頁</Link></Button>
                    </div>
                  </ScreenCard>
                ) : null}
              </div>
            </>
          )}
        </div>
      </div>
    </main>
  );
}

function ScreenCard({ title, children, center }: { title: string; children: React.ReactNode; center?: boolean }) {
  return <section className={cn("space-y-4", center ? "text-center" : "")}><h2 className="text-2xl font-black tracking-normal text-indigo-950">{title}</h2>{children}</section>;
}

function UploadBox({ title, value, setValue, required }: { title: string; value: string; setValue: (value: string) => void; required?: boolean }) {
  return (
    <label className="block rounded-[26px] border border-dashed border-indigo-300 bg-white p-4 shadow-lg shadow-indigo-950/6">
      <input type="file" className="hidden" onChange={(event) => { const file = event.target.files?.[0]; if (file) setValue(file.name); }} />
      <div className="flex items-start justify-between">
        <div className="grid h-11 w-11 place-items-center rounded-2xl bg-indigo-950 text-amber-200"><FileText className="h-5 w-5" /></div>
        {required ? <span className="rounded-full bg-amber-100 px-2 py-1 text-[11px] font-black text-amber-800">必須</span> : null}
      </div>
      <p className="mt-4 font-black text-indigo-950">{title}</p>
      <p className="mt-1 min-h-5 text-xs font-bold text-emerald-700">{value || "尚未選擇 mock 文件"}</p>
      <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-2 text-xs font-black text-indigo-950"><Upload className="h-4 w-4" />選擇文件</p>
    </label>
  );
}

function Select({ label, value, setValue, options }: { label: string; value: string; setValue: (value: string) => void; options: string[] }) {
  return <label className="block"><span className="text-sm font-black text-indigo-950">{label}</span><select value={value} onChange={(e) => setValue(e.target.value)} className="mt-2 h-12 w-full rounded-2xl border-0 bg-indigo-50 px-4 text-sm font-black text-indigo-950 outline-none">{options.map((item) => <option key={item}>{item}</option>)}</select></label>;
}

function Field({ label, value, setValue }: { label: string; value: string; setValue: (value: string) => void }) {
  return <label className="block"><span className="text-sm font-black text-indigo-950">{label}</span><input value={value} onChange={(e) => setValue(e.target.value)} className="mt-2 h-12 w-full rounded-2xl border-0 bg-indigo-50 px-4 text-sm font-black text-indigo-950 outline-none" /></label>;
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return <div className="rounded-2xl bg-indigo-50 p-3"><p className="text-[11px] font-black text-slate-500">{label}</p><p className="mt-1 text-xs font-black text-indigo-950">{value}</p></div>;
}

function PrimaryButton({ children, onClick, disabled }: { children: React.ReactNode; onClick: () => void; disabled?: boolean }) {
  return <Button className="h-12 w-full rounded-2xl bg-indigo-950 text-white hover:bg-indigo-900" disabled={disabled} onClick={onClick}>{children}<ChevronRight className="h-4 w-4" /></Button>;
}
