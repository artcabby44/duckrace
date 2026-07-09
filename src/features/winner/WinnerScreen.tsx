import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import ReactConfetti from 'react-confetti';
import { Trophy, RotateCcw, ChevronRight } from 'lucide-react';
import type { DuckRaceState, RaceResult } from '@/types';
import { DuckSVG } from '@/components/DuckSVG';

interface WinnerScreenProps {
  winner: DuckRaceState;
  allDucks: DuckRaceState[];
  result: RaceResult;
  onPlayAgain: () => void;
  onNewRace: () => void;
}

export function WinnerScreen({ winner, allDucks, result, onPlayAgain, onNewRace }: WinnerScreenProps) {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    const handler = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handler);
    const timer = setTimeout(() => setShowConfetti(false), 8000);
    return () => {
      window.removeEventListener('resize', handler);
      clearTimeout(timer);
    };
  }, []);

  const formatMs = (ms: number) => {
    const s = Math.floor(ms / 1000);
    const remaining = Math.floor((ms % 1000) / 10);
    return `${s}.${remaining.toString().padStart(2, '0')}s`;
  };

  // Sort ducks by finish order
  const sorted = [...allDucks].sort((a, b) => {
    if (a.isWinner) return -1;
    if (b.isWinner) return 1;
    const aT = a.finishTime ?? Infinity;
    const bT = b.finishTime ?? Infinity;
    return aT - bT;
  });

  return (
    <div className="relative w-full">
      {showConfetti && (
        <ReactConfetti
          width={windowSize.width}
          height={windowSize.height}
          numberOfPieces={300}
          gravity={0.2}
          colors={['#FFD700', '#FF8C00', '#f59e0b', '#fbbf24', '#60a5fa', '#a78bfa', '#f472b6']}
          style={{ position: 'fixed', top: 0, left: 0, zIndex: 100, pointerEvents: 'none' }}
        />
      )}

      <div className="space-y-6">
        {/* Winner card */}
        <motion.div
          initial={{ scale: 0.7, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.1 }}
          className="relative overflow-hidden rounded-3xl border border-amber-500/40 animate-pulse-glow"
          style={{
            background: 'linear-gradient(135deg, rgba(30,41,59,0.95) 0%, rgba(20,30,50,0.95) 100%)',
          }}
        >
          {/* Gold shimmer overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(105deg, transparent 40%, rgba(245,158,11,0.08) 50%, transparent 60%)',
              animation: 'shimmer 3s linear infinite',
              backgroundSize: '200% auto',
            }}
          />

          {/* Spotlight */}
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(245,158,11,0.25) 0%, transparent 70%)',
              filter: 'blur(20px)',
            }}
          />

          <div className="relative p-8 text-center">
            {/* Trophy */}
            <motion.div
              animate={{ y: [0, -8, 0], rotate: [-3, 3, -3] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-block mb-3"
            >
              <div className="text-7xl">🏆</div>
            </motion.div>

            <p className="text-amber-400 font-bold uppercase tracking-widest text-sm mb-2">
              Winner!
            </p>

            {/* Winner duck dancing */}
            <motion.div
              className="inline-block mb-4"
              animate={{
                rotate: [0, -12, 12, -12, 12, 0],
                y: [0, -4, 4, -4, 4, 0],
              }}
              transition={{ duration: 0.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <DuckSVG appearance={winner.appearance} size={100} />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-4xl sm:text-5xl font-black gradient-text mb-2"
            >
              {winner.name}
            </motion.h2>

            {result.durationMs > 0 && (
              <p className="text-slate-400 text-sm">
                Race duration: {formatMs(result.durationMs)}
              </p>
            )}
          </div>
        </motion.div>

        {/* Podium / Positions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass rounded-2xl p-5"
        >
          <h3 className="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-4">
            Final Standings
          </h3>
          <div className="space-y-2">
            {sorted.map((duck, i) => {
              const medals = ['🥇', '🥈', '🥉'];
              const medal = medals[i] || `${i + 1}.`;
              return (
                <motion.div
                  key={duck.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.08 }}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-xl ${
                    duck.isWinner
                      ? 'bg-amber-500/15 border border-amber-500/30'
                      : 'bg-slate-800/40'
                  }`}
                >
                  <span className="text-xl w-8 text-center">{medal}</span>
                  <DuckSVG appearance={duck.appearance} size={36} />
                  <span
                    className={`font-medium flex-1 ${
                      duck.isWinner ? 'text-amber-300' : 'text-slate-300'
                    }`}
                  >
                    {duck.name}
                  </span>
                  {duck.finishTime && (
                    <span className="text-slate-500 text-sm font-mono">
                      {formatMs(duck.finishTime)}
                    </span>
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex gap-3"
        >
          <button
            onClick={onPlayAgain}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 shimmer-btn text-black font-bold rounded-2xl text-base shadow-lg shadow-amber-500/30 transition-transform hover:scale-105 active:scale-95"
            aria-label="Race again with same participants"
          >
            <RotateCcw className="w-5 h-5" />
            Race Again
          </button>
          <button
            onClick={onNewRace}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-2xl text-base transition-all hover:scale-105 active:scale-95"
            aria-label="Start a new race with different participants"
          >
            New Race
            <ChevronRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    </div>
  );
}
