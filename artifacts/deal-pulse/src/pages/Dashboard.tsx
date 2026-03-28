import { useState } from "react";
import { Layout } from "@/components/Layout";
import { KpiGrid } from "@/components/KpiGrid";
import { DealTable } from "@/components/DealTable";
import { DealDetailDrawer } from "@/components/DealDetailDrawer";
import { motion, AnimatePresence } from "framer-motion";

export default function Dashboard() {
  const [selectedDealId, setSelectedDealId] = useState<number | null>(null);

  return (
    <Layout>
      <div className="flex flex-col h-full gap-6">
        
        {/* Top Header & Context */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 shrink-0">
          <div>
            <h1 className="text-3xl font-display font-extrabold text-foreground tracking-tight">DealPulse Overview</h1>
            <p className="text-muted-foreground mt-1">AI-driven insights to accelerate your pipeline and reduce risk.</p>
          </div>
          <button className="px-4 py-2 bg-white dark:bg-muted border border-border shadow-sm rounded-xl text-sm font-medium hover:bg-gray-50 dark:hover:bg-muted/80 transition-colors">
            Generate Report
          </button>
        </div>

        {/* Top KPI Cards */}
        <KpiGrid />

        {/* Main Interface: Table + Detail Drawer */}
        <div className="flex-1 flex gap-6 min-h-0 relative">
          
          {/* Main Table Column */}
          <div className="flex-1 min-w-0 transition-all duration-300">
            <DealTable 
              onSelectDeal={setSelectedDealId} 
              selectedDealId={selectedDealId} 
            />
          </div>

          {/* Right Detail Panel - Uses Framer Motion for smooth sliding */}
          <AnimatePresence initial={false} mode="wait">
            <motion.div 
              key={selectedDealId ? "open" : "closed"}
              initial={{ width: 0, opacity: 0, scale: 0.95 }}
              animate={{ 
                width: selectedDealId ? '400px' : '400px', 
                opacity: 1, 
                scale: 1 
              }}
              className={`shrink-0 h-full origin-right xl:w-[480px] hidden lg:block`}
            >
              <DealDetailDrawer 
                dealId={selectedDealId} 
                onClose={() => setSelectedDealId(null)} 
              />
            </motion.div>
          </AnimatePresence>

          {/* Mobile Overlay for Drawer */}
          <AnimatePresence>
            {selectedDealId && (
              <motion.div 
                initial={{ x: '100%', opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: '100%', opacity: 0 }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="fixed inset-0 z-50 lg:hidden p-4 bg-background/80 backdrop-blur-sm"
              >
                <DealDetailDrawer 
                  dealId={selectedDealId} 
                  onClose={() => setSelectedDealId(null)} 
                />
              </motion.div>
            )}
          </AnimatePresence>
          
        </div>
      </div>
    </Layout>
  );
}
