import type { AdNetworkMeta, AdSlotConfig } from '../types';

export const ADSTERRA_META: AdNetworkMeta = {
  id: 'adsterra',
  title: 'ADSTERRA',
  badge: 'Section 1 • Up to 9 Configurable Placements',
  subtitle:
    'Isolated Adsterra integration container supporting horizontal, rectangular, vertical, native, Social Bar, and Popunder placements.',
  accentColor: 'purple',
};

/**
 * Adsterra Phase 1 slot registry.
 * Dimensions and embed scripts are intentionally unconfigured (`null` / `enabled: false`)
 * until official formats and publisher codes are provided in Phase 2.
 */
export const ADSTERRA_SLOTS: AdSlotConfig[] = [
  {
    slotKey: 'adsterra-horizontal-1',
    label: 'Horizontal Banner Space #1',
    kind: 'horizontal-banner',
    description: 'Top wide horizontal banner container. Dimensions configurable in Phase 2.',
    gridClass: 'col-span-1 md:col-span-2 lg:col-span-3',
    enabled: false,
    dimensions: null,
  },
  {
    slotKey: 'adsterra-rectangular-1',
    label: 'Rectangular Banner Space #1',
    kind: 'rectangular-banner',
    description: 'Standard rectangular display container for Adsterra banner script.',
    gridClass: 'col-span-1',
    enabled: false,
    dimensions: null,
  },
  {
    slotKey: 'adsterra-rectangular-2',
    label: 'Rectangular Banner Space #2',
    kind: 'rectangular-banner',
    description: 'Secondary rectangular display container for Adsterra banner script.',
    gridClass: 'col-span-1',
    enabled: false,
    dimensions: null,
  },
  {
    slotKey: 'adsterra-vertical-1',
    label: 'Vertical Banner Space #1',
    kind: 'vertical-banner',
    description: 'Tall vertical/skyscraper placement container.',
    gridClass: 'col-span-1 lg:row-span-2',
    enabled: false,
    dimensions: null,
  },
  {
    slotKey: 'adsterra-native-1',
    label: 'Native Advertising Space',
    kind: 'native',
    description: 'Responsive native ad widget container matching site card aesthetics.',
    gridClass: 'col-span-1 md:col-span-2',
    enabled: false,
    dimensions: null,
  },
  {
    slotKey: 'adsterra-vertical-2',
    label: 'Vertical Banner Space #2',
    kind: 'vertical-banner',
    description: 'Secondary vertical placement container.',
    gridClass: 'col-span-1',
    enabled: false,
    dimensions: null,
  },
  {
    slotKey: 'adsterra-horizontal-2',
    label: 'Horizontal Banner Space #2',
    kind: 'horizontal-banner',
    description: 'Lower horizontal banner container for wide responsive units.',
    gridClass: 'col-span-1 md:col-span-2 lg:col-span-3',
    enabled: false,
    dimensions: null,
  },
  {
    slotKey: 'adsterra-social-bar',
    label: 'Social Bar Integration Point',
    kind: 'social-bar',
    description: 'Isolated mount point for Adsterra Social Bar script (no fake script loaded).',
    gridClass: 'col-span-1 md:col-span-1 lg:col-span-1',
    enabled: false,
    dimensions: null,
    isScriptIntegrationPoint: true,
  },
  {
    slotKey: 'adsterra-popunder',
    label: 'Popunder Integration Point',
    kind: 'popunder',
    description: 'Isolated mount point for Adsterra Popunder script (Phase 2 embed).',
    gridClass: 'col-span-1 md:col-span-1 lg:col-span-2',
    enabled: false,
    dimensions: null,
    isScriptIntegrationPoint: true,
  },
];
