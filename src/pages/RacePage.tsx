import { useState, useCallback, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, ChevronLeft, ChevronRight } from 'lucide-react';
import { useParticipantsStore } from '@/store/useParticipantsStore';
import { useHistoryStore } from '@/store/useHistoryStore';
import { useRaceEngine } from '@/hooks/useRaceEngine';
import { ParticipantManager } from '@/features/participants/ParticipantManager';
import { RaceSetup } from '@/features/race/RaceSetup';
import { RaceTrack } from '@/features/race/RaceTrack';
import { CountdownOverlay } from '@/features/race/CountdownOverlay';
import { WinnerScreen } from '@/features/winner/WinnerScreen';
import type { RaceSettings, RaceResult } from '@/types';

type Step = 'participants' | 'settings' | 'racing' | 'winner';

const DISTANCE_MULT: Record<string, number> = {
  short: 1.0,
  medium: 1.8,
  long: 2.8,
  'very-long': 4.0,
};

const DEFAULT_SETTINGS: RaceSettings = {
  distance: 'medium',
  speed: 'normal',
  weather: 'sunny',
  theme: 'river',
  maxParticipants: 20,
};

export function RacePage() {
  const { participants } = useParticipantsStore();
  const { addResult } = useHistoryStore();

  const [step, setStep] = useState<Step>('participants');
  const [settings, setSettings] = useState<RaceSettings>(DEFAULT_SETTINGS);
  // BUG FIX: countdown is independent of step — shown at page level as a fullscreen overlay
  const [showCountdown, setShowCountdown] = useState(false);

  const { ducks, phase, winner, elapsedMs, startRace, resetRace } = useRaceEngine();
  const winnerResult = useRef<RaceResult | null>(null);
  const winnerSaved = useRef(false);

  const totalDistance = 100 * (DISTANCE_MULT[settings.distance] ?? 1.0);

  // BUG FIX: show countdown overlay at page level (not inside racing step guard)
  const handleStartRace = useCallback(() => {
    winnerSaved.current = false;
    setShowCountdown(true);
  }, []);

  const handleCountdownComplete = useCallback(() => {
    setShowCountdown(false);
    setStep('racing');
    startRace(participants, settings);
  }, [participants, settings, startRace]);

  // Save history and transition to winner screen when race finishes
  useEffect(() => {
    if (phase === 'finished' && winner && step === 'racing' && !winnerSaved.current) {
      winnerSaved.current = true;
      const result: RaceResult = {
        id: crypto.randomUUID(),
        date: new Date().toISOString(),
        participants: participants.map((p) => ({
          id: p.id,
          name: p.name,
          appearance: p.appearance,
        })),
        winner: { id: winner.id, name: winner.name, appearance: winner.appearance },
        settings,
        durationMs: elapsedMs,
        positions: ducks.map((d, i) => ({
          participantId: d.id,
          name: d.name,
          position: i + 1,
        })),
      };
      winnerResult.current = result;
      addResult(result);
      setStep('winner');
    }
  }, [phase, winner, step, participants, settings, elapsedMs, ducks, addResult]);

  const handlePlayAgain = useCallback(() => {
    resetRace();
    winnerSaved.current = false;
    setStep('settings');
  }, [resetRace]);

  const handleNewRace = useCallback(() => {
    resetRace();
    winnerSaved.current = false;
    setStep('participants');
  }, [resetRace]);

  return (
    // BUG FIX: relative container so the fullscreen countdown overlay is positioned correctly
    <div className="min-h-screen px-4 py-8 relative">
      {/* Countdown overlay — shown at page level, independent of step */}
      <AnimatePresence>
        {showCountdown && (
          <motion.div
            key="countdown"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md"
          >
            <CountdownOverlay onComplete={handleCountdownComplete} />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-5xl mx-auto space-y-6">
        {/* Page header */}
        {step !== 'racing' && step !== 'winner' && (
          <div className="text-center mb-8">
            <h1 className="text-4xl font-black gradient-text">
              {step === 'participants' ? '🦆 Add Participants' : '⚙️ Race Settings'}
            </h1>
            <p className="text-slate-400 mt-2">
              {step === 'participants'
                ? 'Add 2–100 participants to get started'
                : 'Customize the race experience'}
            </p>
          </div>
        )}

        {/* Step tabs */}
        {step !== 'racing' && step !== 'winner' && (
          <div className="flex items-center justify-center gap-4 mb-6">
            {(['participants', 'settings'] as const).map((s, i) => (
              <div key={s} className="flex items-center gap-4">
                <button
                  onClick={() => setStep(s as Step)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-sm transition-all ${
                    step === s
                      ? 'bg-amber-500 text-black'
                      : 'glass text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold bg-black/20">
                    {i + 1}
                  </span>
                  {s === 'participants' ? 'Participants' : 'Settings'}
                </button>
                {i === 0 && <ChevronRight className="w-4 h-4 text-slate-600" />}
              </div>
            ))}
          </div>
        )}

        {/* Main content */}
        <AnimatePresence mode="wait">
          {/* ── Participants ── */}
          {step === 'participants' && (
            <motion.div
              key="participants"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.25 }}
            >
              <div className="glass rounded-3xl p-6 sm:p-8">
                <ParticipantManager />
                <div className="mt-6 pt-6 border-t border-slate-700/60 flex justify-end">
                  <button
                    onClick={() => setStep('settings')}
                    disabled={participants.length < 2}
                    className="flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed text-black font-bold rounded-2xl transition-all hover:scale-105 active:scale-95"
                  >
                    Continue to Settings
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* ── Settings ── */}
          {step === 'settings' && (
            <motion.div
              key="settings"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="space-y-4"
            >
              <div className="glass rounded-3xl p-6 sm:p-8">
                <RaceSetup settings={settings} onChange={setSettings} />
              </div>

              {/* Racer chips */}
              <div className="glass rounded-2xl p-4">
                <p className="text-slate-400 text-sm mb-3">{participants.length} racers ready</p>
                <div className="flex flex-wrap gap-2">
                  {participants.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center gap-1.5 px-2 py-1 bg-slate-800 rounded-lg text-sm text-slate-300"
                    >
                      <div className="w-2.5 h-2.5 rounded-full" style={{ background: p.appearance.colorHex }} />
                      {p.name}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep('participants')}
                  className="flex items-center gap-2 px-5 py-3 glass text-slate-300 hover:text-white font-semibold rounded-2xl transition-all"
                >
                  <ChevronLeft className="w-5 h-5" />
                  Back
                </button>
                <button
                  onClick={handleStartRace}
                  disabled={participants.length < 2}
                  className="flex-1 flex items-center justify-center gap-3 px-6 py-4 shimmer-btn text-black font-black text-xl rounded-2xl shadow-lg shadow-amber-500/30 hover:scale-105 active:scale-95 transition-transform disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Play className="w-6 h-6 fill-current" />
                  Start Race!
                </button>
              </div>
            </motion.div>
          )}

          {/* ── Racing ── */}
          {step === 'racing' && (
            <motion.div
              key="racing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              <RaceTrack
                ducks={ducks}
                settings={settings}
                phase={phase}
                totalDistance={totalDistance}
              />

              {/* Live leaderboard */}
              {ducks.length > 0 && (
                <div className="glass rounded-2xl p-4">
                  <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-3">
                    Live Standings
                  </p>
                  <div className="space-y-2">
                    {[...ducks]
                      .sort((a, b) => b.progress - a.progress)
                      .map((duck, i) => (
                        <div key={duck.id} className="flex items-center gap-3">
                          <span className="text-slate-500 text-xs w-4 shrink-0">{i + 1}</span>
                          <div
                            className="w-2.5 h-2.5 rounded-full shrink-0"
                            style={{ background: duck.appearance.colorHex }}
                          />
                          <span className="text-sm text-slate-300 flex-1 truncate">{duck.name}</span>
                          <div className="w-24 h-1.5 bg-slate-800 rounded-full overflow-hidden shrink-0">
                            <div
                              className="h-full rounded-full"
                              style={{
                                width: `${Math.min(100, (duck.progress / totalDistance) * 100)}%`,
                                background: duck.appearance.colorHex,
                                transition: 'width 0.1s linear',
                              }}
                            />
                          </div>
                          <span className="text-slate-600 text-xs font-mono w-10 text-right shrink-0">
                            {Math.min(100, Math.floor((duck.progress / totalDistance) * 100))}%
                          </span>
                        </div>
                      ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* ── Winner ── */}
          {step === 'winner' && winner && winnerResult.current && (
            <motion.div
              key="winner"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              <WinnerScreen
                winner={winner}
                allDucks={ducks}
                result={winnerResult.current}
                onPlayAgain={handlePlayAgain}
                onNewRace={handleNewRace}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
