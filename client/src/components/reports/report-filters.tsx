import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Filter, Download } from "lucide-react";

interface ReportFiltersProps {
  title: string;
  onFilter?: (filters: any) => void;
  onExport?: () => void;
  showAccountFilter?: boolean;
  showCategoryFilter?: boolean;
  showStatusFilter?: boolean;
}

export function ReportFilters({ 
  title, 
  onFilter, 
  onExport, 
  showAccountFilter = true,
  showCategoryFilter = true,
  showStatusFilter = true 
}: ReportFiltersProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Filter className="h-5 w-5" />
          <span>Filtros - {title}</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="space-y-2">
            <Label>Data Inicial</Label>
            <Input type="date" />
          </div>
          
          <div className="space-y-2">
            <Label>Data Final</Label>
            <Input type="date" />
          </div>
          
          {showAccountFilter && (
            <div className="space-y-2">
              <Label>Conta</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Todas as contas" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas as contas</SelectItem>
                  <SelectItem value="1">Banco do Brasil - 001</SelectItem>
                  <SelectItem value="2">Itaú - 341</SelectItem>
                  <SelectItem value="3">Caixa Econômica - 104</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}
          
          {showCategoryFilter && (
            <div className="space-y-2">
              <Label>Categoria</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Todas as categorias" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas as categorias</SelectItem>
                  <SelectItem value="1">Receita Operacional</SelectItem>
                  <SelectItem value="2">Despesa Operacional</SelectItem>
                  <SelectItem value="3">Despesa Pessoal</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}
        </div>
        
        {showStatusFilter && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Status</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Todos os status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os status</SelectItem>
                  <SelectItem value="confirmed">Confirmado</SelectItem>
                  <SelectItem value="pending">Pendente</SelectItem>
                  <SelectItem value="cancelled">Cancelado</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Tipo</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Todos os tipos" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os tipos</SelectItem>
                  <SelectItem value="income">Receita</SelectItem>
                  <SelectItem value="expense">Despesa</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        )}
        
        <div className="flex justify-between pt-4">
          <Button variant="outline" onClick={onFilter}>
            <Filter className="h-4 w-4 mr-2" />
            Aplicar Filtros
          </Button>
          
          <Button onClick={onExport}>
            <Download className="h-4 w-4 mr-2" />
            Exportar Relatório
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
