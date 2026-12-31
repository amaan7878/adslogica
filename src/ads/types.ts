export type AdNetworkId = 'adsterra' | 'aads' | 'monetag' | 'mindiad';

export type AdPlacementKind =
  | 'horizontal-banner'
  | 'rectangular-banner'
  | 'vertical-banner'
  | 'native'
  | 'social-bar'
  | 'popunder'
  | 'in-page-push'
  | 'vignette'
  | 'onclick'
  | 'multitag'
  | 'adaptive-banner';

export interface AdSlotDimensions {
  /** Exact CSS width once provided by network in Phase 2 (e.g. '100%' or px value). Leave undefined in Phase 1. */
  width?: string;
  /** Exact CSS height once provided by network in Phase 2. Leave undefined in Phase 1. */
  height?: string;
  /** Minimum height to prevent layout shift once dimensions are known. */
  minHeight?: string;
  /** Maximum width constraint if required by the ad unit. */
  maxWidth?: string;
  /** Optional CSS aspect-ratio once confirmed by the network. */
  aspectRatio?: string;
}

export interface AdSlotConfig {
  /** Internal slot identifier (not a fake publisher/zone ID). */
  slotKey: string;
  /** Human-readable slot title. */
  label: string;
  /** Format category for layout container selection. */
  kind: AdPlacementKind;
  /** Short description of the reserved placement. */
  description: string;
  /** Tailwind grid span classes for responsive layout. */
  gridClass: string;
  /** Phase 2: Set to true only after real embed code & dimensions are supplied. */
  enabled: boolean;
  /** Phase 2: Exact dimensions from network dashboard. Kept null in Phase 1. */
  dimensions: AdSlotDimensions | null;
  /** Whether this placement is a page-level / overlay script integration point rather than an inline box. */
  isScriptIntegrationPoint?: boolean;
}

export interface AdNetworkMeta {
  id: AdNetworkId;
  title: string;
  badge: string;
  subtitle: string;
  accentColor: 'purple' | 'cyan' | 'fuchsia' | 'emerald';
}
