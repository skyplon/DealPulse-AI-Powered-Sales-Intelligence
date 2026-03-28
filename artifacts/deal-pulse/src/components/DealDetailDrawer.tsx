import { useGetDeal } from "@workspace/api-client-react";
import { X, Sparkles, Phone, Mail, Calendar, Target, CheckCircle2, ArrowRight } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface DealDetailDrawerProps {
  dealId: number | null;
  onClose: () => void;
}

export function DealDetailDrawer({ dealId, onClose }: DealDetailDrawerProps) {
  // Pass enabled: !!dealId, wait actually the generated hook handles this
  // We'll pass `dealId || 0` and it won't fetch if 0 assuming `enabled: !!id` is in the hook.
  const { data: deal, isLoading } = useGetDeal(dealId || 0, {
    query: {
      enabled: !!dealId,
    }
  });

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(value);
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'call': return <Phone className="h-4 w-4 text-indigo-500" />;
      case 'email': return <Mail className="h-4 w-4 text-emerald-500" />;
      case 'meeting': return <Calendar className="h-4 w-4 text-amber-500" />;
      default: return <Target className="h-4 w-4 text-gray-500" />;
    }
  };

  if (!dealId) {
    return (
      <div className="h-full bg-card border border-border/60 rounded-2xl shadow-sm flex flex-col items-center justify-center p-8 text-center">
        <img 
          src={`${import.meta.env.BASE_URL}images/empty-state.png`} 
          alt="Select a deal" 
          className="w-48 h-48 object-cover rounded-full shadow-lg mb-6 opacity-90 ring-4 ring-background"
        />
        <h3 className="text-xl font-display font-bold text-foreground">AI Deal Intelligence</h3>
        <p className="text-muted-foreground mt-2 max-w-xs">Select a deal from the pipeline to view AI-generated insights, risk analysis, and recommended next actions.</p>
      </div>
    );
  }

  if (isLoading || !deal) {
    return (
      <div className="h-full bg-card border border-border/60 rounded-2xl shadow-sm p-6 flex flex-col gap-6 animate-pulse">
        <div className="flex justify-between items-start">
          <div>
            <div className="h-8 w-48 bg-muted rounded mb-2"></div>
            <div className="h-4 w-24 bg-muted rounded"></div>
          </div>
          <div className="h-8 w-8 bg-muted rounded-full"></div>
        </div>
        <div className="h-32 w-full bg-muted rounded-xl"></div>
        <div className="h-48 w-full bg-muted rounded-xl"></div>
      </div>
    );
  }

  return (
    <div className="h-full bg-card border border-border/60 rounded-2xl shadow-xl flex flex-col overflow-hidden relative">
      {/* Header */}
      <div className="p-5 border-b border-border/50 bg-muted/10 flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-display font-bold text-foreground">{deal.accountName}</h2>
          <div className="flex items-center gap-3 mt-2 text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{formatCurrency(deal.dealValue)}</span>
            <span>•</span>
            <span>{deal.stage}</span>
            <span>•</span>
            <span className="text-primary font-medium">{deal.owner}</span>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="p-2 rounded-full hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-5 space-y-6">
        
        {/* AI Insight Card */}
        <div className="rounded-xl bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30 border border-indigo-100 dark:border-indigo-900/50 p-5 shadow-inner">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            <h3 className="font-display font-bold text-indigo-950 dark:text-indigo-200">AI Deal Summary</h3>
          </div>
          <p className="text-sm leading-relaxed text-indigo-900/80 dark:text-indigo-200/80">
            {deal.aiSummary}
          </p>
          
          <div className="mt-4 pt-4 border-t border-indigo-200/50 dark:border-indigo-800/50">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 shrink-0 bg-white dark:bg-black rounded-full shadow-sm p-1">
                <Target className="h-4 w-4 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-purple-700 dark:text-purple-400 mb-1">Recommended Action</h4>
                <p className="text-sm font-medium text-foreground">{deal.recommendedNextAction}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="p-4 rounded-xl bg-muted/30 border border-border/50">
            <p className="text-xs font-medium text-muted-foreground mb-1 uppercase tracking-wider">Expected Close</p>
            <p className="text-lg font-semibold text-foreground">
              {new Date(deal.closeDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </p>
          </div>
          <div className="p-4 rounded-xl bg-muted/30 border border-border/50">
            <p className="text-xs font-medium text-muted-foreground mb-1 uppercase tracking-wider">Health Score</p>
            <div className="flex items-center gap-2">
              <p className="text-lg font-semibold text-foreground">{deal.healthScore}/100</p>
              <div className={`h-2 w-full max-w-[60px] rounded-full bg-muted overflow-hidden`}>
                <div 
                  className={`h-full rounded-full ${deal.healthScore >= 70 ? 'bg-emerald-500' : deal.healthScore >= 40 ? 'bg-amber-500' : 'bg-red-500'}`}
                  style={{ width: `${deal.healthScore}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Activity Timeline */}
        <div>
          <h3 className="font-display font-bold text-foreground mb-4 flex items-center gap-2">
            <ActivityIcon className="h-4 w-4 text-muted-foreground" />
            Recent Activity
          </h3>
          <div className="relative pl-3 border-l-2 border-border/60 space-y-6 ml-2">
            {deal.activityTimeline.map((activity, i) => (
              <div key={i} className="relative pl-6">
                {/* Timeline Dot */}
                <span className="absolute -left-[35px] top-0 bg-background border-2 border-border rounded-full p-1.5 shadow-sm">
                  {getActivityIcon(activity.type)}
                </span>
                
                <div className="flex flex-col">
                  <span className="text-xs font-medium text-muted-foreground mb-0.5">
                    {formatDistanceToNow(new Date(activity.date), { addSuffix: true })}
                  </span>
                  <p className="text-sm text-foreground">{activity.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Action Footer */}
      <div className="p-4 border-t border-border/50 bg-muted/20 flex gap-3">
        <button className="flex-1 px-4 py-2.5 rounded-xl font-medium border border-border bg-card text-foreground hover:bg-muted transition-colors shadow-sm">
          Log Activity
        </button>
        <button className="flex-[2] px-4 py-2.5 rounded-xl font-medium bg-primary text-primary-foreground hover:bg-primary/90 shadow-md shadow-primary/20 transition-all flex items-center justify-center gap-2 group">
          <CheckCircle2 className="h-4 w-4" />
          Execute Next Action
          <ArrowRight className="h-4 w-4 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
        </button>
      </div>
    </div>
  );
}

function ActivityIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinelinejoin="round" className={className}>
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  );
}
