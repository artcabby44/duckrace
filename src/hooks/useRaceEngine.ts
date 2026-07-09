import { useRef, useState, useCallback, useEffect } from 'react';
import type { DuckRaceState, Participant, RaceSettings } from '@/types';
import { selectWinner, cryptoRandomFloat, cryptoRandomInt } from '@/utils/random';

const DISTANCE_MULTIPLIERS: Record<string, number> = {
  short: 1.0,
  medium: 1.8,
  long: 2.8,
  'very-long': 4.0,
};

const SPEED_MULTIPLIERS: Record<string, number> = {
  slow: 0.5,
  normal: 1.0,
  fast: 1.8,
  turbo: 3.0,
};

const BASE_SPEED = 12;

export type RaceEnginePhase = 'idle' | 'racing' | 'finished';

interface UseRaceEngineReturn {
  ducks: DuckRaceState[];
  phase: RaceEnginePhase;
  winner: DuckRaceState | null;
  elapsedMs: number;
  startRace: (participants: Participant[], settings: RaceSettings) => void;
  resetRace: () => void;
}

export function useRaceEngine(): UseRaceEngineReturn {
  const [ducks, setDucks] = useState<DuckRaceState[]>([]);
  const [phase, setPhase] = useState<RaceEnginePhase>('idle');
  const [winner, setWinner] = useState<DuckRaceState | null>(null);
  const [elapsedMs, setElapsedMs] = useState(0);

  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  // BUG FIX: track previous frame timestamp separately from RAF id
  const prevTimestampRef = useRef<number>(0);
  const winnerIndexRef = useRef<number>(-1);
  const ducksRef = useRef<DuckRaceState[]>([]);

  const duckSpeedsRef = useRef<number[]>([]);
  const nextSpeedChangeRef = useRef<number[]>([]);
  const boostTimerRef = useRef<number[]>([]);

  const resetRace = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setDucks([]);
    setPhase('idle');
    setWinner(null);
    setElapsedMs(0);
    ducksRef.current = [];
    winnerIndexRef.current = -1;
  }, []);

  const startRace = useCallback((participants: Participant[], settings: RaceSettings) => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    // PRE-SELECT WINNER via crypto random BEFORE animation starts
    const winnerIdx = selectWinner(participants.length);
    winnerIndexRef.current = winnerIdx;

    const speedMult = SPEED_MULTIPLIERS[settings.speed] ?? 1.0;

    const initialDucks: DuckRaceState[] = participants.map((p, i) => ({
      id: p.id,
      participantId: p.id,
      name: p.name,
      appearance: p.appearance,
      progress: 0,
      lane: i,
      boost: 1,
      wobble: 0,
      isWinner: i === winnerIdx,
      finished: false,
    }));

    duckSpeedsRef.current = participants.map((_, i) => {
      const base = BASE_SPEED * speedMult;
      return i === winnerIdx
        ? base * cryptoRandomFloat(0.9, 1.1)
        : base * cryptoRandomFloat(0.7, 1.05);
    });

    nextSpeedChangeRef.current = participants.map(() =>
      Date.now() + cryptoRandomInt(300, 800)
    );
    boostTimerRef.current = participants.map(() => 0);

    ducksRef.current = initialDucks;
    setDucks(initialDucks);
    setPhase('racing');
    setWinner(null);

    const totalDistance = 100 * (DISTANCE_MULTIPLIERS[settings.distance] ?? 1.0);
    const now0 = performance.now();
    startTimeRef.current = now0;
    // BUG FIX: initialise prevTimestamp to the first frame time
    prevTimestampRef.current = now0;
    let finishedCount = 0;

    const tick = (now: number) => {
      const elapsed = now - startTimeRef.current;
      setElapsedMs(elapsed);

      // BUG FIX: compute dt from the *previous* frame timestamp, not from rafRef
      const dt = Math.min(0.05, (now - prevTimestampRef.current) / 1000);
      prevTimestampRef.current = now;

      const speedMult2 = SPEED_MULTIPLIERS[settings.speed] ?? 1.0;
      const total = totalDistance;

      const updated = ducksRef.current.map((duck, i) => {
        if (duck.finished) return duck;

        const nowMs = Date.now();
        const winnerI = winnerIndexRef.current;
        const isWinner = i === winnerI;

        // Periodically update each duck's speed
        if (nowMs >= nextSpeedChangeRef.current[i]) {
          const base = BASE_SPEED * speedMult2;
          const progress = duck.progress / total;

          if (isWinner) {
            const leaderProgress = Math.max(...ducksRef.current.map((d) => d.progress));
            const isLeading = duck.progress >= leaderProgress - 2;

            if (progress > 0.75) {
              // Near the end: winner surges ahead
              duckSpeedsRef.current[i] = base * cryptoRandomFloat(1.1, 1.4);
            } else if (isLeading && progress < 0.6) {
              // Slow a bit mid-race to keep others close (drama)
              duckSpeedsRef.current[i] = base * cryptoRandomFloat(0.75, 0.95);
            } else {
              duckSpeedsRef.current[i] = base * cryptoRandomFloat(0.9, 1.2);
            }
          } else {
            // Non-winners: randomise, but throttle near finish so winner can pass
            if (progress > 0.85) {
              duckSpeedsRef.current[i] = base * cryptoRandomFloat(0.5, 0.85);
            } else {
              duckSpeedsRef.current[i] = base * cryptoRandomFloat(0.6, 1.15);
            }
          }

          nextSpeedChangeRef.current[i] = nowMs + cryptoRandomInt(300, 900);
        }

        // Random short boost flash
        let boost = 1;
        if (nowMs >= boostTimerRef.current[i] && Math.random() < 0.15) {
          boost = cryptoRandomFloat(1.2, 1.8);
          boostTimerRef.current[i] = nowMs + cryptoRandomInt(1500, 4000);
        }

        const speed = duckSpeedsRef.current[i] * boost;
        const wobble = Math.sin(now / 200 + i * 1.7) * 3;
        const newProgress = Math.min(total, duck.progress + speed * dt);
        const finished = newProgress >= total;

        if (finished && !duck.finished) {
          finishedCount++;
        }

        return {
          ...duck,
          progress: newProgress,
          boost,
          wobble,
          finished,
          finishTime: finished && !duck.finished ? elapsed : duck.finishTime,
        };
      });

      ducksRef.current = updated;
      setDucks([...updated]);

      if (finishedCount >= participants.length) {
        setPhase('finished');
        setWinner(updated[winnerIndexRef.current]);
        return; // stop RAF loop
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return { ducks, phase, winner, elapsedMs, startRace, resetRace };
}
