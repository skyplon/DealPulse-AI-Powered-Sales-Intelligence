import { useState } from "react";
import { useListDeals } from "@workspace/api-client-react";
import type { ListDealsAiFlag } from "@workspace/api-client-react";
import { Filter, ChevronDown, Building2, SearchX } from "lucide-react";
import { motion } from "framer-motion";

interface DealTableProps {
  onSelectDeal: (id: number) => void;
  selectedDealId: number | null;
}

export function DealTable({ onSelectDeal, selectedDealId }: DealTableProps) {
  const [stageFilter, setStageFilter] = useState<string>("");
  const [aiFlagFilter, setAiFlagFilter] = useState<ListDealsAiFlag | "">("");

  // Use the exact enum values expected by the hook
  const { data, isLoading } = useListDeals({
    stage: stageFilter || undefined,
    aiFlag: (aiFlagFilter as ListDealsAiFlag) || undefined
  });

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(value);
  };

  const getHealthColor = (score: number) => {
    if (score >= 70) return "bg-emerald-500";
    if (score >= 40) return "bg-amber-500";
    return "bg-red-500";
  };

  const getAiFlagBadge = (flag: string) => {
    switch (flag) {
      case "At Risk":
        return <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700 border border-red-200">At Risk</span>;
      case "Strong":
        return <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700 border border-emerald-200">Strong</span>;
      case "Watch":
        return <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-700 border border-amber-200">Watch</span>;
      default:
        return <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">{flag}</span>;
    }
  };

  return (
    <div className="flex flex-col h-full bg-card border border-border/60 rounded-2xl shadow-sm overflow-hidden z-10 relative">
      {/* Table Header/Toolbar */}
      <div className="p-4 border-b border-border/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-muted/20">
        <div>
          <h2 className="text-lg font-display font-bold text-foreground">Active Pipeline</h2>
          <p className="text-sm text-muted-foreground">{data?.total || 0} deals requiring attention</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-2">
          {/* Stage Filter */}
          <div className="relative">
            <select 
              value={stageFilter}
              onChange={(e) => setStageFilter(e.target.value)}
              className="appearance-none bg-white border border-border rounded-lg pl-3 pr-8 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary shadow-sm cursor-pointer"
            >
              <option value="">All Stages</option>
              <option value="Discovery">Discovery</option>
              <option value="Demo">Demo</option>
              <option value="Negotiation">Negotiation</option>
              <option value="Closed Won">Closed Won</option>
            </select>
            <Filter className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
          </div>

          {/* AI Flag Filter */}
          <div className="relative">
            <select 
              value={aiFlagFilter}
              onChange={(e) => setAiFlagFilter(e.target.value as any)}
              className="appearance-none bg-white border border-border rounded-lg pl-3 pr-8 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary shadow-sm cursor-pointer"
            >
              <option value="">All Health Flags</option>
              <option value="At Risk">At Risk</option>
              <option value="Watch">Watch</option>
              <option value="Strong">Strong</option>
            </select>
            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Table Body - Scrollable */}
      <div className="flex-1 overflow-auto custom-scrollbar relative">
        <table className="w-full text-left border-collapse">
          <thead className="bg-card/95 backdrop-blur sticky top-0 z-20 border-b border-border/50 text-xs uppercase tracking-wider text-muted-foreground font-semibold">
            <tr>
              <th className="px-5 py-4 w-64">Account Name</th>
              <th className="px-5 py-4">Stage</th>
              <th className="px-5 py-4 text-right">Value</th>
              <th className="px-5 py-4 text-center">Health</th>
              <th className="px-5 py-4">AI Flag</th>
              <th className="px-5 py-4 text-right hidden lg:table-cell">Last Activity</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/30">
            {isLoading ? (
              Array.from({ length: 8 }).map((_, i) => (
                <tr key={i} className="animate-pulse bg-transparent">
                  <td className="px-5 py-4"><div className="h-4 bg-muted rounded w-32"></div></td>
                  <td className="px-5 py-4"><div className="h-4 bg-muted rounded w-20"></div></td>
                  <td className="px-5 py-4"><div className="h-4 bg-muted rounded w-16 ml-auto"></div></td>
                  <td className="px-5 py-4"><div className="h-4 bg-muted rounded-full w-8 mx-auto"></div></td>
                  <td className="px-5 py-4"><div className="h-6 bg-muted rounded-full w-20"></div></td>
                  <td className="px-5 py-4 hidden lg:table-cell"><div className="h-4 bg-muted rounded w-24 ml-auto"></div></td>
                </tr>
              ))
            ) : data?.deals.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-5 py-24 text-center">
                  <div className="flex flex-col items-center justify-center">
                    <div className="h-16 w-16 bg-muted/50 rounded-full flex items-center justify-center mb-4">
                      <SearchX className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <h3 className="text-lg font-display font-medium text-foreground">No deals found</h3>
                    <p className="text-sm text-muted-foreground mt-1 max-w-sm">Try adjusting your filters or expanding your search criteria to find what you're looking for.</p>
                  </div>
                </td>
              </tr>
            ) : (
              data?.deals.map((deal, index) => {
                const isSelected = selectedDealId === deal.id;
                return (
                  <motion.tr 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, delay: index * 0.05 }}
                    key={deal.id}
                    onClick={() => onSelectDeal(deal.id)}
                    className={`
                      cursor-pointer transition-colors group
                      ${isSelected ? 'bg-primary/[0.04] hover:bg-primary/[0.06]' : 'hover:bg-muted/40 bg-card'}
                    `}
                  >
                    <td className="px-5 py-4 border-l-2 border-transparent transition-colors" style={{ borderLeftColor: isSelected ? 'var(--color-primary)' : 'transparent' }}>
                      <div className="flex items-center gap-3">
                        <div className={`h-8 w-8 rounded-lg flex items-center justify-center shadow-sm shrink-0
                          ${isSelected ? 'bg-primary text-primary-foreground' : 'bg-muted text-foreground'}`}>
                          <Building2 className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="font-semibold text-foreground truncate max-w-[200px]">{deal.accountName}</div>
                          <div className="text-xs text-muted-foreground mt-0.5">{deal.owner}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="text-sm font-medium text-foreground">{deal.stage}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{deal.daysInStage} days in stage</div>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="text-sm font-semibold text-foreground">{formatCurrency(deal.dealValue)}</div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center">
                        <div className="flex items-center gap-2 group-hover:scale-105 transition-transform">
                          <div className={`h-2.5 w-2.5 rounded-full ${getHealthColor(deal.healthScore)} shadow-sm`} />
                          <span className="text-sm font-bold w-6">{deal.healthScore}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      {getAiFlagBadge(deal.aiFlag)}
                    </td>
                    <td className="px-5 py-4 text-right text-sm text-muted-foreground hidden lg:table-cell">
                      {new Date(deal.lastActivity).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </td>
                  </motion.tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
