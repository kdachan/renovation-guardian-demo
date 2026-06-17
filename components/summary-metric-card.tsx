import { Card } from "@/components/ui/card";

type SummaryMetricCardProps = {
  title: string;
  value: string;
  description?: string;
};

export function SummaryMetricCard({
  title,
  value,
  description,
}: SummaryMetricCardProps) {
  return (
    <Card className="h-full bg-white p-6">
      <p className="text-sm font-semibold text-muted-foreground">{title}</p>
      <p className="mt-3 text-2xl font-extrabold tracking-normal text-foreground">
        {value}
      </p>
      {description ? (
        <p className="mt-3 text-sm leading-7 text-muted-foreground">{description}</p>
      ) : null}
    </Card>
  );
}
