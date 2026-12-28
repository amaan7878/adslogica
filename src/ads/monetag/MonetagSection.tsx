import { Sparkles } from 'lucide-react';
import { MONETAG_META, MONETAG_SLOTS } from './monetag.config';
import { MonetagSlot } from './MonetagSlot';

export function MonetagSection() {
  return (
    <section
      id="monetag-section"
      aria-labelledby="monetag-heading"
      className="relative rounded-2xl border border-fuchsia-500/30 bg-[#110718]/90 p-5 sm:p-7 shadow-[0_0_24px_-6px_rgba(217,70,239,0.28)]"
    >
      <div className="mb-6 flex flex-col gap-3 border-b border-fuchsia-500/20 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-fuchsia-500/15 px-3 py-1 text-xs font-medium text-fuchsia-300 border border-fuchsia-500/30">
            <Sparkles className="h-3.5 w-3.5" />
            {MONETAG_META.badge}
          </div>
          <h2
            id="monetag-heading"
            className="mt-2.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            {MONETAG_META.title}
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-400">
            {MONETAG_META.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 self-start rounded-xl bg-slate-900/80 px-3.5 py-2 font-mono text-xs text-slate-300 border border-fuchsia-500/20">
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          <span>{MONETAG_SLOTS.length} Slots Reserved</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {MONETAG_SLOTS.map((slot) => (
          <MonetagSlot key={slot.slotKey} slot={slot} />
        ))}
      </div>
    </section>
  );
}
