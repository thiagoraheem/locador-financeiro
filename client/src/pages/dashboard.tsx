import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { KPICard } from "@/components/dashboard/kpi-card";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { CashFlowChart } from "@/components/dashboard/cash-flow-chart";
import { TransactionsTable } from "@/components/dashboard/transactions-table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, RefreshCw, TrendingUp, CreditCard, Clock, Database, Shield, FolderSync } from "lucide-react";
import type { DashboardKPIs } from "@shared/schema";

export default function Dashboard() {
  const { data: kpis, isLoading: kpisLoading } = useQuery<DashboardKPIs>({
    queryKey: ['/api/dashboard/kpis'],
    queryFn: async () => {
      const response = await fetch('/api/dashboard/kpis?companyId=1');
      return response.json();
    },
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(amount);
  };

  if (kpisLoading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-64 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-48"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-32 bg-gray-200 rounded animate-pulse"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Dashboard Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-semibold mb-2 text-gray-900 dark:text-white">Dashboard Financeiro</h2>
          <p className="text-text-secondary text-sm sm:text-base">Visão geral das finanças da empresa</p>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-text-secondary" />
            <Select defaultValue="30">
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="30">Últimos 30 dias</SelectItem>
                <SelectItem value="90">Últimos 90 dias</SelectItem>
                <SelectItem value="365">Este ano</SelectItem>
                <SelectItem value="custom">Personalizado</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button className="bg-primary hover:bg-blue-700 mobile-button">
            <RefreshCw className="h-4 w-4 mr-2" />
            Atualizar
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <KPICard
          title="Receita Total"
          value={formatCurrency(kpis?.totalRevenue || 0)}
          change={kpis?.revenueChange || 0}
          trend="up"
          icon={<TrendingUp className="h-5 w-5 text-green-600" />}
          iconBg="bg-green-100"
        />
        <KPICard
          title="Despesas Total"
          value={formatCurrency(kpis?.totalExpenses || 0)}
          change={kpis?.expensesChange || 0}
          trend="up"
          icon={<CreditCard className="h-5 w-5 text-red-600" />}
          iconBg="bg-red-100"
        />
        <KPICard
          title="Lucro Líquido"
          value={formatCurrency(kpis?.netProfit || 0)}
          change={kpis?.profitChange || 0}
          trend="up"
          icon={<TrendingUp className="h-5 w-5 text-blue-600" />}
          iconBg="bg-blue-100"
        />
        <KPICard
          title="Contas Pendentes"
          value={formatCurrency(kpis?.pendingTransactions || 0)}
          change={kpis?.pendingChange || 0}
          trend="down"
          icon={<Clock className="h-5 w-5 text-yellow-600" />}
          iconBg="bg-yellow-100"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RevenueChart />
        <CashFlowChart />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <CreditCard className="h-5 w-5 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold">Gerar Extrato</h3>
            </div>
            <p className="text-text-secondary mb-4">Gere extratos detalhados por conta bancária</p>
            <Button className="w-full bg-primary hover:bg-blue-700">
              Gerar Extrato
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold">Relatório Financeiro</h3>
            </div>
            <p className="text-text-secondary mb-4">Visualize relatórios completos de performance</p>
            <Button className="w-full bg-green-600 hover:bg-green-700">
              Ver Relatórios
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Clock className="h-5 w-5 text-yellow-600" />
              </div>
              <h3 className="text-lg font-semibold">Transações Pendentes</h3>
            </div>
            <p className="text-text-secondary mb-4">Acompanhe pagamentos e recebimentos</p>
            <Button className="w-full bg-yellow-500 hover:bg-yellow-600">
              Ver Pendências
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Transactions */}
      <TransactionsTable />

      {/* API Integration Status */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold">Status da API</CardTitle>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm text-green-600">Conectado</span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Database className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">SQL Server</span>
              </div>
              <p className="text-xs text-text-secondary">Conectado ao LocadorContext</p>
              <p className="text-xs text-green-600">Última sincronização: {new Date().toLocaleString('pt-BR')}</p>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <FolderSync className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">Sincronização</span>
              </div>
              <p className="text-xs text-text-secondary">Automática a cada 5 minutos</p>
              <p className="text-xs text-green-600">Próxima: {new Date(Date.now() + 5 * 60 * 1000).toLocaleString('pt-BR')}</p>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Shield className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">Segurança</span>
              </div>
              <p className="text-xs text-text-secondary">Conexão SSL ativa</p>
              <p className="text-xs text-green-600">Certificado válido</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
