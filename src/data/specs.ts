import { Monitor, Wifi, BatteryCharging, HardDrive } from 'lucide-react';
import React from 'react';

export type SpecCategory = 'display' | 'connectivity' | 'battery' | 'memory';

export interface SpecDetail {
  label: string;
  value: string;
}

export interface SpecCategoryConfig {
  title: string;
  subtitle: string;
  icon: React.ElementType;
  details: SpecDetail[];
}

export const TECH_SPECS_COPY = {
  badge: 'Hardware Engineering',
  heading: 'Technical Specifications',
  subheading: 'Industrial-grade componentry optimized for continuous high-speed merchant throughput.',
  dimensionsOverlay: {
    topLeft: 'W: 80 mm',
    topRight: 'H: 210 mm',
    bottom: 'Depth: 45 mm | Weight: 420g',
  },
  badges: {
    exploded: 'Internal Component Mode',
    dimensions: 'CAD Line Overlay',
  },
  buttons: {
    showDimensions: 'Show CAD Dimensions',
    hideDimensions: 'Hide Dimensions',
    explodedView: 'Exploded Hardware View',
    standardView: 'Standard View',
  },
};

export const SPEC_DATA: Record<SpecCategory, SpecCategoryConfig> = {
  display: {
    title: 'Display & Touch',
    subtitle: 'RAKU POS Component Breakdown',
    icon: Monitor,
    details: [
      { label: 'Screen Size', value: '6.0-inch HD Capacitive Touchscreen' },
      { label: 'Resolution', value: '1440 × 720 pixels (IPS panel)' },
      { label: 'Brightness', value: '500 nits daylight outdoor visible' },
      { label: 'Protection', value: 'Anti-fingerprint, scratch-resistant glass' },
    ],
  },
  connectivity: {
    title: 'Connectivity & Network',
    subtitle: 'RAKU POS Component Breakdown',
    icon: Wifi,
    details: [
      { label: 'Cellular', value: 'Dual 4G LTE Micro-SIM slots' },
      { label: 'Wi-Fi Protocol', value: 'Dual-band 2.4GHz / 5GHz 802.11 a/b/g/n/ac' },
      { label: 'Bluetooth', value: 'Bluetooth 5.0 Low Energy (BLE)' },
      { label: 'Positioning', value: 'GPS / GLONASS location engine' },
    ],
  },
  battery: {
    title: 'Battery & Power',
    subtitle: 'RAKU POS Component Breakdown',
    icon: BatteryCharging,
    details: [
      { label: 'Capacity', value: '5,200 mAh Li-ion rechargeable battery' },
      { label: 'Active Life', value: 'Up to 18 hours continuous operation' },
      { label: 'Standby Time', value: '72+ hours low-power sleep mode' },
      { label: 'Charging Input', value: 'USB Type-C 15W Fast Charge / Dock pins' },
    ],
  },
  memory: {
    title: 'Memory & Storage',
    subtitle: 'RAKU POS Component Breakdown',
    icon: HardDrive,
    details: [
      { label: 'System RAM', value: '3 GB LPDDR4X high-speed memory (P: 4 GB)' },
      { label: 'Internal Storage', value: '32 GB eMMC 5.1 or UFS (P: 64 GB)' },
      { label: 'SoC', value: '64-bit octa-core, 2.0GHz' },
    ],
  },
};