import { AlertTriangle } from "lucide-react";

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type PainPointCardProps = {
  title: string;
  text: string;
};

export function PainPointCard({ title, text }: PainPointCardProps) {
  return (
    <Card className="h-full border-red-950/10 bg-white/92">
      <CardHeader>
        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-900">
          <AlertTriangle className="h-5 w-5" />
        </div>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{text}</CardDescription>
      </CardHeader>
    </Card>
  );
}
