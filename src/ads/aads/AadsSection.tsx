import { Cpu } from 'lucide-react';
import { AADS_META, AADS_SLOTS } from './aads.config';
import { AadsSlot } from './AadsSlot';

export function AadsSection() {
  return (
    <section
      id="aads-section"
      aria-labelledby="aads-heading"
      className="relative rounded-2xl border border-cyan-500/30 bg-[#080b18]/90 p-5 sm:p-7 shadow-[0_0_24px_-6px_rgba(6,182,212,0.28)]"
    >
      <div className="mb-6 flex flex-col gap-3 border-b border-cyan-500/20 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-medium text-cyan-300 border border-cyan-500/30">
            <Cpu className="h-3.5 w-3.5" />
            {AADS_META.badge}
          </div>
          <h2
            id="aads-heading"
            className="mt-2.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            {AADS_META.title}
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-400">
            {AADS_META.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 self-start rounded-xl bg-slate-900/80 px-3.5 py-2 font-mono text-xs text-slate-300 border border-cyan-500/20">
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          <span>{AADS_SLOTS.length} Slots Reserved</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {AADS_SLOTS.map((slot) => (
          <AadsSlot key={slot.slotKey} slot={slot} />
        ))}
      </div>
    </section>
  );
}
