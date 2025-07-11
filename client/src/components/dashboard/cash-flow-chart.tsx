import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";

const data = [
  { period: 'Sem 1', fluxo: 125000 },
  { period: 'Sem 2', fluxo: 135000 },
  { period: 'Sem 3', fluxo: 142000 },
  { period: 'Sem 4', fluxo: 138000 },
  { period: 'Sem 5', fluxo: 155000 },
  { period: 'Sem 6', fluxo: 162000 },
  { period: 'Sem 7', fluxo: 158000 },
  { period: 'Sem 8', fluxo: 168000 },
];

export function CashFlowChart() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">Fluxo de Caixa</CardTitle>
          <Select defaultValue="weekly">
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="weekly">Semanal</SelectItem>
              <SelectItem value="monthly">Mensal</SelectItem>
              <SelectItem value="daily">Diário</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="period" />
            <YAxis tickFormatter={(value) => `R$ ${(value / 1000).toFixed(0)}k`} />
            <Line 
              type="monotone" 
              dataKey="fluxo" 
              stroke="hsl(207, 90%, 54%)" 
              strokeWidth={2}
              dot={{ fill: "hsl(207, 90%, 54%)" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
