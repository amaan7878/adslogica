import { AdSlotFrame } from '../components/AdSlotFrame';
import type { AdSlotConfig } from '../types';

interface MindiadSlotProps {
  slot: AdSlotConfig;
}

/**
 * Isolated Mindiad slot component.
 * In Phase 2, mount the unmodified Mindiad zone code here when `slot.enabled` is true.
 */
export function MindiadSlot({ slot }: MindiadSlotProps) {
  return (
    <div className={slot.gridClass}>
      <AdSlotFrame
        network="mindiad"
        slot={slot}
        accentClass="border-emerald-500/35 hover:border-emerald-400/60"
      >
        {/* Phase 2: Render unmodified Mindiad ad zone embed here when slot.enabled === true */}
      </AdSlotFrame>
    </div>
  );
}
