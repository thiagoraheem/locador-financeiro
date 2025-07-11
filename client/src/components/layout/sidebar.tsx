import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { 
  BarChart3, 
  FileText, 
  Clock, 
  Calendar, 
  Table, 
  Building, 
  Settings, 
  Users,
  LayoutDashboard,
  TrendingUp,
  CreditCard
} from "lucide-react";

const navigationItems = [
  {
    title: "Menu Principal",
    items: [
      {
        name: "Dashboard",
        href: "/",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "Relatórios",
    items: [
      {
        name: "Extratos de Conta",
        href: "/extratos",
        icon: CreditCard,
      },
      {
        name: "Relatórios Financeiros",
        href: "/relatorios",
        icon: BarChart3,
      },
      {
        name: "Transações Pendentes",
        href: "/transacoes-pendentes",
        icon: Clock,
      },
      {
        name: "Lançamentos Diários",
        href: "/lancamentos-diarios",
        icon: Calendar,
      },
      {
        name: "Plano de Contas",
        href: "/plano-contas",
        icon: Table,
      },
      {
        name: "Centros de Custo",
        href: "/centros-custo",
        icon: Building,
      },
    ],
  },
  {
    title: "Configurações",
    items: [
      {
        name: "Configurações",
        href: "/configuracoes",
        icon: Settings,
      },
      {
        name: "Usuários",
        href: "/usuarios",
        icon: Users,
      },
    ],
  },
];

export function Sidebar() {
  const [location] = useLocation();

  return (
    <nav className="w-64 bg-white shadow-sm border-r border-gray-200 p-6">
      <div className="space-y-6">
        {navigationItems.map((group) => (
          <div key={group.title} className="space-y-2">
            <h2 className="text-xs font-semibold text-text-secondary uppercase tracking-wide">
              {group.title}
            </h2>
            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = location === item.href;
                
                return (
                  <Link key={item.name} href={item.href}>
                    <div
                      className={cn(
                        "flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors",
                        isActive
                          ? "bg-primary text-white"
                          : "text-text-secondary hover:bg-gray-50 hover:text-text-primary"
                      )}
                    >
                      <Icon className="h-5 w-5" />
                      <span className="text-sm font-medium">{item.name}</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </nav>
  );
}
