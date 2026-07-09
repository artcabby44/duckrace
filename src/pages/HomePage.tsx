import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Play, History, Trophy, Zap } from 'lucide-react';
import { DuckSVG } from '@/components/DuckSVG';
import type { DuckAppearance } from '@/types';

// Static demo ducks for the hero
const HERO_DUCKS: DuckAppearance[] = [
  { color: 'yellow', colorHex: '#FFD700', hat: 'crown',  accessory: 'medal' },
  { color: 'blue',   colorHex: '#60A5FA', hat: 'cowboy', accessory: 'bowtie' },
  { color: 'pink',   colorHex: '#F472B6', hat: 'party',  accessory: 'none' },
  { color: 'green',  colorHex: '#4ADE80', hat: 'wizard', accessory: 'scarf' },
  { color: 'purple', colorHex: '#A78BFA', hat: 'cap',    accessory: 'necklace' },
];

const FEATURES = [
  {
    icon: '🦆',
    title: 'Cute Duck Racers',
    desc: 'Each participant gets a unique duck with random colors, hats, and accessories.',
  },
  {
    icon: '🎲',
    title: 'Provably Fair',
    desc: 'Winners are selected using cryptographic randomness.',
  },
  {
    icon: '💨',
    title: 'Thrilling Races',
    desc: 'Boost dashes.',
  },
  {
    icon: '📜',
    title: 'Race History',
    desc: 'Every race is saved so you can review past winners and results.',
  },
];

export function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative min-h-[calc(100vh-64px)] flex flex-col items-center justify-center px-4 py-20 overflow-hidden">
        {/* Background blobs */}
        <div
          className="absolute w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(245,158,11,0.12) 0%, transparent 70%)',
            top: '-200px',
            left: '50%',
            transform: 'translateX(-50%)',
            filter: 'blur(40px)',
          }}
        />
        <div
          className="absolute w-96 h-96 rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(59,130,246,0.1) 0%, transparent 70%)',
            bottom: '-100px',
            right: '-100px',
            filter: 'blur(60px)',
          }}
        />

        {/* Duck parade */}
        <div className="flex items-end justify-center gap-2 sm:gap-4 mb-10">
          {HERO_DUCKS.map((duck, i) => (
            <motion.div
              key={i}
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.12, type: 'spring', stiffness: 200 }}
              className="animate-float"
              style={{ animationDelay: `${i * 0.4}s` }}
            >
              <DuckSVG
                appearance={duck}
                size={i === 2 ? 110 : i === 1 || i === 3 ? 85 : 70}
              />
            </motion.div>
          ))}
        </div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center mb-8"
        >
          <h1 className="text-6xl sm:text-8xl font-black gradient-text leading-none mb-4">
            Duck Race
          </h1>
          <p className="text-xl sm:text-2xl text-slate-400 max-w-lg mx-auto leading-relaxed">
            Add your names, pick race settings, and let the ducks decide the winner — fairly.
          </p>
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-4 mb-16"
        >
          <Link
            to="/race"
            className="flex items-center justify-center gap-3 px-8 py-4 shimmer-btn text-black font-black text-xl rounded-2xl shadow-2xl shadow-amber-500/40 hover:scale-105 active:scale-95 transition-transform"
            aria-label="Start a duck race"
          >
            <Play className="w-6 h-6 fill-current" />
            Start Racing!
          </Link>
          <Link
            to="/history"
            className="flex items-center justify-center gap-2 px-8 py-4 glass text-white font-bold text-xl rounded-2xl hover:bg-slate-700/70 hover:scale-105 active:scale-95 transition-all"
          >
            <History className="w-5 h-5" />
            Race History
          </Link>
        </motion.div>

        {/* Features grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-5xl"
        >
          {FEATURES.map((f, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -4, scale: 1.02 }}
              transition={{ duration: 0.2 }}
              className="glass rounded-2xl p-5 space-y-2"
            >
              <div className="text-3xl">{f.icon}</div>
              <h3 className="text-white font-bold">{f.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
}
