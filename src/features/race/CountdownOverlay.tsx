import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CountdownOverlayProps {
  onComplete: () => void;
}

const STEPS = ['3', '2', '1', 'GO! 🦆'];

export function CountdownOverlay({ onComplete }: CountdownOverlayProps) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (step >= STEPS.length) {
      onComplete();
      return;
    }
    const timer = setTimeout(() => setStep((s) => s + 1), 900);
    return () => clearTimeout(timer);
  }, [step, onComplete]);

  return (
    <div className="flex flex-col items-center justify-center gap-8">
      <AnimatePresence mode="wait">
        {step < STEPS.length && (
          <motion.div
            key={step}
            initial={{ scale: 0.3, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.8, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="text-center select-none"
          >
            <div
              className={`font-black tracking-tight ${
                step === STEPS.length - 1
                  ? 'text-7xl sm:text-9xl gradient-text'
                  : 'text-9xl sm:text-[11rem] text-white drop-shadow-2xl'
              }`}
            >
              {STEPS[step]}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Progress dots */}
      <div className="flex gap-3">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-3 h-3 rounded-full"
            animate={{
              background: i < step ? '#f59e0b' : 'rgba(100,116,139,0.5)',
              scale: i === step - 1 ? [1, 1.4, 1] : 1,
            }}
            transition={{ duration: 0.3 }}
          />
        ))}
      </div>
    </div>
  );
}
