export type FeatureIconKey = 'display' | 'nfc' | 'scanner' | 'printer';

export interface FeatureStepData {
  id: string;
  title: string;
  tagline: string;
  description: string;
  iconKey: FeatureIconKey;
  badge: string;
  hotspotPosition: { top: string; left: string };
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
    hotspotPosition: { top: '56%', left: '50%' },
  },
  {
    id: 'nfc',
    title: 'Instant QR & NFC Contactless Zone',
    tagline: 'Sub-Second Tap & Pay',
    description:
      'Integrated multi-band NFC array positioned at the top header for natural card and mobile wallet tapping without obstructing the display.',
    iconKey: 'nfc',
    badge: 'NFC Antenna Plate',
    hotspotPosition: { top: '12%', left: '50%' },
  },
  {
    id: 'scanner',
    title: 'High-Speed Optical Scanner',
    tagline: 'Sub-200ms QR Engine',
    description:
      'Top-mounted wide-angle optical window captures customer QR codes, payment tokens, and transaction actions quickly and reliably.',
    iconKey: 'scanner',
    badge: 'Optical Scanner Window',
    hotspotPosition: { top: '18%', left: '50%' },
  },
  {
    id: 'printer',
    title: 'Secondary Screen',
    tagline: 'A mini screen for customer-facing interactions.',
    description:
      'Dual-mode screen designed for pure digital receipt issuance by default, where you can scan and access your receipts on your mobile device.',
    iconKey: 'printer',
    badge: 'Paperless / Print Mode',
    hotspotPosition: { top: '82%', left: '50%' },
  },
];