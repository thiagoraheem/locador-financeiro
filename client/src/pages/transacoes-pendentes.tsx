import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Clock, AlertCircle, CheckCircle, Download, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import type { TransactionReport } from "@shared/schema";

export default function TransacoesPendentes() {
  const { data: pendingTransactions, isLoading } = useQuery<TransactionReport[]>({
    queryKey: ['/api/transactions/pending'],
    queryFn: async () => {
      const response = await fetch('/api/transactions/pending?companyId=1');
      return response.json();
    },
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(Math.abs(amount));
  };

  const getTotalPending = () => {
    return pendingTransactions?.reduce((sum, transaction) => sum + Math.abs(transaction.amount), 0) || 0;
  };

  const getOverdueTransactions = () => {
    // Mock logic - in real app, would check due dates
    return pendingTransactions?.filter((_, index) => index % 3 === 0) || [];
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold mb-2">Transações Pendentes</h2>
          <p className="text-text-secondary">Acompanhe pagamentos e recebimentos em aberto</p>
        </div>
        <Button>
          <Download className="h-4 w-4 mr-2" />
          Exportar Lista
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary">Total Pendente</p>
                <p className="text-2xl font-bold">{formatCurrency(getTotalPending())}</p>
              </div>
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Clock className="h-5 w-5 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary">Quantidade</p>
                <p className="text-2xl font-bold">{pendingTransactions?.length || 0}</p>
              </div>
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <AlertCircle className="h-5 w-5 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary">Em Atraso</p>
                <p className="text-2xl font-bold text-red-600">{getOverdueTransactions().length}</p>
              </div>
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                <AlertCircle className="h-5 w-5 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary">Próximos 7 dias</p>
                <p className="text-2xl font-bold text-orange-600">
                  {Math.floor((pendingTransactions?.length || 0) / 2)}
                </p>
              </div>
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Clock className="h-5 w-5 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filtros</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Input placeholder="Pesquisar transações..." />
            </div>
            <div className="space-y-2">
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Tipo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="income">Receitas</SelectItem>
                  <SelectItem value="expense">Despesas</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Categoria" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas</SelectItem>
                  <SelectItem value="1">Receita Operacional</SelectItem>
                  <SelectItem value="2">Despesa Operacional</SelectItem>
                  <SelectItem value="3">Despesa Pessoal</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="pending">Pendente</SelectItem>
                  <SelectItem value="overdue">Em Atraso</SelectItem>
                  <SelectItem value="due-soon">Vence em Breve</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Transactions Table */}
      <Card>
        <CardHeader>
          <CardTitle>Lista de Transações Pendentes</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="animate-pulse space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-16 bg-gray-200 rounded"></div>
              ))}
            </div>
          ) : !pendingTransactions || pendingTransactions.length === 0 ? (
            <div className="text-center py-8">
              <CheckCircle className="h-12 w-12 mx-auto text-green-500 mb-4" />
              <p className="text-lg font-semibold text-green-600">Parabéns!</p>
              <p className="text-text-secondary">Não há transações pendentes no momento.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium text-text-secondary text-sm">Data</th>
                    <th className="text-left py-3 px-4 font-medium text-text-secondary text-sm">Descrição</th>
                    <th className="text-left py-3 px-4 font-medium text-text-secondary text-sm">Categoria</th>
                    <th className="text-left py-3 px-4 font-medium text-text-secondary text-sm">Conta</th>
                    <th className="text-right py-3 px-4 font-medium text-text-secondary text-sm">Valor</th>
                    <th className="text-left py-3 px-4 font-medium text-text-secondary text-sm">Status</th>
                    <th className="text-left py-3 px-4 font-medium text-text-secondary text-sm">Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {pendingTransactions.map((transaction, index) => {
                    const isOverdue = index % 3 === 0; // Mock logic
                    const isDueSoon = index % 4 === 0; // Mock logic
                    
                    return (
                      <tr key={transaction.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4 text-sm">{transaction.date}</td>
                        <td className="py-3 px-4 text-sm font-medium">{transaction.description}</td>
                        <td className="py-3 px-4 text-sm">{transaction.category}</td>
                        <td className="py-3 px-4 text-sm">{transaction.account}</td>
                        <td className={cn(
                          "py-3 px-4 text-sm font-semibold text-right",
                          transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                        )}>
                          {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                        </td>
                        <td className="py-3 px-4">
                          <Badge className={cn(
                            "text-xs",
                            isOverdue 
                              ? "bg-red-100 text-red-600" 
                              : isDueSoon 
                                ? "bg-orange-100 text-orange-600"
                                : "bg-yellow-100 text-yellow-600"
                          )}>
                            {isOverdue ? 'Em Atraso' : isDueSoon ? 'Vence em Breve' : 'Pendente'}
                          </Badge>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline">
                              Confirmar
                            </Button>
                            <Button size="sm" variant="ghost">
                              Detalhes
                            </Button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
