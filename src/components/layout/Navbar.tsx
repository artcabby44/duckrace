import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Play, History } from 'lucide-react';

const NAV_LINKS = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/race', label: 'Race', icon: Play },
  { to: '/history', label: 'History', icon: History },
];

export function Navbar() {
  const { pathname } = useLocation();

  return (
    <nav
      className="sticky top-0 z-40 border-b border-slate-800"
      style={{ background: 'rgba(15,23,42,0.92)', backdropFilter: 'blur(20px)' }}
      aria-label="Main navigation"
    >
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 font-black text-xl gradient-text hover:opacity-80 transition-opacity"
          aria-label="Duck Race home"
        >
          <span className="text-2xl">🦆</span>
          Duck Race
        </Link>

        {/* Nav links */}
        <div className="flex items-center gap-1" role="menubar">
          {NAV_LINKS.map(({ to, label, icon: Icon }) => {
            const active = pathname === to || (to !== '/' && pathname.startsWith(to));
            return (
              <Link
                key={to}
                to={to}
                role="menuitem"
                className={`relative flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-sm transition-colors ${
                  active ? 'text-amber-400' : 'text-slate-400 hover:text-slate-200'
                }`}
                aria-current={active ? 'page' : undefined}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{label}</span>
                {active && (
                  <motion.div
                    layoutId="nav-active"
                    className="absolute inset-0 bg-amber-500/10 rounded-xl border border-amber-500/20"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
