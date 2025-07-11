import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Download, TrendingUp, TrendingDown, Calendar, FileText } from "lucide-react";
import type { DashboardKPIs, FinancialTransaction } from "@shared/schema";

export default function Relatorios() {
  const [dateRange, setDateRange] = useState("30");
  const [startDate, setStartDate] = useState<string>(
    new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  );
  const [endDate, setEndDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );

  const { data: kpis } = useQuery<DashboardKPIs>({
    queryKey: ['/api/dashboard/kpis', startDate, endDate],
    queryFn: async () => {
      const response = await fetch(`/api/dashboard/kpis?companyId=1&startDate=${startDate}&endDate=${endDate}`);
      return response.json();
    },
  });

  const { data: transactions } = useQuery<FinancialTransaction[]>({
    queryKey: ['/api/transactions', startDate, endDate],
    queryFn: async () => {
      const response = await fetch(`/api/transactions?companyId=1&startDate=${startDate}&endDate=${endDate}`);
      return response.json();
    },
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(amount);
  };

  const formatPercentage = (value: number) => {
    return `${value.toFixed(1)}%`;
  };

  // Prepare chart data
  const categoryData = transactions?.reduce((acc, transaction) => {
    const category = transaction.categoryId.toString();
    if (!acc[category]) {
      acc[category] = { name: `Categoria ${category}`, value: 0 };
    }
    acc[category].value += Math.abs(parseFloat(transaction.amount));
    return acc;
  }, {} as Record<string, { name: string; value: number }>);

  const pieData = Object.values(categoryData || {}).slice(0, 6);

  const monthlyData = [
    { month: 'Jan', receitas: 450000, despesas: 320000 },
    { month: 'Fev', receitas: 520000, despesas: 350000 },
    { month: 'Mar', receitas: 480000, despesas: 310000 },
    { month: 'Abr', receitas: 610000, despesas: 420000 },
    { month: 'Mai', receitas: 580000, despesas: 380000 },
    { month: 'Jun', receitas: 520000, despesas: 340000 },
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold mb-2">Relatórios Financeiros</h2>
          <p className="text-text-secondary">Análise completa da performance financeira</p>
        </div>
        <Button>
          <Download className="h-4 w-4 mr-2" />
          Exportar Relatório
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="h-5 w-5" />
            <span>Período do Relatório</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label>Período Pré-definido</Label>
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7">Últimos 7 dias</SelectItem>
                  <SelectItem value="30">Últimos 30 dias</SelectItem>
                  <SelectItem value="90">Últimos 90 dias</SelectItem>
                  <SelectItem value="365">Este ano</SelectItem>
                  <SelectItem value="custom">Personalizado</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Data Inicial</Label>
              <Input 
                type="date" 
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                disabled={dateRange !== 'custom'}
              />
            </div>
            
            <div className="space-y-2">
              <Label>Data Final</Label>
              <Input 
                type="date" 
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                disabled={dateRange !== 'custom'}
              />
            </div>
            
            <div className="space-y-2">
              <Label>&nbsp;</Label>
              <Button className="w-full">
                Gerar Relatório
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* KPIs Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary">Receita Total</p>
                <p className="text-2xl font-bold">{formatCurrency(kpis?.totalRevenue || 0)}</p>
              </div>
              <div className="flex items-center space-x-1 text-green-600">
                <TrendingUp className="h-4 w-4" />
                <span className="text-sm font-medium">+{formatPercentage(kpis?.revenueChange || 0)}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary">Despesas Total</p>
                <p className="text-2xl font-bold">{formatCurrency(kpis?.totalExpenses || 0)}</p>
              </div>
              <div className="flex items-center space-x-1 text-red-600">
                <TrendingUp className="h-4 w-4" />
                <span className="text-sm font-medium">+{formatPercentage(kpis?.expensesChange || 0)}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary">Lucro Líquido</p>
                <p className="text-2xl font-bold">{formatCurrency(kpis?.netProfit || 0)}</p>
              </div>
              <div className="flex items-center space-x-1 text-green-600">
                <TrendingUp className="h-4 w-4" />
                <span className="text-sm font-medium">+{formatPercentage(kpis?.profitChange || 0)}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary">Margem de Lucro</p>
                <p className="text-2xl font-bold">
                  {formatPercentage(kpis ? (kpis.netProfit / kpis.totalRevenue) * 100 : 0)}
                </p>
              </div>
              <div className="flex items-center space-x-1 text-green-600">
                <TrendingUp className="h-4 w-4" />
                <span className="text-sm font-medium">+2.1%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Reports Tabs */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Visão Geral</TabsTrigger>
          <TabsTrigger value="trends">Tendências</TabsTrigger>
          <TabsTrigger value="categories">Categorias</TabsTrigger>
          <TabsTrigger value="analysis">Análise</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Receitas vs Despesas</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`} />
                    <Bar dataKey="receitas" fill="#10B981" />
                    <Bar dataKey="despesas" fill="#EF4444" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Distribuição por Categorias</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="trends" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Análise de Tendências</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <p className="text-sm text-text-secondary">Crescimento de Receita</p>
                  <p className="text-2xl font-bold text-green-600">+12.5%</p>
                  <p className="text-xs text-text-secondary">vs período anterior</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-text-secondary">Controle de Despesas</p>
                  <p className="text-2xl font-bold text-yellow-600">+8.3%</p>
                  <p className="text-xs text-text-secondary">vs período anterior</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-text-secondary">Eficiência Operacional</p>
                  <p className="text-2xl font-bold text-blue-600">87%</p>
                  <p className="text-xs text-text-secondary">margem operacional</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="categories" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Análise por Categorias</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {['Receita Operacional', 'Despesa Operacional', 'Despesa Pessoal', 'Receita Financeira'].map((category, index) => (
                  <div key={category} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">{category}</p>
                      <p className="text-sm text-text-secondary">
                        {index % 2 === 0 ? 'Receita' : 'Despesa'}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">{formatCurrency(Math.random() * 100000)}</p>
                      <p className="text-sm text-green-600">+{(Math.random() * 20).toFixed(1)}%</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analysis" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Análise Detalhada</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-3">Pontos Fortes</h3>
                  <ul className="space-y-2">
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm">Crescimento consistente da receita operacional</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm">Margem de lucro acima da média do setor</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm">Controle eficiente de custos operacionais</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-3">Oportunidades de Melhoria</h3>
                  <ul className="space-y-2">
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                      <span className="text-sm">Redução de despesas administrativas</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                      <span className="text-sm">Otimização do fluxo de caixa</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                      <span className="text-sm">Diversificação de fontes de receita</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
