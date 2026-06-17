import {
  BadgeCheck,
  FileCheck2,
  PackageCheck,
  ShieldCheck,
  Truck,
  Wrench,
} from "lucide-react";

import { AdminMaterial } from "@/components/admin-material-card";
import { MaterialStatusBadge } from "@/components/material-status-badge";
import { Card } from "@/components/ui/card";

type MaterialDetailPreviewProps = {
  material: AdminMaterial;
};

function ListBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <p className="mb-3 text-sm font-bold">{title}</p>
      <div className="grid gap-2">
        {items.map((item) => (
          <div key={item} className="rounded-lg bg-muted/45 px-3 py-2 text-sm font-semibold">
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}

export function MaterialDetailPreview({ material }: MaterialDetailPreviewProps) {
  return (
    <Card className="bg-white p-6 lg:sticky lg:top-24">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-amber-700">
            Material detail preview
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-normal">{material.name}</h2>
          <p className="mt-2 text-sm font-semibold text-muted-foreground">
            {material.supplier} / {material.originCity}
          </p>
        </div>
        <MaterialStatusBadge status={material.platformStatus} />
      </div>

      <div className="mt-6 flex aspect-[4/3] items-center justify-center rounded-2xl border border-border bg-muted/45">
        <div className="text-center">
          <PackageCheck className="mx-auto h-10 w-10 text-amber-700" />
          <p className="mt-3 text-sm font-bold text-muted-foreground">
            Product image placeholder
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-4">
        <section className="rounded-xl border border-amber-200 bg-amber-50/75 p-4">
          <div className="mb-3 flex items-center gap-2 text-sm font-bold text-amber-950">
            <BadgeCheck className="h-4 w-4" />
            Cost breakdown
          </div>
          <div className="grid gap-2">
            {material.costBreakdown.map((item) => (
              <div key={item} className="text-sm font-semibold leading-7 text-amber-950">
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-border bg-muted/35 p-4">
          <div className="mb-2 flex items-center gap-2 text-sm font-bold">
            <Truck className="h-4 w-4 text-amber-700" />
            Transport note
          </div>
          <p className="text-sm font-semibold leading-7 text-muted-foreground">
            {material.transportNote}
          </p>
        </section>

        <ListBlock title="Customization options" items={material.customizationOptions} />
        <ListBlock title="Certificate list" items={material.certificates} />

        <section className="rounded-xl border border-emerald-950/10 bg-emerald-50/65 p-4">
          <div className="mb-2 flex items-center gap-2 text-sm font-bold text-emerald-950">
            <ShieldCheck className="h-4 w-4" />
            Warranty details
          </div>
          <p className="text-sm font-semibold leading-7 text-emerald-950">
            {material.warrantyDetails}
          </p>
        </section>

        <ListBlock title="Suitable styles" items={material.suitableStyles} />
        <ListBlock title="Suitable room types" items={material.suitableRooms} />

        <section>
          <div className="mb-3 flex items-center gap-2 text-sm font-bold">
            <FileCheck2 className="h-4 w-4 text-orange-800" />
            Risk notes
          </div>
          <div className="grid gap-2">
            {material.riskNotes.map((note) => (
              <div
                key={note}
                className="rounded-lg border border-orange-200 bg-orange-50 px-3 py-2 text-sm font-semibold text-orange-950"
              >
                {note}
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="mb-3 flex items-center gap-2 text-sm font-bold">
            <Wrench className="h-4 w-4 text-amber-700" />
            Suggested use cases
          </div>
          <p className="text-sm leading-7 text-muted-foreground">
            {material.suggestedUseCases.join("、")}
          </p>
        </section>
      </div>
    </Card>
  );
}
