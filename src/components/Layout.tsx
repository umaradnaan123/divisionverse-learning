import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  BookOpen,
  Calculator,
  ChevronRight,
  Flame,
  Home,
  LayoutDashboard,
  Menu,
  Moon,
  Sparkles,
  Sun,
  Table,
  Target,
  Trophy,
  X,
  Info,
  Divide,
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';

const navItems = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/learn', label: 'Learn Division', icon: BookOpen },
  { to: '/tricks', label: 'Division Tricks', icon: Sparkles },
  { to: '/tables', label: 'Division Tables', icon: Table },
  { to: '/long-division', label: 'Long Division', icon: Divide },
  { to: '/playground', label: 'Playground', icon: Calculator },
  { to: '/practice', label: 'Practice', icon: Target },
  { to: '/daily-challenge', label: 'Daily Challenge', icon: Trophy },
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/about', label: 'About', icon: Info },
];

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { progress, toggleDarkMode } = useProgress();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const currentNav = navItems.find((n) => n.to === location.pathname);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-blue-50/50 to-purple-50/60 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950/40">
      <header className="sticky top-0 z-40 border-b border-slate-200/70 dark:border-slate-800/80 glass-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/25 font-extrabold text-xl">
              ÷
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
                DivisionVerse
              </span>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium -mt-1 hidden sm:block">
                Master Division Easily
              </p>
            </div>
          </Link>

          <nav aria-label="Main Navigation" className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `px-2.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap transition-all ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800/70'
                    }`
                  }
                >
                  <Icon className="w-3.5 h-3.5" />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-100/80 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 text-xs font-bold border border-amber-200 dark:border-amber-800/50"
              title="Daily Learning Streak"
            >
              <Flame className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              <span>{progress.streak}d</span>
            </div>

            <button
              onClick={toggleDarkMode}
              aria-label="Toggle dark mode"
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
            >
              {progress.darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              className="xl:hidden p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="xl:hidden border-t border-slate-200 dark:border-slate-800 px-4 py-3 grid grid-cols-2 sm:grid-cols-3 gap-2 bg-white/95 dark:bg-slate-900/95"
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `px-3 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 ${
                      isActive
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-700 dark:text-slate-300 bg-slate-100/70 dark:bg-slate-800/60'
                    }`
                  }
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>
        )}
      </header>

      {location.pathname !== '/' && (
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <Link to="/" className="hover:text-blue-600 dark:hover:text-blue-400 font-medium">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              {currentNav?.label ?? 'Page'}
            </span>
          </nav>
        </div>
      )}

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {children}
      </main>

      <footer className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white/50 dark:bg-slate-900/50 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-600 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-800 dark:text-slate-200">DivisionVerse</span>
            <span>• Learn division easily without calculators.</span>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
            <Link to="/learn" className="hover:text-blue-600">10 Lessons</Link>
            <Link to="/tricks" className="hover:text-blue-600">Division Tricks</Link>
            <Link to="/tables" className="hover:text-blue-600">Tables 1–20</Link>
            <Link to="/playground" className="hover:text-blue-600">Playground</Link>
            <Link to="/practice" className="hover:text-blue-600">Practice Centre</Link>
            <Link to="/about" className="hover:text-blue-600">About & FAQ</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};
