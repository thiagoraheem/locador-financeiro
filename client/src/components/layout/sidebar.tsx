import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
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
  CreditCard,
  X
} from "lucide-react";

interface SidebarProps {
  isMobileOpen?: boolean;
  onMobileClose?: () => void;
}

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

export function Sidebar({ isMobileOpen, onMobileClose }: SidebarProps) {
  const [location] = useLocation();

  return (
    <>
      {/* Mobile backdrop */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onMobileClose}
        />
      )}
      
      {/* Sidebar */}
      <nav className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-900 shadow-sm border-r border-gray-200 dark:border-gray-800 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0",
        isMobileOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex items-center justify-between px-4 py-4 lg:hidden">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Menu</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onMobileClose}
          >
            <X className="h-5 w-5" />
          </Button>
        </div>
        
        <div className="p-4 lg:p-6">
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
                            "flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors cursor-pointer",
                            isActive
                              ? "bg-primary text-white"
                              : "text-text-secondary hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-text-primary"
                          )}
                          onClick={onMobileClose}
                        >
                          <Icon className="h-5 w-5" />
                          <span className="text-sm font-medium truncate">{item.name}</span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
}
