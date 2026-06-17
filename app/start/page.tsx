import { Suspense } from "react";

import { PageContainer } from "@/components/page-container";
import { StartLeadForm } from "@/components/start-lead-form";
import { Card } from "@/components/ui/card";

export default function StartPage() {
  return (
    <Suspense
      fallback={
        <PageContainer className="py-16">
          <Card className="bg-white p-8 text-center">
            <p className="text-sm font-bold text-muted-foreground">
              正在載入裝修評估表...
            </p>
          </Card>
        </PageContainer>
      }
    >
      <StartLeadForm />
    </Suspense>
  );
}
