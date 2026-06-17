import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type ReportPreviewCardProps = {
  clientName: string;
  summary: string;
  href?: string;
};

export function ReportPreviewCard({
  clientName,
  summary,
  href = "/demo/report",
}: ReportPreviewCardProps) {
  return (
    <Card className="overflow-hidden bg-white">
      <div className="bg-primary p-6 text-primary-foreground">
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/12">
          <FileText className="h-6 w-6 text-amber-100" />
        </div>
        <p className="text-sm font-semibold text-amber-100">
          客戶前台預覽
        </p>
        <h2 className="mt-3 text-2xl font-bold tracking-normal">
          {clientName} 的顧問分析報告
        </h2>
      </div>
      <div className="p-6">
        <p className="text-sm font-semibold leading-7 text-muted-foreground">
          {summary}
        </p>
        <Button asChild className="mt-6">
          <Link href={href}>
            查看客戶報告
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </Card>
  );
}
