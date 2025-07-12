import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface KPICardProps {
  title: string;
  value: string;
  change: number;
  icon: React.ReactNode;
  iconBg: string;
  trend: 'up' | 'down';
  loading?: boolean;
}

export function KPICard({ title, value, change, icon, iconBg, trend, loading }: KPICardProps) {
  const isPositive = trend === 'up';
  
  if (loading) {
    return (
      <Card className="hover:shadow-md transition-shadow">
        <CardContent className="p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse"></div>
            <div className="w-16 h-6 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse"></div>
          </div>
          <div className="h-6 sm:h-8 bg-gray-200 dark:bg-gray-700 rounded w-24 mb-2 animate-pulse"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-32 animate-pulse"></div>
        </CardContent>
      </Card>
    );
  }
  
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <div className={cn("w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center", iconBg)}>
            <div className="text-white [&>*]:w-4 [&>*]:h-4 sm:[&>*]:w-5 sm:[&>*]:h-5">
              {icon}
            </div>
          </div>
          <span 
            className={cn(
              "text-xs sm:text-sm font-medium px-2 py-1 rounded-full",
              isPositive 
                ? "text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/20" 
                : "text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900/20"
            )}
          >
            {isPositive ? '+' : ''}{change.toFixed(1)}%
          </span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold mb-1 text-gray-900 dark:text-white truncate">{value}</h3>
        <p className="text-sm text-text-secondary truncate">{title}</p>
      </CardContent>
    </Card>
  );
}
