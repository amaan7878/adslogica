import type { AdNetworkMeta, AdSlotConfig } from '../types';

export const AADS_META: AdNetworkMeta = {
  id: 'aads',
  title: 'AADS',
  badge: 'Section 2 • Adaptive & Banner Formats',
  subtitle:
    'Isolated AADS (Anonymous Ads) container built to accommodate AADS adaptive and standard unit dimensions once assigned.',
  accentColor: 'cyan',
};

export const AADS_SLOTS: AdSlotConfig[] = [
  {
    slotKey: 'aads-adaptive-wide',
    label: 'AADS Wide Adaptive Unit',
    kind: 'adaptive-banner',
    description: 'Full-width configurable AADS container for adaptive or horizontal units.',
    gridClass: 'col-span-1 md:col-span-2',
    enabled: false,
    dimensions: null,
  },
  {
    slotKey: 'aads-rectangular-1',
    label: 'AADS Display Container #1',
    kind: 'rectangular-banner',
    description: 'Configurable rectangular container for AADS unit iframe/embed.',
    gridClass: 'col-span-1',
    enabled: false,
    dimensions: null,
  },
  {
    slotKey: 'aads-rectangular-2',
    label: 'AADS Display Container #2',
    kind: 'rectangular-banner',
    description: 'Secondary configurable container for AADS unit iframe/embed.',
    gridClass: 'col-span-1',
    enabled: false,
    dimensions: null,
  },
  {
    slotKey: 'aads-adaptive-footer',
    label: 'AADS Responsive Banner Unit',
    kind: 'horizontal-banner',
    description: 'Responsive bottom AADS banner container with zero-CLS wrapper.',
    gridClass: 'col-span-1 md:col-span-2',
    enabled: false,
    dimensions: null,
  },
];
