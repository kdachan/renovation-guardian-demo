import Link from "next/link";
import { ArrowRight, ClipboardCheck, MapPin, Timer } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const caseItems = [
  ["地區", "香港九龍"],
  ["風格", "現代奶油風"],
  ["預算", "HK$380,000"],
  ["目標", "60 日內入伙"],
];

export function DemoCaseCard() {
  return (
    <Card className="overflow-hidden bg-white">
      <div className="grid gap-0 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="bg-primary p-7 text-primary-foreground sm:p-9">
          <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-xl bg-white/12">
            <MapPin className="h-6 w-6 text-amber-100" />
          </div>
          <p className="text-sm font-semibold text-amber-100">示範個案</p>
          <h3 className="mt-3 text-3xl font-bold tracking-normal">
            480 呎兩房全屋翻新
          </h3>
          <p className="mt-4 leading-8 text-white/76">
            用一個完整、可點擊的屋主流程展示平台如何把裝修決策、報價、工期和責任變得可追蹤。
          </p>
        </div>
        <div className="p-7 sm:p-9">
          <div className="grid gap-3 sm:grid-cols-2">
            {caseItems.map(([label, value]) => (
              <div key={label} className="rounded-xl border border-border bg-muted/40 p-4">
                <p className="text-xs font-semibold text-muted-foreground">{label}</p>
                <p className="mt-2 text-lg font-bold text-foreground">{value}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50/72 p-5">
            <div className="flex gap-3">
              <ClipboardCheck className="mt-1 h-5 w-5 shrink-0 text-amber-800" />
              <p className="text-sm leading-7 text-amber-950">
                平台將生成：顧問報告、源頭材料方案、透明報價、工程管治時間線、驗收清單、家居護照
              </p>
            </div>
          </div>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button asChild size="lg">
              <Link href="/start">
                進入示範個案
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <div className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
              <Timer className="h-4 w-4 text-amber-700" />
              Demo 只使用 mock data
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
