import { Link } from 'react-router-dom';
import { Cookie } from 'lucide-react';

interface FooterProps {
  onOpenCookieSettings: () => void;
}

const CURRENT_YEAR = new Date().getFullYear();

export function Footer({ onOpenCookieSettings }: FooterProps) {
  const year = CURRENT_YEAR;

  return (
    <footer className="mt-20 border-t border-purple-500/20 bg-[#06040d]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link to="/" className="font-display text-xl font-bold text-white">
              Ads<span className="text-purple-400">Logica</span>
            </Link>
            <p className="mt-3 max-w-md text-sm text-slate-400 leading-relaxed">
              AdsLogica is a modern web arcade, utility toolkit, and digital entertainment platform engineered with clean, isolated ad-network architecture.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-200">
              Platform
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li>
                <Link to="/about" className="hover:text-purple-300 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-purple-300 transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <a href="/#games-section" className="hover:text-purple-300 transition-colors">
                  Online Games
                </a>
              </li>
              <li>
                <a href="/#tools-section" className="hover:text-purple-300 transition-colors">
                  Useful Tools
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-200">
              Legal &amp; Privacy
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li>
                <Link to="/privacy-policy" className="hover:text-purple-300 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-purple-300 transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCookieSettings}
                  className="inline-flex items-center gap-1.5 text-purple-300 hover:text-purple-200 transition-colors cursor-pointer"
                >
                  <Cookie className="h-3.5 w-3.5" />
                  Cookie Preferences
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>&copy; {year} AdsLogica. All rights reserved.</p>
          <p className="font-mono">Phase 1 Architecture • Zero Fake Ads</p>
        </div>
      </div>
    </footer>
  );
}
