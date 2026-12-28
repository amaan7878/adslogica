import { AdSlotFrame } from '../components/AdSlotFrame';
import type { AdSlotConfig } from '../types';

interface AdsterraSlotProps {
  slot: AdSlotConfig;
}

/**
 * Isolated Adsterra slot component.
 * In Phase 2, mount the unmodified Adsterra publisher script/container here when `slot.enabled` is true.
 */
export function AdsterraSlot({ slot }: AdsterraSlotProps) {
  return (
    <div className={slot.gridClass}>
      <AdSlotFrame
        network="adsterra"
        slot={slot}
        accentClass="border-purple-500/35 hover:border-purple-400/60"
      >
        {/* Phase 2: Render unmodified Adsterra embed container here when slot.enabled === true */}
      </AdSlotFrame>
    </div>
  );
}
