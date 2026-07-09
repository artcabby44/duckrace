import { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, Clock, CloudRain, Sun, Cloud, Moon, Palette } from 'lucide-react';
import type { RaceSettings, RaceDistance, RaceSpeed, WeatherType, ThemeType } from '@/types';

interface RaceSetupProps {
  settings: RaceSettings;
  onChange: (settings: RaceSettings) => void;
}

type OptionDef<T> = { value: T; label: string; icon?: string; description?: string };

const DISTANCES: OptionDef<RaceDistance>[] = [
  { value: 'short', label: 'Short', description: 'Quick sprint' },
  { value: 'medium', label: 'Medium', description: 'Classic race' },
  { value: 'long', label: 'Long', description: 'Epic journey' },
  { value: 'very-long', label: 'Very Long', description: 'Marathon' },
];

const SPEEDS: OptionDef<RaceSpeed>[] = [
  { value: 'slow', label: 'Slow', icon: '🐢' },
  { value: 'normal', label: 'Normal', icon: '🦆' },
  { value: 'fast', label: 'Fast', icon: '💨' },
  { value: 'turbo', label: 'Turbo', icon: '🚀' },
];

const WEATHERS: OptionDef<WeatherType>[] = [
  { value: 'sunny', label: 'Sunny', icon: '☀️' },
  { value: 'rain', label: 'Rain', icon: '🌧️' },
  { value: 'cloudy', label: 'Cloudy', icon: '⛅' },
  { value: 'night', label: 'Night', icon: '🌙' },
];

const THEMES: OptionDef<ThemeType>[] = [
  { value: 'park', label: 'Park', icon: '🌳' },
  { value: 'river', label: 'River', icon: '🌊' },
  { value: 'beach', label: 'Beach', icon: '🏖️' },
  { value: 'farm', label: 'Farm', icon: '🌾' },
  { value: 'city', label: 'City', icon: '🌆' },
  { value: 'forest', label: 'Forest', icon: '🌲' },
];

function OptionButton<T extends string>({
  option,
  selected,
  onClick,
}: {
  option: OptionDef<T>;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`relative px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 border ${
        selected
          ? 'bg-amber-500 border-amber-400 text-black shadow-lg shadow-amber-500/30'
          : 'bg-slate-800/60 border-slate-700 text-slate-300 hover:border-slate-500 hover:text-white'
      }`}
    >
      {option.icon && <span className="mr-1.5">{option.icon}</span>}
      {option.label}
      {option.description && (
        <span className={`block text-xs mt-0.5 ${selected ? 'text-black/70' : 'text-slate-500'}`}>
          {option.description}
        </span>
      )}
    </button>
  );
}

export function RaceSetup({ settings, onChange }: RaceSetupProps) {
  const update = <K extends keyof RaceSettings>(key: K, value: RaceSettings[K]) => {
    onChange({ ...settings, [key]: value });
  };

  return (
    <div className="space-y-6">
      {/* Distance */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-slate-300 text-sm font-semibold uppercase tracking-wider">
          <Clock className="w-4 h-4 text-amber-400" />
          Distance
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {DISTANCES.map((d) => (
            <OptionButton
              key={d.value}
              option={d}
              selected={settings.distance === d.value}
              onClick={() => update('distance', d.value)}
            />
          ))}
        </div>
      </div>

      {/* Speed */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-slate-300 text-sm font-semibold uppercase tracking-wider">
          <Zap className="w-4 h-4 text-amber-400" />
          Speed
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {SPEEDS.map((s) => (
            <OptionButton
              key={s.value}
              option={s}
              selected={settings.speed === s.value}
              onClick={() => update('speed', s.value)}
            />
          ))}
        </div>
      </div>

      {/* Weather */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-slate-300 text-sm font-semibold uppercase tracking-wider">
          <Sun className="w-4 h-4 text-amber-400" />
          Weather
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {WEATHERS.map((w) => (
            <OptionButton
              key={w.value}
              option={w}
              selected={settings.weather === w.value}
              onClick={() => update('weather', w.value)}
            />
          ))}
        </div>
      </div>

      {/* Theme */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-slate-300 text-sm font-semibold uppercase tracking-wider">
          <Palette className="w-4 h-4 text-amber-400" />
          Track Theme
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {THEMES.map((t) => (
            <OptionButton
              key={t.value}
              option={t}
              selected={settings.theme === t.value}
              onClick={() => update('theme', t.value)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
