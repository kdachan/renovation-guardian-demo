import { Card } from "@/components/ui/card";

type ComparisonRow = {
  item: string;
  retail: string;
  contractor: string;
  platform: string;
};

type ComparisonTableProps = {
  rows: ComparisonRow[];
};

export function ComparisonTable({ rows }: ComparisonTableProps) {
  return (
    <Card className="overflow-hidden bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[860px] border-collapse text-left">
          <thead>
            <tr className="bg-primary text-primary-foreground">
              <th className="px-5 py-4 text-sm font-bold">項目</th>
              <th className="px-5 py-4 text-sm font-bold">淘寶 / 零售自購</th>
              <th className="px-5 py-4 text-sm font-bold">傳統裝修公司</th>
              <th className="px-5 py-4 text-sm font-bold">裝修護航平台</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.item} className="border-b border-border last:border-0">
                <td className="px-5 py-4 align-top text-sm font-bold">
                  {row.item}
                </td>
                <td className="px-5 py-4 align-top text-sm leading-7 text-muted-foreground">
                  {row.retail}
                </td>
                <td className="px-5 py-4 align-top text-sm leading-7 text-muted-foreground">
                  {row.contractor}
                </td>
                <td className="px-5 py-4 align-top text-sm font-semibold leading-7 text-emerald-950">
                  {row.platform}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
