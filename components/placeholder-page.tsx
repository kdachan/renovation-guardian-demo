import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { PageContainer } from "@/components/page-container";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type PlaceholderPageProps = {
  title: string;
  text: string;
};

export function PlaceholderPage({ title, text }: PlaceholderPageProps) {
  return (
    <PageContainer className="py-14 sm:py-20">
      <Card className="mx-auto max-w-3xl bg-white p-8 sm:p-10">
        <p className="mb-3 text-sm font-semibold text-amber-700">Demo Placeholder</p>
        <h1 className="text-3xl font-bold tracking-normal sm:text-4xl">{title}</h1>
        <p className="mt-5 text-base leading-8 text-muted-foreground sm:text-lg">
          {text}
        </p>
        <Button asChild className="mt-8" variant="outline">
          <Link href="/">
            <ArrowLeft className="h-4 w-4" />
            返回首頁
          </Link>
        </Button>
      </Card>
    </PageContainer>
  );
}
