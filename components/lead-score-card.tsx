import { Card } from "@/components/ui/card";

type LeadScoreCardProps = {
  score: number;
  label?: string;
};

export function LeadScoreCard({ score, label = "Lead score" }: LeadScoreCardProps) {
  const tone =
    score >= 85
      ? "text-emerald-900 bg-emerald-50 border-emerald-200"
      : score >= 70
        ? "text-amber-900 bg-amber-50 border-amber-200"
        : "text-slate-700 bg-slate-50 border-slate-200";

  return (
    <Card className={`border p-5 ${tone}`}>
      <p className="text-xs font-semibold opacity-75">{label}</p>
      <p className="mt-2 text-4xl font-extrabold tracking-normal">{score}</p>
      <p className="mt-2 text-xs font-semibold opacity-75">Mock 評分</p>
    </Card>
  );
}
