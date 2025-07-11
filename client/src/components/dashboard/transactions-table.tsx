import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { cn } from "@/lib/utils";
import type { TransactionReport } from "@shared/schema";

export function TransactionsTable() {
  const { data: transactions, isLoading } = useQuery<TransactionReport[]>({
    queryKey: ['/api/dashboard/recent-transactions'],
    queryFn: async () => {
      const response = await fetch('/api/dashboard/recent-transactions?companyId=1&limit=5');
      return response.json();
    },
  });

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

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(Math.abs(amount));
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="animate-pulse space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-12 bg-gray-200 rounded"></div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">Transações Recentes</CardTitle>
          <Button variant="ghost" className="text-primary hover:text-blue-700">
            Ver todas
          </Button>
        </div>
      </CardHeader>
      <CardContent>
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
              </tr>
            </thead>
            <tbody>
              {transactions?.map((transaction) => (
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
                    <Badge className={cn("text-xs", getStatusColor(transaction.status))}>
                      {getStatusText(transaction.status)}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
