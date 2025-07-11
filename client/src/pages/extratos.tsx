import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Download, Calendar, CreditCard } from "lucide-react";
import { cn } from "@/lib/utils";
import type { BankAccount, AccountStatement } from "@shared/schema";

export default function Extratos() {
  const [selectedAccount, setSelectedAccount] = useState<string>("1");
  const [startDate, setStartDate] = useState<string>(
    new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  );
  const [endDate, setEndDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );

  const { data: accounts } = useQuery<BankAccount[]>({
    queryKey: ['/api/accounts'],
    queryFn: async () => {
      const response = await fetch('/api/accounts?companyId=1');
      return response.json();
    },
  });

  const { data: statement, isLoading } = useQuery<AccountStatement>({
    queryKey: ['/api/accounts', selectedAccount, 'statement', startDate, endDate],
    queryFn: async () => {
      const response = await fetch(
        `/api/accounts/${selectedAccount}/statement?startDate=${startDate}&endDate=${endDate}`
      );
      return response.json();
    },
    enabled: !!selectedAccount,
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-600';
      case 'pending':
        return 'bg-yellow-100 text-yellow-600';
      case 'cancelled':
        return 'bg-red-100 text-red-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'Confirmado';
      case 'pending':
        return 'Pendente';
      case 'cancelled':
        return 'Cancelado';
      default:
        return status;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold mb-2">Extratos de Conta</h2>
          <p className="text-text-secondary">Visualize o extrato detalhado de suas contas bancárias</p>
        </div>
        <Button>
          <Download className="h-4 w-4 mr-2" />
          Exportar PDF
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="h-5 w-5" />
            <span>Filtros</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label>Conta Bancária</Label>
              <Select value={selectedAccount} onValueChange={setSelectedAccount}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {accounts?.map((account) => (
                    <SelectItem key={account.id} value={account.id.toString()}>
                      {account.bankName} - {account.accountNumber}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Data Inicial</Label>
              <Input 
                type="date" 
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label>Data Final</Label>
              <Input 
                type="date" 
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label>&nbsp;</Label>
              <Button className="w-full">
                Atualizar Extrato
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Account Summary */}
      {statement && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CreditCard className="h-5 w-5" />
              <span>{statement.accountName}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center">
                <p className="text-sm text-text-secondary">Saldo Inicial</p>
                <p className="text-lg font-semibold">{formatCurrency(statement.openingBalance)}</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-text-secondary">Saldo Final</p>
                <p className="text-lg font-semibold">{formatCurrency(statement.closingBalance)}</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-text-secondary">Período</p>
                <p className="text-lg font-semibold">{statement.period.startDate} - {statement.period.endDate}</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-text-secondary">Transações</p>
                <p className="text-lg font-semibold">{statement.transactions.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Transactions Table */}
      <Card>
        <CardHeader>
          <CardTitle>Movimentações</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="animate-pulse space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-12 bg-gray-200 rounded"></div>
              ))}
            </div>
          ) : statement?.transactions.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-text-secondary">Nenhuma transação encontrada para o período selecionado.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium text-text-secondary text-sm">Data</th>
                    <th className="text-left py-3 px-4 font-medium text-text-secondary text-sm">Descrição</th>
                    <th className="text-left py-3 px-4 font-medium text-text-secondary text-sm">Categoria</th>
                    <th className="text-right py-3 px-4 font-medium text-text-secondary text-sm">Valor</th>
                    <th className="text-left py-3 px-4 font-medium text-text-secondary text-sm">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {statement?.transactions.map((transaction) => (
                    <tr key={transaction.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm">{transaction.date}</td>
                      <td className="py-3 px-4 text-sm font-medium">{transaction.description}</td>
                      <td className="py-3 px-4 text-sm">{transaction.category}</td>
                      <td className={cn(
                        "py-3 px-4 text-sm font-semibold text-right",
                        transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                      )}>
                        {transaction.type === 'income' ? '+' : '-'}{formatCurrency(Math.abs(transaction.amount))}
                      </td>
                      <td className="py-3 px-4">
                        <Badge className={cn("text-xs", getStatusColor(transaction.status))}>
                          {getStatusText(transaction.status)}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
