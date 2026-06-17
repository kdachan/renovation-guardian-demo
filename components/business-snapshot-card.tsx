import { Card } from "@/components/ui/card";

type BusinessSnapshotCardProps = {
  label: string;
  value: string;
  description: string;
};

export function BusinessSnapshotCard({
  label,
  value,
  description,
}: BusinessSnapshotCardProps) {
  return (
    <Card className="bg-white p-6">
      <p className="text-sm font-semibold text-muted-foreground">{label}</p>
      <p className="mt-3 text-2xl font-extrabold tracking-normal text-foreground">
        {value}
      </p>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">
        {description}
      </p>
    </Card>
  );
}
