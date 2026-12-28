import type { ReactNode } from 'react';
import { Code2, Layers, Maximize2, ShieldCheck } from 'lucide-react';
import type { AdNetworkId, AdSlotConfig } from '../types';

interface AdSlotFrameProps {
  network: AdNetworkId;
  slot: AdSlotConfig;
  accentClass?: string;
  /** Phase 2: Real, unmodified network embed/container node rendered when slot.enabled === true */
  children?: ReactNode;
}

const KIND_HEIGHT_FALLBACK: Record<AdSlotConfig['kind'], string> = {
  'horizontal-banner': 'min-h-[96px]',
  'rectangular-banner': 'min-h-[210px]',
  'vertical-banner': 'min-h-[280px]',
  native: 'min-h-[180px]',
  'adaptive-banner': 'min-h-[140px]',
  'social-bar': 'min-h-[110px]',
  popunder: 'min-h-[110px]',
  'in-page-push': 'min-h-[130px]',
  vignette: 'min-h-[130px]',
  onclick: 'min-h-[130px]',
  multitag: 'min-h-[130px]',
};

/**
 * Reusable, layout-shift-safe container for an isolated ad placement.
 * - In Phase 1 (`slot.enabled === false`), renders a clean reserved placeholder without guessing pixel dimensions or loading fake scripts.
 * - In Phase 2 (`slot.enabled === true`), renders `children` inside a dimension-configured wrapper without cropping or distorting the ad.
 */
export function AdSlotFrame({
  network,
  slot,
  accentClass = 'border-purple-500/30 hover:border-purple-400/50',
  children,
}: AdSlotFrameProps) {
  const configuredStyle: React.CSSProperties = slot.dimensions
    ? {
        width: slot.dimensions.width,
        height: slot.dimensions.height,
        minHeight: slot.dimensions.minHeight,
        maxWidth: slot.dimensions.maxWidth,
        aspectRatio: slot.dimensions.aspectRatio,
      }
    : {};

  // Phase 2: When real ad integration is enabled, render the isolated embed container cleanly without cropping.
  if (slot.enabled && children) {
    return (
      <div
        data-ad-network={network}
        data-ad-slot={slot.slotKey}
        data-ad-kind={slot.kind}
        style={configuredStyle}
        className="flex items-center justify-center overflow-visible rounded-xl bg-[#0b0717]/80 border border-purple-500/20"
      >
        {children}
      </div>
    );
  }

  // Phase 1: Development & registration placeholder (no fake IDs, no guessed dimensions, no fake ads).
  const fallbackHeight = KIND_HEIGHT_FALLBACK[slot.kind] ?? 'min-h-[140px]';

  return (
    <div
      data-ad-network={network}
      data-ad-slot={slot.slotKey}
      data-ad-kind={slot.kind}
      data-ad-phase="1-reserved"
      style={configuredStyle}
      className={`group relative flex flex-col justify-between rounded-xl border border-dashed bg-[#0c0819]/75 p-4 transition-all duration-200 ${fallbackHeight} ${accentClass}`}
    >
      {/* Top bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-purple-500/15 px-2 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider text-purple-300 border border-purple-500/25">
            {slot.isScriptIntegrationPoint ? (
              <Code2 className="h-3 w-3" />
            ) : (
              <Layers className="h-3 w-3" />
            )}
            {slot.kind.replace(/-/g, ' ')}
          </span>
        </div>

        <span className="inline-flex items-center gap-1 rounded-full bg-slate-900/90 px-2.5 py-0.5 font-mono text-[10px] text-slate-400 border border-slate-700/70">
          <ShieldCheck className="h-3 w-3 text-emerald-400" />
          Phase 1 Reserved
        </span>
      </div>

      {/* Center info */}
      <div className="my-3 flex flex-col items-center justify-center text-center">
        <p className="font-display text-sm font-semibold text-slate-200">
          {slot.label}
        </p>
        <p className="mt-1 max-w-xs text-xs text-slate-400">
          {slot.description}
        </p>
      </div>

      {/* Footer metadata */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/5 pt-2.5 font-mono text-[10px] text-slate-500">
        <span className="flex items-center gap-1">
          <Maximize2 className="h-3 w-3 text-purple-400/70" />
          Dimensions: Configurable (Pending)
        </span>
        <span>Slot: {slot.slotKey}</span>
      </div>
    </div>
  );
}
