// All shared TypeScript types for Duck Race

export type RaceDistance = 'short' | 'medium' | 'long' | 'very-long';
export type RaceSpeed = 'slow' | 'normal' | 'fast' | 'turbo';
export type WeatherType = 'sunny' | 'rain' | 'cloudy' | 'night';
export type ThemeType = 'park' | 'river' | 'beach' | 'farm' | 'city' | 'forest';
export type RacePhase = 'idle' | 'setup' | 'countdown' | 'racing' | 'finished';

export type DuckColor =
  | 'yellow'
  | 'white'
  | 'brown'
  | 'black'
  | 'pink'
  | 'blue'
  | 'green'
  | 'purple'
  | 'orange'
  | 'red';

export type HatType = 'none' | 'top' | 'cowboy' | 'party' | 'crown' | 'cap' | 'wizard';
export type AccessoryType = 'none' | 'bowtie' | 'scarf' | 'necklace' | 'medal';

export interface DuckAppearance {
  color: DuckColor;
  hat: HatType;
  accessory: AccessoryType;
  colorHex: string;
}

export interface Participant {
  id: string;
  name: string;
  appearance: DuckAppearance;
}

export interface RaceSettings {
  distance: RaceDistance;
  speed: RaceSpeed;
  weather: WeatherType;
  theme: ThemeType;
  maxParticipants: number;
}

export interface DuckRaceState {
  id: string;
  participantId: string;
  name: string;
  appearance: DuckAppearance;
  progress: number; // 0–100
  lane: number;
  boost: number;
  wobble: number;
  isWinner: boolean;
  finished: boolean;
  finishTime?: number;
}

export interface RaceResult {
  id: string;
  date: string;
  participants: { id: string; name: string; appearance: DuckAppearance }[];
  winner: { id: string; name: string; appearance: DuckAppearance };
  settings: RaceSettings;
  durationMs: number;
  positions: { participantId: string; name: string; position: number }[];
}
