import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface KPICardProps {
  title: string;
  value: string;
  change: number;
  icon: React.ReactNode;
  iconBg: string;
  trend: 'up' | 'down';
}

export function KPICard({ title, value, change, icon, iconBg, trend }: KPICardProps) {
  const isPositive = trend === 'up';
  
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", iconBg)}>
            {icon}
          </div>
          <span 
            className={cn(
              "text-sm font-medium px-2 py-1 rounded-full",
              isPositive 
                ? "text-green-600 bg-green-100" 
                : "text-red-600 bg-red-100"
            )}
          >
            {isPositive ? '+' : ''}{change.toFixed(1)}%
          </span>
        </div>
        <h3 className="text-2xl font-bold mb-1">{value}</h3>
        <p className="text-sm text-text-secondary">{title}</p>
      </CardContent>
    </Card>
  );
}
