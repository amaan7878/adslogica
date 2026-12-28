import { Gamepad2, ShieldCheck, Wrench } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-purple-500/25 bg-[#0c0819]/90 p-6 sm:p-10">
        <span className="font-mono text-xs uppercase tracking-widest text-purple-400">
          About AdsLogica
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
          Built for Speed, Utility &amp; Clean Monetization
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
          AdsLogica is a digital entertainment and utility hub combining instant browser arcade games, client-side developer tools, and curated tech culture in a responsive, neon-purple gaming interface.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-purple-500/20 bg-[#080512] p-4">
            <Gamepad2 className="h-6 w-6 text-purple-400" />
            <h2 className="mt-3 font-display text-base font-semibold text-white">Instant Arcade</h2>
            <p className="mt-1 text-xs text-slate-400">
              Lightweight games engineered to run smoothly on mobile and desktop browsers.
            </p>
          </div>
          <div className="rounded-2xl border border-cyan-500/20 bg-[#080512] p-4">
            <Wrench className="h-6 w-6 text-cyan-400" />
            <h2 className="mt-3 font-display text-base font-semibold text-white">Private Utilities</h2>
            <p className="mt-1 text-xs text-slate-400">
              Everyday tools that execute locally without sending your data to external servers.
            </p>
          </div>
          <div className="rounded-2xl border border-fuchsia-500/20 bg-[#080512] p-4">
            <ShieldCheck className="h-6 w-6 text-fuchsia-400" />
            <h2 className="mt-3 font-display text-base font-semibold text-white">Isolated Ad Slots</h2>
            <p className="mt-1 text-xs text-slate-400">
              Modular, layout-shift-safe containers built to respect third-party ad network guidelines.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
