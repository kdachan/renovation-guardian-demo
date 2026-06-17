import { CheckCheck } from "lucide-react";

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type SolutionCardProps = {
  title: string;
  text: string;
};

export function SolutionCard({ title, text }: SolutionCardProps) {
  return (
    <Card className="h-full border-emerald-950/10 bg-white">
      <CardHeader>
        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-950 text-amber-100">
          <CheckCheck className="h-5 w-5" />
        </div>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{text}</CardDescription>
      </CardHeader>
    </Card>
  );
}
