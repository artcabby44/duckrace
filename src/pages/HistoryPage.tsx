import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Trophy, Clock, Users } from 'lucide-react';
import { useHistoryStore } from '@/store/useHistoryStore';
import { DuckSVG } from '@/components/DuckSVG';

export function HistoryPage() {
  const { history, clearHistory } = useHistoryStore();

  const formatDate = (iso: string) => {
    return new Date(iso).toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatDuration = (ms: number) => {
    const s = Math.floor(ms / 1000);
    const remaining = Math.floor((ms % 1000) / 10);
    return `${s}.${remaining.toString().padStart(2, '0')}s`;
  };

  return (
    <div className="min-h-screen px-4 py-10">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-black gradient-text">Race History</h1>
            <p className="text-slate-400 mt-1">
              {history.length} race{history.length !== 1 ? 's' : ''} recorded
            </p>
          </div>
          {history.length > 0 && (
            <button
              onClick={() => {
                if (confirm('Clear all race history?')) clearHistory();
              }}
              className="flex items-center gap-2 px-4 py-2 text-red-400 border border-red-500/30 hover:border-red-500/60 hover:text-red-300 rounded-xl text-sm font-semibold transition-colors"
              aria-label="Clear all history"
            >
              <Trash2 className="w-4 h-4" />
              Clear all
            </button>
          )}
        </div>

        {/* Empty state */}
        {history.length === 0 && (
          <div className="glass rounded-3xl p-16 text-center">
            <div className="text-6xl mb-4">🦆</div>
            <h2 className="text-xl font-bold text-slate-300 mb-2">No races yet</h2>
            <p className="text-slate-500">Your race history will appear here after you run some races.</p>
          </div>
        )}

        {/* History list */}
        <AnimatePresence>
          <div className="space-y-4">
            {history.map((race, index) => (
              <motion.div
                key={race.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04 }}
                className="glass rounded-2xl p-5 space-y-4"
              >
                {/* Race header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    {/* Winner duck */}
                    <div className="relative">
                      <DuckSVG appearance={race.winner.appearance} size={52} />
                      <div className="absolute -top-1 -right-1 text-lg">🏆</div>
                    </div>
                    <div>
                      <p className="text-amber-400 text-xs font-semibold uppercase tracking-wider">
                        Winner
                      </p>
                      <p className="text-white font-bold text-lg">{race.winner.name}</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="flex items-center gap-1.5 text-slate-500 text-xs justify-end mb-1">
                      <Clock className="w-3 h-3" />
                      {formatDate(race.date)}
                    </div>
                    {race.durationMs > 0 && (
                      <p className="text-slate-600 text-xs font-mono">
                        {formatDuration(race.durationMs)}
                      </p>
                    )}
                  </div>
                </div>

                {/* Settings badges */}
                <div className="flex flex-wrap gap-2">
                  {[
                    race.settings.distance,
                    race.settings.speed,
                    race.settings.weather,
                    race.settings.theme,
                  ].map((badge) => (
                    <span
                      key={badge}
                      className="px-2 py-0.5 bg-slate-800 text-slate-400 text-xs rounded-full capitalize"
                    >
                      {badge}
                    </span>
                  ))}
                </div>

                {/* Participants */}
                <div>
                  <div className="flex items-center gap-1.5 text-slate-500 text-xs mb-2">
                    <Users className="w-3 h-3" />
                    {race.participants.length} participants
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {race.participants.map((p) => (
                      <div
                        key={p.id}
                        className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs ${
                          p.id === race.winner.id
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                            : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        <div
                          className="w-2 h-2 rounded-full"
                          style={{ background: p.appearance.colorHex }}
                        />
                        {p.id === race.winner.id && '🏆 '}
                        {p.name}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </AnimatePresence>
      </div>
    </div>
  );
}
