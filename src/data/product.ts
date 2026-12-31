export type ColorwayId = 'tangerine' | 'cobalt' | 'graphite';
export type AccentId = 'pure-white' | 'matte-black' | 'cobalt-pop' | 'volt-orange';
export type ShoeSize = 8 | 9 | 10;

export interface ColorwayOption {
  id: ColorwayId;
  name: string;
  subtitle: string;
  hex: string;
  ring: string;
}

export interface AccentOption {
  id: AccentId;
  name: string;
  hex: string;
}

export const PRODUCT_NAME = 'AeroPulse 01';
export const BRAND_NAME = 'audigitalworks';
export const UNIT_PRICE = 220;

export const COLORWAYS: ColorwayOption[] = [
  {
    id: 'tangerine',
    name: 'Tangerine Pulse',
    subtitle: 'Signature orange upper with cobalt core',
    hex: '#F36F21',
    ring: '#FF9E64',
  },
  {
    id: 'cobalt',
    name: 'Cobalt Velocity',
    subtitle: 'Electric studio blue knit & white sole',
    hex: '#0B46C8',
    ring: '#5B8BFF',
  },
  {
    id: 'graphite',
    name: 'Dark Graphite',
    subtitle: 'Stealth matte charcoal tonal finish',
    hex: '#2F3136',
    ring: '#9CA3AF',
  },
];

export const ACCENTS: AccentOption[] = [
  { id: 'pure-white', name: 'Studio White', hex: '#FFFFFF' },
  { id: 'matte-black', name: 'Carbon Black', hex: '#141416' },
  { id: 'cobalt-pop', name: 'Cobalt Trim', hex: '#0B46C8' },
  { id: 'volt-orange', name: 'Tangerine Core', hex: '#F36F21' },
];

export const SIZES: ShoeSize[] = [8, 9, 10];
