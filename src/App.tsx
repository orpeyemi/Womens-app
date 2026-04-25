import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home, Lightbulb, PenTool, Layout, Camera, Link as LinkIcon, Menu, X } from 'lucide-react';
import { cn } from './lib/utils';
import { AppView } from './types';

// Components (will be created in separate files, but for now placeholders or integrated)
import Dashboard from './components/Dashboard';
import IdeaGenerator from './components/IdeaGenerator';
import ContentSuite from './components/ContentSuite';
import GrowthStrategy from './components/GrowthStrategy';
import PromptVault from './components/PromptVault';
import ResourceHub from './components/ResourceHub';

export default function App() {
  const [view, setView] = useState<AppView>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Home', icon: Home },
    { id: 'ideas', label: 'Ideas', icon: Lightbulb },
    { id: 'content', label: 'Content', icon: PenTool },
    { id: 'planner', label: 'Planner', icon: Layout },
    { id: 'vault', label: 'Vault', icon: Camera },
    { id: 'hub', label: 'Hub', icon: LinkIcon },
  ];

  return (
    <div className="min-h-screen bg-cream-100 flex flex-col md:flex-row">
      {/* Mobile Header */}
      <header className="md:hidden flex items-center justify-between p-4 bg-white border-b border-sage-200 sticky top-0 z-50">
        <h1 className="text-xl font-display font-semibold text-terracotta-600">Mother-Preneur</h1>
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 hover:bg-cream-200 rounded-full transition-colors"
          id="mobile-menu-toggle"
        >
          {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Sidebar for Desktop / Mobile Overlay */}
      <AnimatePresence>
        {(isSidebarOpen || window.innerWidth >= 768) && (
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className={cn(
              "fixed md:static inset-y-0 left-0 w-72 bg-white border-r border-sage-200 z-50 flex flex-col",
              !isSidebarOpen && "hidden md:flex"
            )}
            id="sidebar-navigation"
          >
            <div className="p-8 hidden md:block">
              <h1 className="text-2xl font-display font-semibold text-terracotta-600 leading-tight">
                Mother-Preneur <br />
                <span className="text-sage-500 font-medium text-lg">Success Suite</span>
              </h1>
            </div>

            <nav className="flex-1 px-4 space-y-2 py-4 md:py-0">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setView(item.id as AppView);
                    setIsSidebarOpen(false);
                  }}
                  className={cn(
                    "w-full flex items-center space-x-4 px-4 py-3 rounded-2xl transition-all duration-300 group",
                    view === item.id 
                      ? "bg-terracotta-50 text-terracotta-600 shadow-sm" 
                      : "text-slate-500 hover:bg-sage-50 hover:text-sage-600"
                  )}
                  id={`nav-${item.id}`}
                >
                  <item.icon size={20} className={cn(
                    "transition-transform group-hover:scale-110",
                    view === item.id ? "text-terracotta-600" : "text-slate-400 group-hover:text-sage-500"
                  )} />
                  <span className="font-medium">{item.label}</span>
                </button>
              ))}
            </nav>

            <div className="p-8 mt-auto italic text-xs text-slate-400 border-t border-sage-100">
              "Building dreams between nap times." — Suite 2026
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <main className="flex-1 overflow-auto">
        <div className="max-w-5xl mx-auto p-6 md:p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              {view === 'dashboard' && <Dashboard setView={setView} />}
              {view === 'ideas' && <IdeaGenerator />}
              {view === 'content' && <ContentSuite />}
              {view === 'planner' && <GrowthStrategy />}
              {view === 'vault' && <PromptVault />}
              {view === 'hub' && <ResourceHub />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Mobile Navigation Bar (Always Visible) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-sage-200 flex items-center justify-around z-40 px-2 pb-safe">
        {navItems.slice(0, 5).map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id as AppView)}
            className={cn(
              "p-2 rounded-xl transition-all",
              view === item.id ? "text-terracotta-600 scale-110" : "text-slate-400"
            )}
            id={`bottom-nav-${item.id}`}
          >
            <item.icon size={22} />
          </button>
        ))}
      </nav>
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/10 backdrop-blur-sm z-45 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
}
