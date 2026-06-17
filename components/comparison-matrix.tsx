import { Card } from "@/components/ui/card";

type ComparisonMatrixRow = {
  label: string;
  traditional: string;
  matching: string;
  advisor: string;
};

type ComparisonMatrixProps = {
  rows: ComparisonMatrixRow[];
};

export function ComparisonMatrix({ rows }: ComparisonMatrixProps) {
  return (
    <Card className="overflow-hidden bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[920px] border-collapse text-left">
          <thead className="bg-primary text-primary-foreground">
            <tr>
              <th className="px-5 py-4 text-sm font-bold">比較項目</th>
              <th className="px-5 py-4 text-sm font-bold">傳統裝修公司</th>
              <th className="px-5 py-4 text-sm font-bold">普通裝修配對平台</th>
              <th className="px-5 py-4 text-sm font-bold">我們的顧問平台</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-b border-border last:border-0">
                <td className="px-5 py-5 align-top text-sm font-bold text-foreground">
                  {row.label}
                </td>
                <td className="px-5 py-5 align-top text-sm leading-7 text-muted-foreground">
                  {row.traditional}
                </td>
                <td className="px-5 py-5 align-top text-sm leading-7 text-muted-foreground">
                  {row.matching}
                </td>
                <td className="px-5 py-5 align-top text-sm font-semibold leading-7 text-emerald-950">
                  {row.advisor}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
