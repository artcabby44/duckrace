import type { DuckAppearance, DuckColor, HatType, AccessoryType } from '@/types';
import { cryptoRandomInt } from './random';

const DUCK_COLORS: { color: DuckColor; hex: string }[] = [
  { color: 'yellow',  hex: '#FFD700' },
  { color: 'white',   hex: '#F8FAFC' },
  { color: 'brown',   hex: '#92400E' },
  { color: 'black',   hex: '#1E293B' },
  { color: 'pink',    hex: '#F472B6' },
  { color: 'blue',    hex: '#60A5FA' },
  { color: 'green',   hex: '#4ADE80' },
  { color: 'purple',  hex: '#A78BFA' },
  { color: 'orange',  hex: '#FB923C' },
  { color: 'red',     hex: '#F87171' },
];

const HATS: HatType[] = ['none', 'top', 'cowboy', 'party', 'crown', 'cap', 'wizard'];
const ACCESSORIES: AccessoryType[] = ['none', 'bowtie', 'scarf', 'necklace', 'medal'];

export function generateDuckAppearance(index: number): DuckAppearance {
  const colorEntry = DUCK_COLORS[index % DUCK_COLORS.length];
  const hat = HATS[cryptoRandomInt(0, HATS.length - 1)];
  const accessory = ACCESSORIES[cryptoRandomInt(0, ACCESSORIES.length - 1)];

  return {
    color: colorEntry.color,
    colorHex: colorEntry.hex,
    hat,
    accessory,
  };
}
