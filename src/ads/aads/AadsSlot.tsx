import { AdSlotFrame } from '../components/AdSlotFrame';
import type { AdSlotConfig } from '../types';

interface AadsSlotProps {
  slot: AdSlotConfig;
}

/**
 * Isolated AADS slot component.
 * In Phase 2, render the exact unmodified AADS iframe/unit code when `slot.enabled` is true.
 */
export function AadsSlot({ slot }: AadsSlotProps) {
  return (
    <div className={slot.gridClass}>
      <AdSlotFrame
        network="aads"
        slot={slot}
        accentClass="border-cyan-500/35 hover:border-cyan-400/60"
      >
        {/* Phase 2: Render unmodified AADS unit embed here when slot.enabled === true */}
      </AdSlotFrame>
    </div>
  );
}
