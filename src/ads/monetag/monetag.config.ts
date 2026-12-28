import type { AdNetworkMeta, AdSlotConfig } from '../types';

export const MONETAG_META: AdNetworkMeta = {
  id: 'monetag',
  title: 'MONETAG',
  badge: 'Section 3 • Multi-Format Monetization',
  subtitle:
    'Isolated Monetag integration container prepared for In-Page Push, Vignette, OnClick/Popunder, Native/Banner, and Multitag formats.',
  accentColor: 'fuchsia',
};

export const MONETAG_SLOTS: AdSlotConfig[] = [
  {
    slotKey: 'monetag-in-page-push',
    label: 'In-Page Push Integration',
    kind: 'in-page-push',
    description: 'Isolated integration point for Monetag In-Page Push format.',
    gridClass: 'col-span-1',
    enabled: false,
    dimensions: null,
    isScriptIntegrationPoint: true,
  },
  {
    slotKey: 'monetag-vignette',
    label: 'Vignette Integration',
    kind: 'vignette',
    description: 'Isolated integration point for Monetag Vignette overlay format.',
    gridClass: 'col-span-1',
    enabled: false,
    dimensions: null,
    isScriptIntegrationPoint: true,
  },
  {
    slotKey: 'monetag-onclick-popunder',
    label: 'OnClick / Popunder Integration',
    kind: 'onclick',
    description: 'Isolated integration point for Monetag OnClick / Popunder tag.',
    gridClass: 'col-span-1',
    enabled: false,
    dimensions: null,
    isScriptIntegrationPoint: true,
  },
  {
    slotKey: 'monetag-native-banner',
    label: 'Native / Banner Space',
    kind: 'native',
    description: 'Configurable container for Monetag native or banner formats if available.',
    gridClass: 'col-span-1 md:col-span-2',
    enabled: false,
    dimensions: null,
  },
  {
    slotKey: 'monetag-multitag',
    label: 'Multitag Integration Point',
    kind: 'multitag',
    description: 'Dedicated isolated mount point for Monetag Multitag script when enabled.',
    gridClass: 'col-span-1',
    enabled: false,
    dimensions: null,
    isScriptIntegrationPoint: true,
  },
];
