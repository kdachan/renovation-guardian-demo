import Link from "next/link";
import { ArrowRight, FileSearch, ShieldCheck } from "lucide-react";

import { FeatureBadge } from "@/components/feature-badge";
import { Button } from "@/components/ui/button";

const features = [
  "源頭材料",
  "AI 顧問分析",
  "工程管治",
  "標準驗收",
  "家居護照",
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-white/70 px-4 py-2 text-sm font-semibold text-amber-900 shadow-sm">
            <ShieldCheck className="h-4 w-4" />
            站在屋主一邊的裝修顧問平台
          </div>
          <h1 className="max-w-4xl text-4xl font-extrabold leading-tight tracking-normal text-foreground sm:text-5xl lg:text-6xl">
            裝修不應該是一場賭博
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-9 text-muted-foreground sm:text-xl">
            我們站在屋主一邊，用源頭材料、顧問級把關、標準施工流程和智能驗收系統，令裝修變得透明、可預知、可追責。
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/start">
                開始示範流程
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/demo/materials">
                查看透明報價案例
                <FileSearch className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-[1.5rem] border border-white/80 bg-white/82 p-4 shadow-soft backdrop-blur">
            <div className="rounded-2xl bg-primary p-6 text-primary-foreground sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-amber-100">
                    Renovation Control Room
                  </p>
                  <h2 className="mt-3 text-2xl font-bold">480 呎兩房翻新</h2>
                </div>
                <span className="rounded-full bg-emerald-400/18 px-3 py-1 text-xs font-bold text-emerald-100">
                  風險可控
                </span>
              </div>
              <div className="mt-7 grid gap-3">
                {[
                  ["材料直供節省預估", "18%"],
                  ["高風險追加項", "3 項"],
                  ["目標入伙時間", "60 日"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex items-center justify-between rounded-xl bg-white/10 px-4 py-3"
                  >
                    <span className="text-sm text-white/72">{label}</span>
                    <span className="text-xl font-bold text-amber-100">{value}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid gap-3 p-3 sm:grid-cols-3">
              {["報價拆解", "工序追蹤", "驗收責任"].map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-border bg-muted/50 p-4 text-center text-sm font-bold"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 flex flex-wrap justify-center gap-3 border-y border-border/80 py-5">
        {features.map((feature) => (
          <FeatureBadge key={feature} label={feature} />
        ))}
      </div>
    </section>
  );
}
