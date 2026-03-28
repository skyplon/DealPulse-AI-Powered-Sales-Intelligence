import { useGetKpis } from "@workspace/api-client-react";
import { DollarSign, AlertTriangle, Clock, Target, TrendingUp, TrendingDown } from "lucide-react";
import { motion } from "framer-motion";

export function KpiGrid() {
  const { data, isLoading } = useGetKpis();

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
      notation: 'compact',
      compactDisplay: 'short'
    }).format(value);
  };

  const kpis = [
    {
      title: "Total Pipeline",
      value: isLoading ? "..." : formatCurrency(data?.totalPipeline || 0),
      icon: DollarSign,
      color: "text-blue-600",
      bgColor: "bg-blue-50 dark:bg-blue-900/20",
      trend: "+12.5%",
      isPositive: true
    },
    {
      title: "Deals At Risk",
      value: isLoading ? "..." : data?.dealsAtRisk?.toString() || "0",
      icon: AlertTriangle,
      color: "text-red-600",
      bgColor: "bg-red-50 dark:bg-red-900/20",
      trend: "-2",
      isPositive: true // Less at risk is positive
    },
    {
      title: "Avg Days to Close",
      value: isLoading ? "..." : `${data?.avgDaysToClose || 0}d`,
      icon: Clock,
      color: "text-amber-600",
      bgColor: "bg-amber-50 dark:bg-amber-900/20",
      trend: "+4d",
      isPositive: false
    },
    {
      title: "Win Rate",
      value: isLoading ? "..." : `${data?.winRate || 0}%`,
      icon: Target,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50 dark:bg-emerald-900/20",
      trend: "+5.2%",
      isPositive: true
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 shrink-0">
      {kpis.map((kpi, i) => (
        <motion.div
          key={kpi.title}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: i * 0.1 }}
          className="bg-card border border-border/50 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group cursor-default"
        >
          {/* Subtle gradient overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-transparent to-primary/[0.02] opacity-0 group-hover:opacity-100 transition-opacity" />
          
          <div className="flex justify-between items-start relative z-10">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">{kpi.title}</p>
              <h3 className="text-3xl font-display font-bold text-foreground">
                {isLoading ? (
                  <div className="h-9 w-24 bg-muted animate-pulse rounded mt-1"></div>
                ) : (
                  kpi.value
                )}
              </h3>
            </div>
            <div className={`p-3 rounded-xl ${kpi.bgColor} ${kpi.color}`}>
              <kpi.icon className="h-6 w-6" strokeWidth={2.5} />
            </div>
          </div>
          
          <div className="mt-4 flex items-center text-sm relative z-10">
            {kpi.isPositive ? (
              <TrendingUp className="h-4 w-4 text-emerald-500 mr-1" />
            ) : (
              <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
            )}
            <span className={kpi.isPositive ? "text-emerald-600 font-medium" : "text-red-600 font-medium"}>
              {kpi.trend}
            </span>
            <span className="text-muted-foreground ml-2 text-xs">vs last month</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
