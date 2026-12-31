import type { AdNetworkMeta, AdSlotConfig } from '../types';

export const MINDIAD_META: AdNetworkMeta = {
  id: 'mindiad',
  title: 'MINDIAD',
  badge: 'Section 4 • Configurable Ad Zones',
  subtitle:
    'Isolated Mindiad integration container prepared for Mindiad ad zones once created and configured in Phase 2.',
  accentColor: 'emerald',
};

export const MINDIAD_SLOTS: AdSlotConfig[] = [
  {
    slotKey: 'mindiad-horizontal-banner',
    label: 'Mindiad Horizontal Banner Space',
    kind: 'horizontal-banner',
    description: 'Wide configurable container for Mindiad banner ad zone.',
    gridClass: 'col-span-1 md:col-span-2',
    enabled: false,
    dimensions: null,
  },
  {
    slotKey: 'mindiad-rectangular-1',
    label: 'Mindiad Display Space #1',
    kind: 'rectangular-banner',
    description: 'Configurable rectangular container for Mindiad display ad zone.',
    gridClass: 'col-span-1',
    enabled: false,
    dimensions: null,
  },
  {
    slotKey: 'mindiad-native-1',
    label: 'Mindiad Native Ad Space',
    kind: 'native',
    description: 'Responsive native advertising container for Mindiad.',
    gridClass: 'col-span-1',
    enabled: false,
    dimensions: null,
  },
  {
    slotKey: 'mindiad-push-integration',
    label: 'Mindiad Push / In-Page Integration',
    kind: 'in-page-push',
    description: 'Isolated integration point for Mindiad push/in-page zone script.',
    gridClass: 'col-span-1',
    enabled: false,
    dimensions: null,
    isScriptIntegrationPoint: true,
  },
  {
    slotKey: 'mindiad-popunder-integration',
    label: 'Mindiad Popunder / OnClick Integration',
    kind: 'popunder',
    description: 'Isolated integration point for Mindiad popunder zone script.',
    gridClass: 'col-span-1',
    enabled: false,
    dimensions: null,
    isScriptIntegrationPoint: true,
  },
];
