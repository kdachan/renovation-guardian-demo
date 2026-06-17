import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type StartFormSectionProps = {
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
};

export function StartFormSection({
  title,
  description,
  children,
  className,
}: StartFormSectionProps) {
  return (
    <Card className={cn("bg-white p-6 sm:p-7", className)}>
      <div className="mb-6">
        <h2 className="text-xl font-bold tracking-normal">{title}</h2>
        {description ? (
          <p className="mt-2 text-sm leading-7 text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
      {children}
    </Card>
  );
}
