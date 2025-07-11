import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Table, 
  Download, 
  Search, 
  Plus, 
  Edit, 
  Trash2, 
  ChevronRight, 
  ChevronDown,
  Building,
  TrendingUp,
  TrendingDown,
  DollarSign
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import type { ChartOfAccount } from "@shared/schema";

export default function PlanoContas() {
  const [expandedItems, setExpandedItems] = useState<Set<number>>(new Set());
  const [searchTerm, setSearchTerm] = useState("");

  const { data: accounts, isLoading } = useQuery<ChartOfAccount[]>({
    queryKey: ['/api/chart-of-accounts'],
    queryFn: async () => {
      const response = await fetch('/api/chart-of-accounts?companyId=1');
      return response.json();
    },
  });

  const toggleExpanded = (id: number) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedItems(newExpanded);
  };

  const getAccountTypeColor = (type: string) => {
    switch (type) {
      case 'asset':
        return 'bg-green-100 text-green-600';
      case 'liability':
        return 'bg-red-100 text-red-600';
      case 'equity':
        return 'bg-blue-100 text-blue-600';
      case 'revenue':
        return 'bg-purple-100 text-purple-600';
      case 'expense':
        return 'bg-orange-100 text-orange-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  const getAccountTypeText = (type: string) => {
    switch (type) {
      case 'asset':
        return 'Ativo';
      case 'liability':
        return 'Passivo';
      case 'equity':
        return 'Patrimônio Líquido';
      case 'revenue':
        return 'Receita';
      case 'expense':
        return 'Despesa';
      default:
        return type;
    }
  };

  const getAccountIcon = (type: string) => {
    switch (type) {
      case 'asset':
        return <TrendingUp className="h-4 w-4" />;
      case 'liability':
        return <TrendingDown className="h-4 w-4" />;
      case 'equity':
        return <DollarSign className="h-4 w-4" />;
      case 'revenue':
        return <TrendingUp className="h-4 w-4" />;
      case 'expense':
        return <TrendingDown className="h-4 w-4" />;
      default:
        return <Building className="h-4 w-4" />;
    }
  };

  const filteredAccounts = accounts?.filter(account =>
    account.accountName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    account.accountCode.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Group accounts by type for better organization
  const accountsByType = filteredAccounts?.reduce((acc, account) => {
    if (!acc[account.accountType]) {
      acc[account.accountType] = [];
    }
    acc[account.accountType].push(account);
    return acc;
  }, {} as Record<string, ChartOfAccount[]>);

  const accountTypes = ['asset', 'liability', 'equity', 'revenue', 'expense'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold mb-2">Plano de Contas</h2>
          <p className="text-text-secondary">Gerencie a estrutura contábil da empresa</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Exportar
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Nova Conta
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {accountTypes.map((type) => {
          const typeAccounts = accountsByType?.[type] || [];
          const activeAccounts = typeAccounts.filter(acc => acc.isActive);
          
          return (
            <Card key={type}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-text-secondary">{getAccountTypeText(type)}</p>
                    <p className="text-lg font-bold">{activeAccounts.length}</p>
                  </div>
                  <div className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center",
                    getAccountTypeColor(type)
                  )}>
                    {getAccountIcon(type)}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Search className="h-5 w-5" />
            <span>Filtros</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Input 
                placeholder="Pesquisar por nome ou código..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Tipo de conta" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os tipos</SelectItem>
                  <SelectItem value="asset">Ativo</SelectItem>
                  <SelectItem value="liability">Passivo</SelectItem>
                  <SelectItem value="equity">Patrimônio Líquido</SelectItem>
                  <SelectItem value="revenue">Receita</SelectItem>
                  <SelectItem value="expense">Despesa</SelectItem>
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
                  <SelectItem value="active">Ativas</SelectItem>
                  <SelectItem value="inactive">Inativas</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Nível" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os níveis</SelectItem>
                  <SelectItem value="parent">Contas pai</SelectItem>
                  <SelectItem value="child">Contas filhas</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Chart of Accounts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Table className="h-5 w-5" />
            <span>Estrutura do Plano de Contas</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="animate-pulse space-y-4">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="h-16 bg-gray-200 rounded"></div>
              ))}
            </div>
          ) : !accountsByType || Object.keys(accountsByType).length === 0 ? (
            <div className="text-center py-8">
              <Table className="h-12 w-12 mx-auto text-gray-400 mb-4" />
              <p className="text-lg font-semibold text-gray-600">Nenhuma conta encontrada</p>
              <p className="text-text-secondary">Adicione contas ao plano de contas da empresa.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {accountTypes.map((type) => {
                const typeAccounts = accountsByType[type];
                if (!typeAccounts || typeAccounts.length === 0) return null;

                return (
                  <div key={type} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className={cn(
                          "w-8 h-8 rounded-lg flex items-center justify-center",
                          getAccountTypeColor(type)
                        )}>
                          {getAccountIcon(type)}
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold">{getAccountTypeText(type)}</h3>
                          <p className="text-sm text-text-secondary">{typeAccounts.length} contas</p>
                        </div>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => toggleExpanded(type.charCodeAt(0))}
                      >
                        {expandedItems.has(type.charCodeAt(0)) ? (
                          <ChevronDown className="h-4 w-4" />
                        ) : (
                          <ChevronRight className="h-4 w-4" />
                        )}
                      </Button>
                    </div>

                    {expandedItems.has(type.charCodeAt(0)) && (
                      <div className="space-y-2">
                        {typeAccounts.map((account) => (
                          <div 
                            key={account.id} 
                            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                          >
                            <div className="flex items-center space-x-3">
                              <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                              <div>
                                <p className="font-medium">{account.accountCode} - {account.accountName}</p>
                                <div className="flex items-center space-x-2 mt-1">
                                  <Badge className={cn("text-xs", getAccountTypeColor(account.accountType))}>
                                    {getAccountTypeText(account.accountType)}
                                  </Badge>
                                  <Badge className={cn(
                                    "text-xs",
                                    account.isActive 
                                      ? "bg-green-100 text-green-600" 
                                      : "bg-gray-100 text-gray-600"
                                  )}>
                                    {account.isActive ? 'Ativa' : 'Inativa'}
                                  </Badge>
                                  {account.isPayable && (
                                    <Badge className="text-xs bg-blue-100 text-blue-600">
                                      Pagável
                                    </Badge>
                                  )}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Button variant="ghost" size="sm">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
