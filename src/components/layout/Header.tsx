import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, LogIn, UserPlus, Gamepad2, Wrench, Sparkles, Shield } from 'lucide-react';

interface HeaderProps {
  onOpenAuth: (mode: 'login' | 'signup') => void;
  currentUser: { username: string } | null;
  onLogout: () => void;
}

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Games', to: '/#games-section', icon: Gamepad2 },
  { label: 'Tools', to: '/#tools-section', icon: Wrench },
  { label: 'Entertainment', to: '/#entertainment-section', icon: Sparkles },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Header({ onOpenAuth, currentUser, onLogout }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const handleNavClick = (to: string) => {
    setMobileOpen(false);
    if (to.startsWith('/#') && location.pathname === '/') {
      const id = to.slice(2);
      const el = document.getElementById(id);
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-purple-500/20 bg-[#07050f]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 group"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 via-fuchsia-600 to-cyan-500 p-0.5 shadow-[0_0_18px_rgba(168,85,247,0.55)] transition-transform group-hover:scale-105">
            <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-[#090614]">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 text-purple-300"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-display text-lg font-bold tracking-tight text-white neon-text-glow">
              Ads<span className="text-purple-400">Logica</span>
            </span>
            <span className="hidden text-[10px] font-mono uppercase tracking-widest text-slate-400 sm:block">
              Arcade • Tools • Hub
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              onClick={() => handleNavClick(item.to)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-purple-500/10 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Auth Actions + Mobile Hamburger */}
        <div className="flex items-center gap-2.5">
          {currentUser ? (
            <div className="hidden items-center gap-2 sm:flex">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-purple-500/30 bg-purple-500/10 px-3 py-1.5 text-xs font-medium text-purple-200">
                <Shield className="h-3.5 w-3.5 text-purple-400" />
                {currentUser.username}
              </span>
              <button
                type="button"
                onClick={onLogout}
                className="rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-purple-500/40 hover:text-white"
              >
                Log Out
              </button>
            </div>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <button
                type="button"
                onClick={() => onOpenAuth('login')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-purple-500/30 bg-purple-500/10 px-3.5 py-2 text-sm font-medium text-purple-200 transition hover:border-purple-400 hover:bg-purple-500/20 hover:text-white cursor-pointer"
              >
                <LogIn className="h-4 w-4" />
                Login
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth('signup')}
                className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-purple-600 to-fuchsia-600 px-3.5 py-2 text-sm font-semibold text-white shadow-[0_0_16px_rgba(168,85,247,0.45)] transition hover:from-purple-500 hover:to-fuchsia-500 cursor-pointer"
              >
                <UserPlus className="h-4 w-4" />
                Sign Up
              </button>
            </div>
          )}

          {/* Hamburger Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-purple-500/30 bg-[#120c24] text-slate-200 transition hover:border-purple-400 hover:text-white lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Hamburger Drawer */}
      {mobileOpen && (
        <div className="border-t border-purple-500/20 bg-[#0b0718]/98 px-4 pb-5 pt-3 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => handleNavClick(item.to)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-purple-500/15 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-2 border-t border-purple-500/20 pt-4 sm:hidden">
            {currentUser ? (
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-purple-300">
                  Signed in as {currentUser.username}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onLogout();
                    setMobileOpen(false);
                  }}
                  className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-300"
                >
                  Log Out
                </button>
              </div>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAuth('login');
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-purple-500/35 bg-purple-500/10 px-4 py-2.5 text-sm font-medium text-purple-200"
                >
                  <LogIn className="h-4 w-4" />
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAuth('signup');
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-fuchsia-600 px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <UserPlus className="h-4 w-4" />
                  Sign Up
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
