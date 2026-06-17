import { RefreshCw, Sparkles, Wand2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type AiAssistPanelProps = {
  draft: string;
};

export function AiAssistPanel({ draft }: AiAssistPanelProps) {
  return (
    <Card className="bg-primary p-6 text-primary-foreground">
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/12">
        <Sparkles className="h-6 w-6 text-amber-100" />
      </div>
      <p className="text-sm font-semibold text-amber-100">AI 顧問草稿</p>
      <h2 className="mt-3 text-2xl font-bold tracking-normal">
        半自動整理顧問觀點
      </h2>
      <p className="mt-4 text-sm leading-7 text-white/72">{draft}</p>
      <div className="mt-6 grid gap-3">
        <Button type="button" variant="secondary">
          <Wand2 className="h-4 w-4" />
          生成草稿 mock
        </Button>
        <Button
          type="button"
          variant="outline"
          className="border-white/25 bg-white/10 text-white hover:bg-white/15"
        >
          <RefreshCw className="h-4 w-4" />
          重整風險提示 mock
        </Button>
        <Button
          type="button"
          variant="outline"
          className="border-white/25 bg-white/10 text-white hover:bg-white/15"
        >
          <Sparkles className="h-4 w-4" />
          優化材料策略 mock
        </Button>
      </div>
      <p className="mt-5 border-t border-white/15 pt-5 text-xs leading-6 text-white/62">
        目前為 mock AI 顧問草稿，尚未接入正式 AI API。
      </p>
    </Card>
  );
}
