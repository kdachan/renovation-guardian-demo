import { Card } from "@/components/ui/card";

type JourneyStepCardProps = {
  step: string;
  title: string;
  description: string;
};

export function JourneyStepCard({
  step,
  title,
  description,
}: JourneyStepCardProps) {
  return (
    <Card className="h-full bg-white p-5">
      <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-sm font-extrabold text-primary-foreground">
        {step}
      </div>
      <h3 className="text-lg font-bold tracking-normal">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">{description}</p>
    </Card>
  );
}
