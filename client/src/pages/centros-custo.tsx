import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Building, 
  Download, 
  Search, 
  Plus, 
  Edit, 
  Trash2, 
  Users,
  TrendingUp,
  BarChart3,
  Target,
  DollarSign
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import type { CostCenter } from "@shared/schema";

export default function CentrosCusto() {
  const [searchTerm, setSearchTerm] = useState("");

  const { data: costCenters, isLoading } = useQuery<CostCenter[]>({
    queryKey: ['/api/cost-centers'],
    queryFn: async () => {
      const response = await fetch('/api/cost-centers?companyId=1');
      return response.json();
    },
  });

  const filteredCostCenters = costCenters?.filter(center =>
    center.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    center.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const activeCenters = costCenters?.filter(center => center.isActive) || [];
  const inactiveCenters = costCenters?.filter(center => !center.isActive) || [];

  // Mock data for demonstration since we don't have real cost center metrics
  const mockMetrics = (id: number) => ({
    budget: Math.random() * 100000,
    spent: Math.random() * 80000,
    variance: (Math.random() - 0.5) * 20000,
    transactions: Math.floor(Math.random() * 50) + 1
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold mb-2">Centros de Custo</h2>
          <p className="text-text-secondary">Gerencie os centros de custo da empresa</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Exportar
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Novo Centro
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary">Total de Centros</p>
                <p className="text-2xl font-bold">{costCenters?.length || 0}</p>
              </div>
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Building className="h-5 w-5 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary">Centros Ativos</p>
                <p className="text-2xl font-bold text-green-600">{activeCenters.length}</p>
              </div>
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary">Centros Inativos</p>
                <p className="text-2xl font-bold text-red-600">{inactiveCenters.length}</p>
              </div>
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                <Target className="h-5 w-5 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary">Orçamento Total</p>
                <p className="text-2xl font-bold">R$ 2.5M</p>
              </div>
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <DollarSign className="h-5 w-5 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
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
                placeholder="Pesquisar centro de custo..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="active">Ativos</SelectItem>
                  <SelectItem value="inactive">Inativos</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Gestor" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os gestores</SelectItem>
                  <SelectItem value="1">João Silva</SelectItem>
                  <SelectItem value="2">Maria Santos</SelectItem>
                  <SelectItem value="3">Pedro Oliveira</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Hierarquia" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os níveis</SelectItem>
                  <SelectItem value="parent">Centros pai</SelectItem>
                  <SelectItem value="child">Centros filhos</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Cost Centers Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Building className="h-5 w-5" />
            <span>Lista de Centros de Custo</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="animate-pulse space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-20 bg-gray-200 rounded"></div>
              ))}
            </div>
          ) : !filteredCostCenters || filteredCostCenters.length === 0 ? (
            <div className="text-center py-8">
              <Building className="h-12 w-12 mx-auto text-gray-400 mb-4" />
              <p className="text-lg font-semibold text-gray-600">Nenhum centro de custo encontrado</p>
              <p className="text-text-secondary">Adicione centros de custo para organizar as despesas.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredCostCenters.map((center) => {
                const metrics = mockMetrics(center.id);
                const utilizationPercent = (metrics.spent / metrics.budget) * 100;
                
                return (
                  <div key={center.id} className="border rounded-lg p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <Building className="h-5 w-5 text-blue-600" />
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold">{center.name}</h3>
                            <p className="text-sm text-text-secondary">{center.description}</p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Badge className={cn(
                              "text-xs",
                              center.isActive 
                                ? "bg-green-100 text-green-600" 
                                : "bg-gray-100 text-gray-600"
                            )}>
                              {center.isActive ? 'Ativo' : 'Inativo'}
                            </Badge>
                            {center.managerId && (
                              <Badge className="text-xs bg-blue-100 text-blue-600">
                                <Users className="h-3 w-3 mr-1" />
                                Gestor: #{center.managerId}
                              </Badge>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
                          <div className="text-center">
                            <p className="text-sm text-text-secondary">Orçamento</p>
                            <p className="text-lg font-semibold">
                              {new Intl.NumberFormat('pt-BR', {
                                style: 'currency',
                                currency: 'BRL'
                              }).format(metrics.budget)}
                            </p>
                          </div>
                          <div className="text-center">
                            <p className="text-sm text-text-secondary">Gasto</p>
                            <p className="text-lg font-semibold text-blue-600">
                              {new Intl.NumberFormat('pt-BR', {
                                style: 'currency',
                                currency: 'BRL'
                              }).format(metrics.spent)}
                            </p>
                          </div>
                          <div className="text-center">
                            <p className="text-sm text-text-secondary">Variação</p>
                            <p className={cn(
                              "text-lg font-semibold",
                              metrics.variance >= 0 ? "text-green-600" : "text-red-600"
                            )}>
                              {metrics.variance >= 0 ? '+' : ''}
                              {new Intl.NumberFormat('pt-BR', {
                                style: 'currency',
                                currency: 'BRL'
                              }).format(metrics.variance)}
                            </p>
                          </div>
                          <div className="text-center">
                            <p className="text-sm text-text-secondary">Transações</p>
                            <p className="text-lg font-semibold">{metrics.transactions}</p>
                          </div>
                        </div>

                        <div className="mt-4">
                          <div className="flex items-center justify-between mb-2">
                            <p className="text-sm text-text-secondary">Utilização do Orçamento</p>
                            <p className="text-sm font-medium">{utilizationPercent.toFixed(1)}%</p>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className={cn(
                                "h-2 rounded-full transition-all duration-300",
                                utilizationPercent > 90 ? "bg-red-500" :
                                utilizationPercent > 75 ? "bg-yellow-500" :
                                "bg-green-500"
                              )}
                              style={{ width: `${Math.min(utilizationPercent, 100)}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2 ml-4">
                        <Button variant="ghost" size="sm">
                          <BarChart3 className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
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
