import { Card } from "@/components/ui/card";

type CostRow = {
  category: string;
  amount: string;
  note: string;
};

type CostAnalysisTableProps = {
  rows: CostRow[];
};

export function CostAnalysisTable({ rows }: CostAnalysisTableProps) {
  return (
    <Card className="overflow-hidden bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-left">
          <thead className="bg-primary text-primary-foreground">
            <tr>
              <th className="px-5 py-4 text-sm font-bold">成本類別</th>
              <th className="px-5 py-4 text-sm font-bold">預估金額</th>
              <th className="px-5 py-4 text-sm font-bold">顧問說明</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.category} className="border-b border-border last:border-0">
                <td className="px-5 py-5 align-top text-sm font-bold text-foreground">
                  {row.category}
                </td>
                <td className="px-5 py-5 align-top text-sm font-semibold text-amber-800">
                  {row.amount}
                </td>
                <td className="px-5 py-5 align-top text-sm leading-7 text-muted-foreground">
                  {row.note}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
