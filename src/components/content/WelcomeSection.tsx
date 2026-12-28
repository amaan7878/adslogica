import { Gamepad2, Wrench, Sparkles, ArrowDown } from 'lucide-react';

export function WelcomeSection() {
  return (
    <section
      id="welcome-section"
      aria-labelledby="welcome-heading"
      className="relative overflow-hidden rounded-3xl border border-purple-500/30 bg-gradient-to-br from-[#130a2a] via-[#0c071b] to-[#080512] p-6 sm:p-10 lg:p-12 neon-glow-purple"
    >
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-purple-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-fuchsia-600/15 blur-3xl" />

      <div className="relative z-10 max-w-3xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/15 px-3.5 py-1 text-xs font-medium text-purple-200">
          <Sparkles className="h-3.5 w-3.5 text-purple-300" />
          Welcome to AdsLogica
        </div>

        <h1
          id="welcome-heading"
          className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
        >
          Play, Build &amp; Explore in One{' '}
          <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
            Neon Digital Hub
          </span>
        </h1>

        <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
          Dive into instant browser arcade games, fast developer &amp; creator utility tools, and interactive entertainment—built with a responsive, mobile-first dark interface.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="#games-section"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_0_20px_rgba(168,85,247,0.45)] transition hover:from-purple-500 hover:to-fuchsia-500"
          >
            <Gamepad2 className="h-4 w-4" />
            Play Online Games
          </a>
          <a
            href="#tools-section"
            className="inline-flex items-center gap-2 rounded-xl border border-purple-500/35 bg-purple-500/10 px-5 py-3 text-sm font-semibold text-purple-200 transition hover:border-purple-400 hover:bg-purple-500/20 hover:text-white"
          >
            <Wrench className="h-4 w-4" />
            Open Utility Tools
          </a>
          <a
            href="#entertainment-section"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-5 py-3 text-sm font-medium text-slate-300 transition hover:border-cyan-500/40 hover:text-white"
          >
            Explore Entertainment
            <ArrowDown className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
