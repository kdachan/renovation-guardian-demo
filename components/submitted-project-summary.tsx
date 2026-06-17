import Link from "next/link";
import { ArrowRight, CheckCircle2, ClipboardCheck, FileText, PackageCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type SubmittedProjectSummaryProps = {
  name: string;
  location: string;
  propertyType: string;
  area: string;
  budgetRange: string;
  expectedStart: string;
  scopes: string[];
  advisorNeeds: string[];
  persistenceMode?: "supabase" | "demo";
  uploadWarning?: string;
  onReset: () => void;
};

export function SubmittedProjectSummary({
  name,
  location,
  propertyType,
  area,
  budgetRange,
  expectedStart,
  scopes,
  advisorNeeds,
  persistenceMode = "demo",
  uploadWarning,
  onReset,
}: SubmittedProjectSummaryProps) {
  return (
    <div className="mx-auto max-w-4xl py-12 sm:py-16">
      <Card className="overflow-hidden bg-white">
        <div className="bg-primary p-7 text-primary-foreground sm:p-9">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/12">
            <CheckCircle2 className="h-6 w-6 text-amber-100" />
          </div>
          <p className="text-sm font-semibold text-amber-100">
            已提交評估資料
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-normal sm:text-4xl">
            已收到你的裝修顧問評估資料
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/72">
            {persistenceMode === "supabase"
              ? "資料已提交到 Supabase leads，顧問工作台可以讀取此個案。"
              : "目前為 demo 模式，資料尚未儲存到後台。"}
          </p>
          <p className="mt-4 max-w-2xl rounded-xl bg-white/10 p-4 text-sm font-semibold leading-7 text-amber-100">
            我們會先根據你的資料整理初步顧問分析，下一步會確認預算、材料方向、工程風險和是否需要驗收支援。
          </p>
          {uploadWarning ? (
            <p className="mt-4 max-w-2xl rounded-xl border border-amber-100/25 bg-white/10 p-4 text-sm font-semibold leading-7 text-amber-100">
              {uploadWarning}
            </p>
          ) : null}
        </div>

        <div className="grid gap-6 p-7 sm:p-9 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <h2 className="text-xl font-bold tracking-normal">個案摘要</h2>
            <div className="mt-5 grid gap-3">
              {[
                ["申請人", name],
                ["地區", location],
                ["物業類型", propertyType],
                ["實用面積", area ? `${area} 平方呎` : "未填寫"],
                ["預算範圍", budgetRange],
                ["預計開工", expectedStart],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex justify-between gap-4 rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm"
                >
                  <span className="font-semibold text-muted-foreground">
                    {label}
                  </span>
                  <span className="text-right font-bold">{value || "未填寫"}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold tracking-normal">
              顧問下一步建議
            </h2>
            <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50/75 p-5">
              <p className="text-sm font-bold leading-7 text-amber-950">
                我們會先根據你的資料整理初步顧問分析，下一步會確認預算、材料方向、工程風險和是否需要驗收支援。
              </p>
            </div>
            <div className="mt-5 grid gap-3 text-sm">
              <p className="font-semibold text-muted-foreground">裝修範圍</p>
              <p className="leading-7">{scopes.length ? scopes.join("、") : "未選擇"}</p>
              <p className="font-semibold text-muted-foreground">顧問需要</p>
              <p className="leading-7">
                {advisorNeeds.length ? advisorNeeds.join("、") : "未選擇"}
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-border bg-muted/25 p-7 sm:p-9">
          <p className="mb-4 text-sm font-semibold text-amber-700">
            建議查看的 Demo 頁面
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild>
              <Link href="/demo/report">
                <FileText className="h-4 w-4" />
                查看顧問報告
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/demo/materials">
                <PackageCheck className="h-4 w-4" />
                查看源頭材料
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/demo/inspection-passport">
                <ClipboardCheck className="h-4 w-4" />
                查看驗收清單與家居護照
              </Link>
            </Button>
            <Button type="button" variant="ghost" onClick={onReset}>
              重新填寫
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
