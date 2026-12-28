import { AdSlotFrame } from '../components/AdSlotFrame';
import type { AdSlotConfig } from '../types';

interface MonetagSlotProps {
  slot: AdSlotConfig;
}

/**
 * Isolated Monetag slot component.
 * In Phase 2, mount the unmodified Monetag script/tag here when `slot.enabled` is true.
 */
export function MonetagSlot({ slot }: MonetagSlotProps) {
  return (
    <div className={slot.gridClass}>
      <AdSlotFrame
        network="monetag"
        slot={slot}
        accentClass="border-fuchsia-500/35 hover:border-fuchsia-400/60"
      >
        {/* Phase 2: Render unmodified Monetag tag/container here when slot.enabled === true */}
      </AdSlotFrame>
    </div>
  );
}
