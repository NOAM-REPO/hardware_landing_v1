export type FeatureIconKey = 'display' | 'nfc' | 'scanner' | 'printer';

export interface FeatureStepData {
  id: string;
  title: string;
  tagline: string;
  description: string;
  iconKey: FeatureIconKey;
  badge: string;
  hotspotPosition: { top: string; left?: string; right?: string };
}

export const FEATURES: FeatureStepData[] = [
  {
    id: 'display',
    title: 'Edge-to-Edge Merchant Display',
    tagline: 'High-Brightness Touch Interface',
    description:
      'Ultra-responsive capacitive glass display designed for outdoor readability, instant touch feedback, and anti-glare operation during peak checkout hours.',
    iconKey: 'display',
    badge: 'Full Touch Screen',
    hotspotPosition: { top: '50%', left: '96%' },
  },
  {
    id: 'scanner',
    title: 'High-Speed Optical Scanner',
    tagline: 'Sub-200ms QR Engine',
    description:
      'Top-mounted wide-angle optical window captures customer QR codes, payment tokens, and transaction actions quickly and reliably.',
    iconKey: 'scanner',
    badge: 'Optical Scanner Window',
    hotspotPosition: { top: '60%', right: '5%' },
  },
  {
    id: 'printer',
    title: 'Secondary Screen',
    tagline: 'A mini screen for customer-facing interactions.',
    description:
      'Dual-mode screen designed for pure digital receipt issuance by default, where you can scan and access your receipts on your mobile device.',
    iconKey: 'printer',
    badge: 'Secondary Display',
    hotspotPosition: { top: '22%', left: '95%' },
  },
];