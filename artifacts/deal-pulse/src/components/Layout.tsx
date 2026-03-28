import { ReactNode } from "react";
import { Bell, Search, Settings, Activity } from "lucide-react";
import { Link } from "wouter";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Deep Blue Header */}
      <header className="h-16 bg-primary text-primary-foreground flex items-center justify-between px-6 shadow-md z-10 relative">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 group cursor-pointer">
            <div className="bg-white/10 p-2 rounded-lg group-hover:bg-white/20 transition-colors">
              <Activity className="h-5 w-5 text-blue-300" />
            </div>
            <span className="text-xl font-display font-bold tracking-wide">DealPulse</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-primary-foreground/80">
            <a href="#" className="text-white hover:text-white transition-colors">Pipeline</a>
            <a href="#" className="hover:text-white transition-colors">Forecasting</a>
            <a href="#" className="hover:text-white transition-colors">Accounts</a>
            <a href="#" className="hover:text-white transition-colors">Analytics</a>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary-foreground/50" />
            <input 
              type="text" 
              placeholder="Search deals..." 
              className="bg-primary-foreground/10 border-transparent text-sm rounded-full pl-9 pr-4 py-1.5 focus:outline-none focus:bg-primary-foreground/20 focus:ring-2 focus:ring-blue-400/50 w-64 transition-all text-white placeholder:text-primary-foreground/50"
            />
          </div>
          
          <button className="p-2 rounded-full hover:bg-primary-foreground/10 transition-colors relative">
            <Bell className="h-5 w-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full border-2 border-primary"></span>
          </button>
          
          <button className="p-2 rounded-full hover:bg-primary-foreground/10 transition-colors">
            <Settings className="h-5 w-5" />
          </button>
          
          <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-blue-400 to-indigo-500 border-2 border-primary-foreground/20 flex items-center justify-center font-bold text-xs shadow-sm cursor-pointer ml-2 hover:scale-105 transition-transform">
            AE
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col p-4 md:p-6 lg:p-8 max-w-[1800px] mx-auto w-full overflow-hidden">
        {children}
      </main>
    </div>
  );
}
