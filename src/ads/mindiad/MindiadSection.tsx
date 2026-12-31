import { Radio } from 'lucide-react';
import { MINDIAD_META, MINDIAD_SLOTS } from './mindiad.config';
import { MindiadSlot } from './MindiadSlot';

export function MindiadSection() {
  return (
    <section
      id="mindiad-section"
      aria-labelledby="mindiad-heading"
      className="relative rounded-2xl border border-emerald-500/30 bg-[#071512]/90 p-5 sm:p-7 shadow-[0_0_24px_-6px_rgba(16,185,129,0.25)]"
    >
      <div className="mb-6 flex flex-col gap-3 border-b border-emerald-500/20 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-300 border border-emerald-500/30">
            <Radio className="h-3.5 w-3.5" />
            {MINDIAD_META.badge}
          </div>
          <h2
            id="mindiad-heading"
            className="mt-2.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            {MINDIAD_META.title}
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-400">
            {MINDIAD_META.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 self-start rounded-xl bg-slate-900/80 px-3.5 py-2 font-mono text-xs text-slate-300 border border-emerald-500/20">
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          <span>{MINDIAD_SLOTS.length} Slots Reserved</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {MINDIAD_SLOTS.map((slot) => (
          <MindiadSlot key={slot.slotKey} slot={slot} />
        ))}
      </div>
    </section>
  );
}
