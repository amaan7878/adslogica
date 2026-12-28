import { Layers3 } from 'lucide-react';
import { ADSTERRA_META, ADSTERRA_SLOTS } from './adsterra.config';
import { AdsterraSlot } from './AdsterraSlot';

export function AdsterraSection() {
  return (
    <section
      id="adsterra-section"
      aria-labelledby="adsterra-heading"
      className="relative rounded-2xl border border-purple-500/30 bg-[#0b0718]/90 p-5 sm:p-7 neon-glow-purple"
    >
      <div className="mb-6 flex flex-col gap-3 border-b border-purple-500/20 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-purple-500/15 px-3 py-1 text-xs font-medium text-purple-300 border border-purple-500/30">
            <Layers3 className="h-3.5 w-3.5" />
            {ADSTERRA_META.badge}
          </div>
          <h2
            id="adsterra-heading"
            className="mt-2.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            {ADSTERRA_META.title}
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-400">
            {ADSTERRA_META.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 self-start rounded-xl bg-slate-900/80 px-3.5 py-2 font-mono text-xs text-slate-300 border border-purple-500/20">
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          <span>{ADSTERRA_SLOTS.length} Slots Reserved</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {ADSTERRA_SLOTS.map((slot) => (
          <AdsterraSlot key={slot.slotKey} slot={slot} />
        ))}
      </div>
    </section>
  );
}
