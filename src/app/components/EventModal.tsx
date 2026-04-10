import { motion } from 'motion/react';
import type { GameEvent, HiddenStats } from '../utils/events';

interface EventModalProps {
  event: GameEvent;
  onChoose: (optionIndex: number, effects: Partial<HiddenStats> & { weight?: number }) => void;
  onClose: () => void;
}

export function EventModal({ event, onChoose, onClose }: EventModalProps) {
  const labels = ['A', 'B', 'C', 'D'];

  return (
    <motion.div
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
      className="absolute top-24 left-1/2 -translate-x-1/2 z-40 w-[85%] max-w-[320px]"
    >
      <div className="bg-white/95 backdrop-blur-xl rounded-2xl p-5 shadow-lg border border-gray-200/50">
        <div className="text-xs font-medium text-gray-500 mb-2.5 text-center">
          {event.title}
        </div>
        
        <p className="text-[13px] text-gray-800 mb-4 text-center leading-relaxed">
          {event.description}
        </p>
        
        <div className="space-y-2.5">
          {event.options.map((option, index) => (
            <button
              key={index}
              onClick={() => onChoose(index, option.effects)}
              className="w-full py-3 px-4 bg-gray-50 hover:bg-gray-100 text-gray-900 rounded-xl text-[13px] transition-all active:scale-98 text-left flex items-start gap-3"
            >
              <span className="flex-shrink-0 w-5 h-5 bg-gray-200 text-gray-700 rounded-full flex items-center justify-center text-[11px] font-semibold mt-0.5">
                {labels[index]}
              </span>
              <span className="flex-1 leading-relaxed">{option.text}</span>
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}