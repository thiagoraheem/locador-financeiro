import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend } from "recharts";

const data = [
  { month: 'Jan', receitas: 450000, despesas: 320000 },
  { month: 'Fev', receitas: 520000, despesas: 350000 },
  { month: 'Mar', receitas: 480000, despesas: 310000 },
  { month: 'Abr', receitas: 610000, despesas: 420000 },
  { month: 'Mai', receitas: 580000, despesas: 380000 },
  { month: 'Jun', receitas: 520000, despesas: 340000 },
  { month: 'Jul', receitas: 650000, despesas: 450000 },
  { month: 'Ago', receitas: 590000, despesas: 410000 },
  { month: 'Set', receitas: 540000, despesas: 360000 },
  { month: 'Out', receitas: 620000, despesas: 430000 },
  { month: 'Nov', receitas: 580000, despesas: 390000 },
  { month: 'Dez', receitas: 487350, despesas: 298720 },
];

export function RevenueChart() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">Receitas vs Despesas</CardTitle>
          <div className="flex space-x-2">
            <div className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-green-100 text-green-600">
              <div className="w-2 h-2 bg-green-600 rounded-full mr-1"></div>
              Receitas
            </div>
            <div className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-red-100 text-red-600">
              <div className="w-2 h-2 bg-red-600 rounded-full mr-1"></div>
              Despesas
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis tickFormatter={(value) => `R$ ${(value / 1000).toFixed(0)}k`} />
            <Legend />
            <Bar dataKey="receitas" fill="hsl(142, 76%, 36%)" name="Receitas" />
            <Bar dataKey="despesas" fill="hsl(0, 84%, 60%)" name="Despesas" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
