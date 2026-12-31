import { useState } from 'react';
import { Cookie, ShieldCheck, X } from 'lucide-react';
import { Link } from 'react-router-dom';

export interface CookiePreferences {
  essential: true;
  analytics: boolean;
  advertising: boolean;
  savedAt: string;
}

const STORAGE_KEY = 'adslogica_cookie_prefs';

function getStoredCookiePrefs(): CookiePreferences | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CookiePreferences) : null;
  } catch {
    return null;
  }
}

interface CookieConsentProps {
  forceOpenModal: boolean;
  onCloseModal: () => void;
}

export function CookieConsent({ forceOpenModal, onCloseModal }: CookieConsentProps) {
  const [stored, setStored] = useState<CookiePreferences | null>(() => getStoredCookiePrefs());
  const [analytics, setAnalytics] = useState(stored?.analytics ?? true);
  const [advertising, setAdvertising] = useState(stored?.advertising ?? true);
  const [showPrefs, setShowPrefs] = useState(false);

  const modalVisible = forceOpenModal || showPrefs;

  const savePrefs = (nextAnalytics: boolean, nextAdvertising: boolean) => {
    const prefs: CookiePreferences = {
      essential: true,
      analytics: nextAnalytics,
      advertising: nextAdvertising,
      savedAt: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    setStored(prefs);
    setAnalytics(nextAnalytics);
    setAdvertising(nextAdvertising);
    setShowPrefs(false);
    onCloseModal();
  };

  return (
    <>
      {/* Bottom Banner when not yet consented */}
      {!stored && !modalVisible && (
        <div
          role="region"
          aria-label="Cookie consent"
          className="fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-4xl rounded-2xl border border-purple-500/35 bg-[#0e091e]/95 p-4 shadow-[0_0_30px_rgba(0,0,0,0.7)] backdrop-blur-xl sm:p-5"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <Cookie className="mt-0.5 h-5 w-5 shrink-0 text-purple-400" />
              <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                AdsLogica uses essential cookies for site functionality and configurable preferences for analytics and future advertising partners (Adsterra, AADS, Monetag, Mindiad). Read our{' '}
                <Link to="/privacy-policy" className="text-purple-300 underline hover:text-purple-200">
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setShowPrefs(true)}
                className="rounded-lg border border-purple-500/35 bg-purple-500/10 px-3 py-2 text-xs font-medium text-purple-200 hover:bg-purple-500/20 cursor-pointer"
              >
                Customize
              </button>
              <button
                type="button"
                onClick={() => savePrefs(false, false)}
                className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-300 hover:text-white cursor-pointer"
              >
                Essential Only
              </button>
              <button
                type="button"
                onClick={() => savePrefs(true, true)}
                className="rounded-lg bg-gradient-to-r from-purple-600 to-fuchsia-600 px-4 py-2 text-xs font-semibold text-white hover:from-purple-500 hover:to-fuchsia-500 cursor-pointer"
              >
                Accept All
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Preferences Modal */}
      {modalVisible && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-modal-title"
        >
          <div className="relative w-full max-w-lg rounded-2xl border border-purple-500/35 bg-[#0e091d] p-6 shadow-[0_0_40px_rgba(168,85,247,0.3)]">
            <button
              type="button"
              onClick={() => {
                setShowPrefs(false);
                onCloseModal();
              }}
              aria-label="Close cookie preferences"
              className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-purple-500/15 hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-5 w-5 text-purple-400" />
              <h2 id="cookie-modal-title" className="font-display text-xl font-bold text-white">
                Privacy &amp; Cookie Controls
              </h2>
            </div>
            <p className="mt-1.5 text-xs text-slate-400">
              Manage your consent preferences for AdsLogica. Changes are saved locally in your browser.
            </p>

            <div className="mt-5 space-y-3">
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#080512] p-3.5">
                <div>
                  <p className="text-sm font-semibold text-white">Essential Cookies</p>
                  <p className="text-xs text-slate-400">Required for navigation, security, and saving preferences.</p>
                </div>
                <span className="rounded-md bg-emerald-500/15 px-2.5 py-1 font-mono text-[11px] text-emerald-300 border border-emerald-500/30">
                  Always Active
                </span>
              </div>

              <label className="flex items-center justify-between rounded-xl border border-purple-500/20 bg-[#080512] p-3.5 cursor-pointer">
                <div className="pr-3">
                  <p className="text-sm font-semibold text-white">Analytics &amp; Performance</p>
                  <p className="text-xs text-slate-400">Helps us improve game speed and tool reliability.</p>
                </div>
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                  className="h-4 w-4 accent-purple-500"
                />
              </label>

              <label className="flex items-center justify-between rounded-xl border border-purple-500/20 bg-[#080512] p-3.5 cursor-pointer">
                <div className="pr-3">
                  <p className="text-sm font-semibold text-white">Advertising Partners</p>
                  <p className="text-xs text-slate-400">
                    Controls consent for third-party networks (Adsterra, AADS, Monetag, Mindiad) when enabled.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={advertising}
                  onChange={(e) => setAdvertising(e.target.checked)}
                  className="h-4 w-4 accent-purple-500"
                />
              </label>
            </div>

            <div className="mt-6 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => savePrefs(false, false)}
                className="rounded-xl border border-slate-700 px-4 py-2 text-xs font-medium text-slate-300 hover:text-white cursor-pointer"
              >
                Reject Non-Essential
              </button>
              <button
                type="button"
                onClick={() => savePrefs(analytics, advertising)}
                className="rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
