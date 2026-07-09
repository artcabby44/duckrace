import { useMemo } from 'react';
import { motion } from 'framer-motion';
import type { DuckRaceState, RaceSettings, ThemeType, WeatherType } from '@/types';
import { DuckSVG } from '@/components/DuckSVG';

interface RaceTrackProps {
  ducks: DuckRaceState[];
  settings: RaceSettings;
  phase: 'idle' | 'racing' | 'finished';
  totalDistance: number;
}

// Theme gradient configs
const THEME_CONFIGS: Record<
  ThemeType,
  { sky: string; ground: string; water: string; accent: string; emoji: string }
> = {
  park: {
    sky: 'linear-gradient(180deg, #0f172a 0%, #1e3a5f 100%)',
    ground: '#14532d',
    water: 'linear-gradient(90deg, #164e63 0%, #0e7490 50%, #164e63 100%)',
    accent: '#4ade80',
    emoji: '🌳',
  },
  river: {
    sky: 'linear-gradient(180deg, #0c1a2e 0%, #1e3a5f 100%)',
    ground: '#713f12',
    water: 'linear-gradient(90deg, #0c4a6e 0%, #0369a1 50%, #0c4a6e 100%)',
    accent: '#7dd3fc',
    emoji: '🌊',
  },
  beach: {
    sky: 'linear-gradient(180deg, #1e3a5f 0%, #0f2744 100%)',
    ground: '#854d0e',
    water: 'linear-gradient(90deg, #0369a1 0%, #0ea5e9 50%, #0369a1 100%)',
    accent: '#fde68a',
    emoji: '🏖️',
  },
  farm: {
    sky: 'linear-gradient(180deg, #1a2744 0%, #2d4a22 50%, #1a2744 100%)',
    ground: '#166534',
    water: 'linear-gradient(90deg, #1e40af 0%, #3b82f6 50%, #1e40af 100%)',
    accent: '#fbbf24',
    emoji: '🌾',
  },
  city: {
    sky: 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)',
    ground: '#374151',
    water: 'linear-gradient(90deg, #1e3a5f 0%, #334155 50%, #1e3a5f 100%)',
    accent: '#60a5fa',
    emoji: '🌆',
  },
  forest: {
    sky: 'linear-gradient(180deg, #0a1628 0%, #1a3320 100%)',
    ground: '#14532d',
    water: 'linear-gradient(90deg, #064e3b 0%, #065f46 50%, #064e3b 100%)',
    accent: '#6ee7b7',
    emoji: '🌲',
  },
};

// Weather overlay
function WeatherOverlay({ weather }: { weather: WeatherType }) {
  if (weather === 'rain') {
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="rain-drop"
            style={{
              left: `${i * 5 + Math.random() * 3}%`,
              height: `${60 + Math.random() * 60}px`,
              animationDuration: `${0.6 + Math.random() * 0.6}s`,
              animationDelay: `${Math.random() * 1}s`,
              top: 0,
            }}
          />
        ))}
      </div>
    );
  }
  if (weather === 'night') {
    return (
      <div className="absolute inset-0 pointer-events-none bg-indigo-950/40 rounded-2xl">
        {Array.from({ length: 15 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
            style={{
              left: `${5 + i * 6}%`,
              top: `${5 + (i % 5) * 10}%`,
              opacity: 0.4 + Math.random() * 0.6,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>
    );
  }
  if (weather === 'cloudy') {
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute text-4xl opacity-20"
            style={{ top: `${5 + i * 8}%`, left: '-10%' }}
            animate={{ x: ['0%', '120vw'] }}
            transition={{ duration: 20 + i * 8, repeat: Infinity, ease: 'linear', delay: i * 7 }}
          >
            ☁️
          </motion.div>
        ))}
      </div>
    );
  }
  // Sunny: light rays
  return (
    <div className="absolute top-0 right-8 pointer-events-none">
      <div
        className="w-16 h-16 rounded-full opacity-30"
        style={{
          background: 'radial-gradient(circle, #fbbf24 0%, transparent 70%)',
          filter: 'blur(8px)',
        }}
      />
    </div>
  );
}

// Water animation strip
function WaterStrip({ color }: { color: string }) {
  return (
    <div
      className="w-full h-full overflow-hidden"
      style={{ background: color }}
    >
      {/* Animated ripple lines */}
      <motion.div
        className="absolute inset-0 flex flex-col justify-around opacity-20"
        animate={{ x: [0, -40] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="w-[200%] border-t border-white/30"
            style={{ marginLeft: `-${i * 5}%` }}
          />
        ))}
      </motion.div>
    </div>
  );
}

export function RaceTrack({ ducks, settings, phase, totalDistance }: RaceTrackProps) {
  const theme = THEME_CONFIGS[settings.theme];
  const LANE_HEIGHT = Math.max(64, Math.min(96, Math.floor(520 / Math.max(ducks.length, 1))));
  const trackHeight = Math.max(300, ducks.length * LANE_HEIGHT + 60);

  const sortedForDisplay = useMemo(() => {
    return [...ducks].sort((a, b) => a.lane - b.lane);
  }, [ducks]);

  return (
    <div
      className="relative w-full rounded-2xl overflow-hidden border border-slate-700/50"
      style={{ height: `${trackHeight}px`, background: theme.sky }}
    >
      <WeatherOverlay weather={settings.weather} />

      {/* Theme emoji decorations */}
      <div className="absolute top-2 left-3 text-2xl opacity-30 select-none pointer-events-none">
        {theme.emoji}
      </div>
      <div className="absolute top-2 right-3 text-2xl opacity-30 select-none pointer-events-none">
        {theme.emoji}
      </div>

      {/* Finish line */}
      <div
        className="absolute top-0 bottom-0 w-4 z-20"
        style={{ right: '2px' }}
      >
        <div className="h-full w-full flex flex-col">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="flex-1"
              style={{ background: i % 2 === 0 ? 'white' : 'black', opacity: 0.85 }}
            />
          ))}
        </div>
        <div
          className="absolute -left-2 top-1/2 -translate-y-1/2 text-lg"
          style={{ transform: 'translateY(-50%) rotate(0deg)' }}
        >
          🏁
        </div>
      </div>

      {/* Lane label: START */}
      <div
        className="absolute top-0 bottom-0 left-0 w-10 z-10 flex items-center justify-center"
        style={{ background: 'rgba(0,0,0,0.3)' }}
      >
        <span className="text-white/50 text-xs font-bold [writing-mode:vertical-rl] rotate-180 tracking-widest">
          START
        </span>
      </div>

      {/* Lanes */}
      <div
        className="absolute left-10 right-4 top-0 bottom-0 flex flex-col"
      >
        {sortedForDisplay.map((duck, i) => {
          // Convert progress (0–totalDistance) to percentage of track width
          const pct = Math.min(100, (duck.progress / totalDistance) * 100);
          // Track usable width is left-10 to right-4
          const isWinner = duck.isWinner && duck.finished;

          return (
            <div
              key={duck.id}
              className="race-lane flex-1 relative flex items-center"
              style={{ minHeight: `${LANE_HEIGHT}px` }}
            >
              {/* Water strip */}
              <div className="absolute inset-0 opacity-60">
                <WaterStrip color={theme.water} />
              </div>

              {/* Lane separator */}
              {i < sortedForDisplay.length - 1 && (
                <div className="absolute bottom-0 left-0 right-0 border-b border-white/10" />
              )}

              {/* Duck */}
              <motion.div
                className="absolute flex flex-col items-center z-10"
                style={{
                  left: `calc(${pct}% - ${LANE_HEIGHT * 0.55}px)`,
                }}
                animate={{
                  left: `calc(${pct}% - ${LANE_HEIGHT * 0.55}px)`,
                  y: duck.finished ? 0 : duck.wobble,
                  rotate:
                    duck.finished && duck.isWinner
                      ? [0, -15, 15, -15, 15, 0]
                      : duck.boost > 1.3
                      ? -8
                      : 0,
                }}
                transition={{
                  left: { type: 'spring', stiffness: 60, damping: 20 },
                  y: { duration: 0.1 },
                  rotate: duck.finished && duck.isWinner
                    ? { duration: 0.8, repeat: Infinity }
                    : { duration: 0.15 },
                }}
              >
                {/* Boost sparkle */}
                {duck.boost > 1.3 && (
                  <motion.div
                    className="absolute -right-1 top-0 text-xs"
                    initial={{ opacity: 0, y: 0 }}
                    animate={{ opacity: [1, 0], y: -10 }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                  >
                    ✨
                  </motion.div>
                )}

                <DuckSVG
                  appearance={duck.appearance}
                  size={LANE_HEIGHT * 0.8}
                  flipped={false}
                />

                {/* Name tag */}
                <div
                  className={`text-center font-bold whitespace-nowrap px-1.5 py-0.5 rounded-full mt-0.5 ${
                    isWinner
                      ? 'bg-amber-500 text-black text-xs'
                      : 'bg-black/60 text-white text-[10px]'
                  }`}
                  style={{ maxWidth: `${LANE_HEIGHT * 1.2}px`, overflow: 'hidden', textOverflow: 'ellipsis' }}
                >
                  {isWinner ? '🏆 ' : ''}{duck.name}
                </div>
              </motion.div>


            </div>
          );
        })}
      </div>

      {/* Progress bar at bottom */}
      {phase === 'racing' && ducks.length > 0 && (
        <div className="absolute bottom-0 left-10 right-4 h-0.5 bg-slate-800/60">
          {ducks.map((duck) => (
            <motion.div
              key={duck.id}
              className="absolute top-0 h-full rounded-full opacity-70"
              style={{
                width: `${(duck.progress / totalDistance) * 100}%`,
                background: duck.appearance.colorHex,
                height: '2px',
              }}
              animate={{ width: `${(duck.progress / totalDistance) * 100}%` }}
              transition={{ type: 'spring', stiffness: 40, damping: 15 }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
