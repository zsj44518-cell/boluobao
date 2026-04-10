import { motion, AnimatePresence } from 'motion/react';
import type { HiddenStats } from '../utils/events';

interface StatsChangeToastProps {
  show: boolean;
  changes: Partial<HiddenStats> & { weight?: number };
  onClose: () => void;
}

const statNames = {
  intimacy: '亲密度',
  intelligence: '智力',
  wildness: '野性',
  dependency: '依赖度',
  curiosity: '好奇心',
  weight: '体重'
};

export function StatsChangeToast({ show, changes, onClose }: StatsChangeToastProps) {
  if (!show) return null;

  const changedStats = Object.entries(changes)
    .filter(([_, value]) => value !== undefined && value !== 0)
    .map(([key, value]) => ({
      name: statNames[key as keyof typeof statNames] || key,
      value: value as number,
    }));

  if (changedStats.length === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
        className="absolute top-20 left-1/2 -translate-x-1/2 z-50 bg-white/95 backdrop-blur-xl px-4 py-2.5 rounded-xl shadow-lg border border-gray-200/50"
      >
        <div className="flex items-center gap-2 flex-wrap justify-center">
          {changedStats.map((stat, index) => (
            <span key={index} className="text-xs text-gray-700">
              <span className="font-medium">{stat.name}</span>
              <span className={stat.value > 0 ? 'text-green-600' : 'text-red-600'}>
                {' '}{stat.value > 0 ? '+' : ''}{stat.value}
              </span>
            </span>
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}